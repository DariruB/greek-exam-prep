import { WRITING_TASKS, WRITING_SPEC, PHRASE_BANK, RUBRIC_BANDS, RUBRIC_CRITERIA } from "../data/writing.js";
import { getDraft, saveDraft, getScores, saveScore, markWriting, getProgress, getSettings } from "../store.js";
import { t, pick, getLang } from "../i18n.js";
import { h, mount, toast, countWords, speak } from "../ui.js";
import { pageHead, topicName, emptyState } from "./common.js";
import { reviewWriting } from "../ai.js";

export function writingView({ id, navigate }) {
  const root = h("div");
  if (id && WRITING_TASKS.some((x) => x.id === id)) {
    renderTask(root, WRITING_TASKS.find((x) => x.id === id), navigate);
  } else {
    renderIndex(root);
  }
  return root;
}

/* ------------------------------------------------------------------ */

function renderIndex(root) {
  const progress = getProgress();
  let filter = "all";

  const list = h("div", { class: "grid grid-2" });
  const tabs = h("div", { class: "tabs" });

  function drawTabs() {
    mount(tabs,
      ...[
        ["all", t("common.all")],
        ["A", t("writing.partA")],
        ["B", t("writing.partB")]
      ].map(([key, label]) =>
        h("button", {
          class: "tab" + (filter === key ? " active" : ""),
          onclick: () => { filter = key; drawTabs(); drawList(); }
        }, label)
      )
    );
  }

  function drawList() {
    const tasks = WRITING_TASKS.filter((x) => filter === "all" || x.part === filter);
    mount(list, ...tasks.map((task) => {
      const done = progress.writing?.[task.id];
      const draft = getDraft(task.id);
      const words = countWords(draft);
      return h("a", { class: "card card-hover", href: `#/writing/${task.id}`, style: { color: "inherit" } },
        h("div", { class: "btn-row", style: { marginBottom: ".4rem" } },
          h("span", { class: "badge badge-brand" }, `${t("common.part")} ${task.part}`),
          h("span", { class: "badge" }, pick(task.genre)),
          done ? h("span", { class: "badge badge-ok", style: { marginLeft: "auto" } }, "✓") : null
        ),
        h("h3", { style: { margin: ".2rem 0 .3rem" } }, pick(task.title)),
        h("div", { class: "muted small" }, task.topics.map(topicName).join(" · ")),
        h("div", { class: "muted small", style: { marginTop: ".6rem" } },
          `${words}/${task.part === "A" ? WRITING_SPEC.partA.words : WRITING_SPEC.partB.words} ${t("common.words")}`,
          done ? ` · ${t("common.score")}: ${done.score || 0}/25` : "")
      );
    }));
  }

  root.append(
    pageHead({
      eyebrow: t("nav.writing"),
      title: t("writing.title"),
      lead: t("writing.lead")
    }),
    h("div", { class: "stat-row", style: { marginBottom: "1.6rem" } },
      h("div", { class: "stat" }, h("b", {}, "2"), h("small", {}, t("writing.tasks"))),
      h("div", { class: "stat" }, h("b", {}, "150"), h("small", {}, `${t("common.words")} × 2`)),
      h("div", { class: "stat" }, h("b", {}, "55′"), h("small", {}, t("exam.time"))),
      h("div", { class: "stat" }, h("b", {}, "25"), h("small", {}, `${t("exam.marks")} · ${t("common.pass")} 15`))
    ),
    h("div", { class: "callout info", style: { marginBottom: "1.4rem" } },
      `${t("writing.points")} — ${t("exam.tip2")}`),
    tabs,
    list
  );

  drawTabs();
  drawList();
}

/* ------------------------------------------------------------------ */

function renderTask(root, task, navigate) {
  const lang = getLang();
  const target = task.part === "A" ? WRITING_SPEC.partA.words : WRITING_SPEC.partB.words;
  const marks = task.part === "A" ? WRITING_SPEC.partA.marks : WRITING_SPEC.partB.marks;
  const points = task.points;
  const checks = points.map(() => false);
  let aiResult = null;
  let aiBusy = false;

  /* --- editor --- */
  const editor = h("textarea", {
    rows: 14,
    placeholder: t("writing.placeholder"),
    spellcheck: "false",
    lang: "el"
  });
  editor.value = getDraft(task.id);

  const wordLabel = h("span", {});
  const saveHint = h("span", { class: "muted small" });

  function refreshWords() {
    const n = countWords(editor.value);
    wordLabel.textContent = t("writing.wordTarget").replace("{n}", n).replace("{target}", target);
    const box = wordLabel.closest(".wordcount");
    if (box) {
      box.className = "wordcount" + (n >= target * 0.9 && n <= target * 1.25 ? " ok" : n > target * 1.25 ? " over" : "");
    }
    // progress bar under editor
    if (bar) bar.style.width = `${Math.min(100, (n / target) * 100)}%`;
    return n;
  }

  const bar = h("span", { style: { width: "0%" } });
  let saveTimer = null;
  editor.addEventListener("input", () => {
    refreshWords();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveDraft(task.id, editor.value);
      saveHint.textContent = t("writing.draftSaved");
      setTimeout(() => { saveHint.textContent = ""; }, 1800);
    }, 700);
  });

  /* --- content points --- */
  const pointList = h("ul", { class: "checklist" });
  const countPoints = () => checks.filter(Boolean).length;
  const updatePointCount = () => { pointsDone.textContent = `${countPoints()}/${points.length}`; };

  points.forEach((p, i) => {
    const box = h("input", { type: "checkbox" });
    const label = h("label", {
      style: { display: "flex", gap: ".6rem", alignItems: "flex-start" },
      onclick: (e) => {
        if (e.target === box) return;
        box.checked = !box.checked;
        checks[i] = box.checked;
        updatePointCount();
        refreshScore();
      }
    }, box, h("span", {}, pick(p)));
    box.addEventListener("change", (e) => {
      checks[i] = e.target.checked;
      updatePointCount();
      refreshScore();
    });
    pointList.append(h("li", {}, label));
  });

  /* --- rubric --- */
  const scores = { ...(getScores()[task.id] || {}) };
  for (const c of RUBRIC_CRITERIA) if (!scores[c.id]) scores[c.id] = 0;

  const totalBox = h("div", {});
  const rubricRows = RUBRIC_CRITERIA.map((c) => {
    const dots = h("div", { class: "score-scale" });
    for (let v = 1; v <= 5; v++) {
      dots.append(h("button", {
        class: "score-dot" + (scores[c.id] === v ? " on" : ""),
        onclick: () => {
          scores[c.id] = v;
          [...dots.children].forEach((b, idx) => b.classList.toggle("on", idx + 1 === v));
          refreshScore();
        }
      }, String(v)));
    }
    return h("div", { class: "rubric-row" },
      h("span", { class: "r-label" }, pick(c.label)),
      dots,
      h("span", { class: "r-hint" }, pick(c.hints))
    );
  });

  function totalScore() {
    return RUBRIC_CRITERIA.reduce((sum, c) => sum + (scores[c.id] || 0), 0);
  }

  function refreshScore() {
    const total = totalScore();
    const band = RUBRIC_BANDS.find((b) => total >= b.min && total <= b.max);
    mount(totalBox,
      h("div", { style: { display: "flex", alignItems: "baseline", gap: ".6rem" } },
        h("div", { class: "score-big" }, String(total), h("small", {}, " / 25")),
        h("span", {
          class: "badge " + (total >= WRITING_SPEC.pass ? "badge-ok" : "badge-warn")
        }, total >= WRITING_SPEC.pass ? t("common.pass") : `${t("writing.passMark")}`)
      ),
      band ? h("p", { class: "muted small", style: { margin: ".4rem 0 0" } },
        h("strong", {}, pick(band.label) + " · "), pick(band.text)) : null,
      h("button", {
        class: "btn btn-primary", style: { marginTop: ".8rem", width: "100%" },
        onclick: () => {
          saveScore(task.id, scores);
          markWriting(task.id, countWords(editor.value), total);
          toast(t("toast.saved"));
        }
      }, t("common.save"))
    );
  }

  /* --- model --- */
  const modelWrap = h("div", { style: { display: "none" } });
  const modelBtn = h("button", { class: "btn" }, t("writing.revealModel"));
  modelBtn.addEventListener("click", () => {
    const open = modelWrap.style.display !== "none";
    modelWrap.style.display = open ? "none" : "block";
    modelBtn.textContent = open ? t("writing.revealModel") : t("common.hide");
  });
  mount(modelWrap,
    h("div", { class: "model-box" },
      h("div", { class: "eyebrow" }, `${t("common.model")} · ${countWords(task.model.el)} ${t("common.words")}`),
      h("div", { class: "m-el" }, ...task.model.el.split(/\n+/).map((p) => h("p", {}, p))),
      h("div", { class: "m-en" },
        ...task.model.en.split(/\n+/).map((p) => h("p", {}, p))),
      h("div", { class: "btn-row", style: { marginTop: ".6rem" } },
        h("button", { class: "icon-btn", onclick: () => speak(task.model.el), title: t("common.listen") }, "🔊")
      )
    )
  );

  /* --- phrase bank --- */
  const phraseWrap = h("div", { class: "phrase-group", style: { display: "none" } });
  const phraseBtn = h("button", { class: "btn" }, t("writing.phrases"));
  function insertAtCursor(text) {
    const start = editor.selectionStart ?? editor.value.length;
    const end = editor.selectionEnd ?? editor.value.length;
    const before = editor.value.slice(0, start);
    const after = editor.value.slice(end);
    const sep = before && !/\s$/.test(before) ? " " : "";
    editor.value = before + sep + text + after;
    editor.focus();
    editor.selectionStart = editor.selectionEnd = (before + sep + text).length;
    refreshWords();
    saveDraft(task.id, editor.value);
  }
  mount(phraseWrap,
    ...Object.entries(PHRASE_BANK).map(([group, items]) =>
      h("div", {},
        h("h4", {}, group),
        h("ul", { class: "phrase-list" },
          ...items.map(([el, en]) =>
            h("li", { onclick: () => insertAtCursor(el), title: t("writing.insertPhrase") },
              el, h("small", {}, en))
          )
        )
      )
    )
  );
  phraseBtn.addEventListener("click", () => {
    const open = phraseWrap.style.display !== "none";
    phraseWrap.style.display = open ? "none" : "block";
    phraseBtn.textContent = open ? t("writing.phrases") : t("common.hide");
  });

  /* --- AI --- */
  const aiBox = h("div", { style: { marginTop: "1rem" } });
  const aiBtn = h("button", { class: "btn btn-accent" }, `✨ ${t("writing.ai")}`);
  const hasKey = !!getSettings().key;
  if (!hasKey) {
    aiBox.append(h("div", { class: "callout", style: { marginTop: ".6rem" } },
      h("a", { href: "#/settings" }, t("writing.aiNeedKey"))));
  }
  aiBtn.addEventListener("click", async () => {
    if (!getSettings().key) {
      aiBox.append(h("div", { class: "callout warn", style: { marginTop: ".6rem" } },
        h("a", { href: "#/settings" }, t("writing.aiNeedKey"))));
      return;
    }
    const text = editor.value.trim();
    if (!text) { toast(t("writing.noDraft")); return; }
    if (aiBusy) return;
    aiBusy = true;
    aiBtn.disabled = true;
    mount(aiBox, h("div", { class: "callout info" }, t("writing.aiWorking")));
    try {
      aiResult = await reviewWriting(task, text);
      renderAi();
    } catch (err) {
      mount(aiBox, h("div", { class: "callout warn" },
        t("writing.aiError").replace("{msg}", err.message || String(err))));
    } finally {
      aiBusy = false;
      aiBtn.disabled = false;
    }
  });

  function renderAi() {
    if (!aiResult) return;
    if (aiResult.raw) {
      mount(aiBox,
        h("div", { class: "card" },
          h("div", { class: "small muted" }, t("writing.aiDisclaimer")),
          h("pre", { style: { whiteSpace: "pre-wrap", fontFamily: "inherit" } }, aiResult.raw)
        )
      );
      return;
    }
    const band = RUBRIC_BANDS.find((b) => aiResult.score >= b.min && aiResult.score <= b.max);
    mount(aiBox,
      h("div", { class: "card" },
        h("div", { class: "btn-row" },
          h("div", { class: "score-big" }, String(aiResult.score ?? "—"), h("small", {}, " / 25")),
          h("span", { class: "badge " + ((aiResult.score || 0) >= 15 ? "badge-ok" : "badge-warn") },
            band ? pick(band.label) : ""),
          h("span", { class: "muted small", style: { marginLeft: "auto" } }, t("writing.aiDisclaimer"))
        ),
        aiResult.taskFulfilment
          ? h("p", { style: { marginTop: ".6rem" } }, aiResult.taskFulfilment)
          : null,
        aiResult.strengths?.length
          ? h("div", { style: { marginTop: ".8rem" } },
              h("h4", {}, t("writing.aiStrengths")),
              h("ul", { class: "list-clean" }, ...aiResult.strengths.map((s) => h("li", {}, s))))
          : null,
        aiResult.corrections?.length
          ? h("div", { style: { marginTop: ".8rem" } },
              h("h4", {}, t("writing.aiFixes")),
              h("div", { class: "table-wrap" },
                h("table", {},
                  h("thead", {}, h("tr", {},
                    h("th", {}, "✗"), h("th", {}, "✓"), h("th", {}, ""))),
                  h("tbody", {},
                    ...aiResult.corrections.map((c) =>
                      h("tr", {},
                        h("td", { style: { color: "var(--bad)" } }, c.original),
                        h("td", { style: { color: "var(--ok)" } }, c.corrected),
                        h("td", { class: "muted small" }, c.explanation)
                      )
                    )
                  )
                )
              )
            )
          : null,
        aiResult.upgrades?.length
          ? h("div", { style: { marginTop: ".8rem" } },
              h("h4", {}, t("writing.aiUpgrade")),
              h("ul", { class: "list-clean" },
                ...aiResult.upgrades.map((u) =>
                  h("li", { style: { display: "block" } },
                    h("div", {}, `${u.original} → `, h("strong", {}, u.better)),
                    h("div", { class: "muted small" }, u.why))
                )
              ))
          : null
      )
    );
  }

  /* --- layout --- */
  const pointsDone = h("span", { class: "badge" }, `0/${points.length}`);

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/writing" }, `← ${t("nav.writing")}`),
      h("span", { class: "badge badge-brand" }, `${t("common.part")} ${task.part}`),
      h("span", { class: "badge" }, pick(task.genre)),
      h("span", { class: "badge" }, `${marks} ${t("exam.marks").toLowerCase()}`),
      h("span", { class: "badge" }, `~${target} ${t("common.words")}`)
    ),

    h("div", { class: "section-head" },
      h("h1", { style: { margin: 0 } }, pick(task.title)),
      h("span", { class: "muted small" }, task.topics.map(topicName).join(" · "))
    ),

    h("div", { class: "prompt-box", style: { marginBottom: "1.2rem" } },
      h("div", { class: "eyebrow" }, t("common.task")),
      h("div", { class: "p-el", lang: "el" }, task.prompt.el),
      lang === "en" ? h("div", { class: "p-en" }, task.prompt.en) : null,
      h("div", { class: "small muted", style: { marginTop: ".6rem" } },
        `${t("writing.opener")}: `, h("em", {}, pick(task.opener)))
    ),

    h("div", { class: "editor-shell" },
      h("div", {},
        h("div", { class: "card" },
          h("div", { class: "section-head", style: { marginBottom: ".6rem" } },
            h("h3", { style: { margin: 0 } }, t("writing.editor")),
            saveHint
          ),
          editor,
          h("div", { style: { display: "flex", alignItems: "center", gap: ".8rem", marginTop: ".6rem" } },
            h("div", { class: "wordcount", style: { flex: 1 } },
              h("div", { class: "bar", style: { flex: 1 } }, bar),
              wordLabel
            )
          ),
          h("div", { class: "btn-row", style: { marginTop: ".8rem" } },
            modelBtn,
            phraseBtn,
            aiBtn
          ),
          aiBox
        ),
        modelWrap,
        h("div", { style: { marginTop: "1rem" } }, phraseWrap),
        h("div", { class: "callout info", style: { marginTop: "1rem" } },
          `${t("exam.tip2")} ${t("writing.aiDisclaimer")}`)
      ),

      h("div", {},
        h("div", { class: "card" },
          h("div", { class: "section-head", style: { marginBottom: ".4rem" } },
            h("h3", { style: { margin: 0 } }, t("writing.points")),
            pointsDone
          ),
          pointList
        ),

        h("div", { class: "card", style: { marginTop: "1rem" } },
          h("h3", {}, t("writing.rubric")),
          ...rubricRows,
          h("div", { style: { marginTop: "1rem" } }, totalBox)
        )
      )
    )
  );

  refreshWords();
  refreshScore();
  updatePointCount();
}
