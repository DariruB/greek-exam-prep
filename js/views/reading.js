import { READING_SETS, READING_TASK_TYPES } from "../data/reading.js";
import { markReading, getProgress } from "../store.js";
import { t, pick } from "../i18n.js";
import { h, mount, toast, Timer, fmtTime, modal, speak, ring } from "../ui.js";
import { pageHead, topicName } from "./common.js";

export function readingView({ id }) {
  const root = h("div");
  if (id && READING_SETS.some((s) => s.id === id)) {
    renderPaper(root, READING_SETS.find((s) => s.id === id));
  } else {
    renderIndex(root);
  }
  return root;
}

/* ------------------------------------------------------------------ */
/* index                                                              */
/* ------------------------------------------------------------------ */

function renderIndex(root) {
  const progress = getProgress();
  root.append(
    pageHead({
      eyebrow: t("nav.learn"),
      title: t("reading.title"),
      lead: t("reading.lead"),
      actions: [h("a", { class: "btn", href: "#/listening" }, t("listening.title"))]
    }),
    h("div", { class: "stat-row", style: { marginBottom: "1.6rem" } },
      stat("4", t("reading.papers")),
      stat("40′", t("reading.time")),
      stat("25", t("exam.marks")),
      stat("15", t("reading.passMark"))
    ),
    h("div", { class: "callout info", style: { marginBottom: "1.4rem" } }, t("reading.tip")),
    h("div", { class: "grid grid-2" },
      ...READING_SETS.map((set) => {
        const done = progress.reading?.[set.id];
        return h("a", { class: "card card-hover", href: `#/reading/${set.id}`, style: { color: "inherit" } },
          h("div", { class: "btn-row", style: { marginBottom: ".4rem" } },
            h("span", { class: "badge badge-brand" }, `${set.tasks.length} ${t("writing.tasks").toLowerCase()}`),
            h("span", { class: "badge" }, `${set.minutes}′`),
            done ? h("span", { class: "badge badge-ok", style: { marginLeft: "auto" } }, `${done.best}/25`) : null
          ),
          h("h3", { style: { margin: ".2rem 0 .3rem" } }, pick(set.title)),
          h("div", { class: "muted small" }, set.topics.map(topicName).join(" · ")),
          h("p", { class: "muted small", style: { margin: ".6rem 0 0" } }, pick(set.intro))
        );
      })
    )
  );
}

function stat(value, label) {
  return h("div", { class: "stat" }, h("b", {}, value), h("small", {}, label));
}

/* ------------------------------------------------------------------ */
/* paper                                                              */
/* ------------------------------------------------------------------ */

function renderPaper(root, paper) {
  let activeId = paper.tasks[0].id;
  const state = {};
  for (const task of paper.tasks) state[task.id] = { answers: {}, checked: false, score: 0 };

  const progress = getProgress();
  const best = progress.reading?.[paper.id]?.best || 0;

  /* timer */
  const timerDisplay = h("div", { class: "timer-display", style: { fontSize: "1.4rem" } }, fmtTime(paper.minutes * 60));
  const timerBtn = h("button", { class: "btn btn-sm" }, t("reading.startTimer"));
  const timerReset = h("button", { class: "btn btn-sm btn-ghost" }, t("common.reset"));
  const timer = new Timer(paper.minutes * 60, {
    onTick: (left) => {
      timerDisplay.textContent = fmtTime(left);
      timerDisplay.classList.toggle("low", left <= 60);
    },
    onEnd: () => toast(t("reading.timeUp"))
  });
  timerBtn.addEventListener("click", () => {
    if (timer.running) { timer.pause(); timerBtn.textContent = t("reading.startTimer"); }
    else { timer.start(); timerBtn.textContent = t("common.pause"); }
  });
  timerReset.addEventListener("click", () => {
    timer.reset(paper.minutes * 60);
    timerBtn.textContent = t("reading.startTimer");
  });

  /* summary + tabs */
  const summary = h("span", { class: "badge badge-brand" }, `0 / 25`);
  const tabsBar = h("div", { class: "tabs" });
  const taskHost = h("div");

  function totalScore() {
    return paper.tasks.reduce((sum, task) => sum + (state[task.id].score || 0), 0);
  }

  function drawTabs() {
    mount(tabsBar,
      ...paper.tasks.map((task, i) => {
        const st = state[task.id];
        return h("button", {
          class: "tab" + (task.id === activeId ? " active" : ""),
          onclick: () => { activeId = task.id; drawTabs(); drawTask(); }
        },
          h("span", {}, `${i + 1}. ${pick(READING_TASK_TYPES[task.type].name)}`),
          st.checked ? h("span", { class: "badge badge-ok", style: { marginLeft: ".4rem" } }, `${st.score}/${task.marks}`) : null
        );
      })
    );
  }

  function drawTask() {
    const task = paper.tasks.find((x) => x.id === activeId);
    const st = state[task.id];
    mount(taskHost, taskCard(task, st));
  }

  /* ---------- task rendering ---------- */

  function taskCard(task, st) {
    const body = h("div");
    const resultSlot = h("div", { style: { marginTop: "1rem" } });
    const checkBtn = h("button", { class: "btn btn-primary" }, t("reading.check"));
    const retryBtn = h("button", { class: "btn", style: { display: "none" } }, t("common.tryAgain"));
    const answersBtn = h("button", { class: "btn btn-ghost" }, t("reading.showAnswers"));
    let showKey = false;

    const keyBox = h("div", { style: { display: "none" } });

    function redraw() {
      mount(body, ...bodyFor(task, st, redraw));
    }

    function drawKey() {
      if (!st.checked) return;
      keyBox.style.display = showKey ? "block" : "none";
      if (!showKey) return;
      mount(keyBox, answerKey(task));
    }

    checkBtn.addEventListener("click", () => {
      if (st.checked) return;
      st.checked = true;
      st.score = scoreTask(task, st.answers);
      refreshAll();
      if (allChecked()) {
        const total = totalScore();
        markReading(paper.id, total, 25);
        toast(`${t("common.score")}: ${total}/25`);
      }
    });

    retryBtn.addEventListener("click", () => {
      st.answers = {};
      st.checked = false;
      st.score = 0;
      resultSlot.innerHTML = "";
      keyBox.style.display = "none";
      showKey = false;
      checkBtn.disabled = false;
      retryBtn.style.display = "none";
      answersBtn.style.display = "none";
      refreshAll();
    });

    answersBtn.addEventListener("click", () => {
      showKey = !showKey;
      answersBtn.textContent = showKey ? t("reading.hideAnswers") : t("reading.showAnswers");
      drawKey();
    });

    if (st.checked) {
      checkBtn.disabled = true;
      retryBtn.style.display = "inline-flex";
      answersBtn.style.display = "inline-flex";
      openResult(resultSlot, task, st);
    }
    answersBtn.style.display = st.checked ? "inline-flex" : "none";

    redraw();
    drawKey();

    return h("div", { class: "card" },
      h("div", { class: "section-head", style: { marginBottom: ".5rem" } },
        h("div", {},
          h("h3", { style: { margin: 0 } }, pick(task.name)),
          h("div", { class: "muted small" }, `${task.marks} ${t("exam.marks").toLowerCase()}`)
        ),
        st.checked ? h("span", { class: "badge badge-ok" }, `${st.score} / ${task.marks}`) : null
      ),
      h("p", { class: "muted small" }, pick(task.instructions)),
      body,
      keyBox,
      h("div", { class: "btn-row", style: { marginTop: "1.2rem" } }, checkBtn, retryBtn, answersBtn),
      resultSlot
    );
  }

  function bodyFor(task, st, redraw) {
    if (task.type === "match") {
      const nodes = gapParagraph(task.text, (gap) => matchGap(task, st, gap, redraw));
      return [
        h("div", { class: "reading-text" }, ...nodes),
        h("div", { class: "grid grid-2", style: { marginTop: "1rem", gap: ".5rem" } },
          ...task.options.map((opt) =>
            h("div", {
              class: "option-card" + (Object.values(st.answers).includes(opt.id) ? " used" : ""),
              onclick: () => speak(opt.text)
            },
              h("span", { class: "opt-letter" }, opt.id),
              h("span", {}, opt.text)
            )
          )
        )
      ];
    }

    if (task.type === "table") {
      return [
        h("div", { class: "grid grid-2", style: { gap: ".6rem", marginBottom: "1rem" } },
          ...(task.ads || []).map((ad) =>
            h("div", { class: "option-card" },
              h("span", { class: "opt-letter" }, ad.id),
              h("span", { class: "small" }, ad.text))
          )
        ),
        h("div", { class: "table-wrap" },
          h("table", {},
            h("thead", {}, h("tr", {},
              h("th", {}, "#"),
              h("th", {}, t("reading.statement")),
              h("th", { style: { width: "90px" } }, t("reading.answer"))
            )),
            h("tbody", {},
              ...task.rows.map((row, i) => {
                const sel = h("select", {
                  "aria-label": `${i + 1}`,
                  onchange: (e) => { st.answers[i] = e.target.value; updateCounters(); }
                },
                  h("option", { value: "" }, "—"),
                  ...task.options.map((o) => h("option", { value: o.id }, o.id))
                );
                sel.value = st.answers[i] || "";
                sel.disabled = st.checked;
                if (st.checked) {
                  sel.classList.add(st.answers[i] === row.answer ? "correct" : "wrong");
                }
                return h("tr", {},
                  h("td", { class: "muted" }, String(i + 1)),
                  h("td", {}, pick(row.label)),
                  h("td", {}, sel,
                    st.checked && st.answers[i] !== row.answer
                      ? h("div", { class: "small", style: { color: "var(--ok)", marginTop: ".2rem" } }, row.answer)
                      : null)
                );
              })
            )
          )
        )
      ];
    }

    if (task.type === "tf") {
      return [
        h("div", { class: "reading-text" }, task.text),
        h("div", { style: { marginTop: "1.2rem" } },
          ...task.statements.map((s, i) => {
            const chosen = st.answers[i];
            const row = h("div", { class: "tf-row" },
              h("span", { class: "tf-text" }, pick(s.text)),
              h("div", { class: "btn-row" },
                h("button", {
                  class: "btn btn-sm tf-btn" + (chosen === "true" ? " chosen" : "") +
                    (st.checked && s.answer === true ? " correct" : "") +
                    (st.checked && chosen === "true" && !s.answer ? " wrong" : ""),
                  disabled: st.checked,
                  onclick: () => { st.answers[i] = "true"; redraw(); updateCounters(); }
                }, t("reading.true")),
                h("button", {
                  class: "btn btn-sm tf-btn" + (chosen === "false" ? " chosen" : "") +
                    (st.checked && s.answer === false ? " correct" : "") +
                    (st.checked && chosen === "false" && s.answer ? " wrong" : ""),
                  disabled: st.checked,
                  onclick: () => { st.answers[i] = "false"; redraw(); updateCounters(); }
                }, t("reading.false"))
              ),
              st.checked
                ? h("span", { class: "badge " + (chosen === (s.answer ? "true" : "false") ? "badge-ok" : "badge-bad") },
                    s.answer ? t("reading.true") : t("reading.false"))
                : null
            );
            return row;
          })
        )
      ];
    }

    /* gap-fill with a word bank */
    return [
      h("div", { class: "bank" },
        ...task.bank.map((b) =>
          h("button", {
            class: "bank-word" + (Object.values(st.answers).includes(b.id) ? " used" : ""),
            onclick: () => speak(b.word)
          }, h("b", {}, b.id), b.word)
        )
      ),
      h("div", { class: "reading-text", style: { marginTop: "1rem" } },
        ...gapParagraph(task.text, (gap) => gapPick(task, st, gap, redraw))
      )
    ];
  }

  function matchGap(task, st, gap, redraw) {
    const isExample = String(task.example?.gap) === String(gap);
    const answer = isExample ? task.example.answer : task.answers[gap];
    const val = isExample ? task.example.answer : st.answers[gap];
    const correct = st.checked && val === answer;
    const cls = "gap-btn" +
      (isExample ? " example" : "") +
      (st.checked ? (correct ? " correct" : " wrong") : "") +
      (val && !st.checked ? " filled" : "");
    return h("button", {
      class: cls,
      title: isExample ? t("reading.example") : t("reading.choose"),
      disabled: isExample || st.checked,
      onclick: () => openPicker(task, st, gap, redraw)
    }, val || gap,
      st.checked && !correct ? h("sup", { style: { color: "var(--ok)", marginLeft: ".2rem" } }, answer) : null);
  }

  function gapPick(task, st, gap, redraw) {
    const val = st.answers[gap];
    const entry = task.bank.find((b) => b.id === val);
    const answer = task.answers[gap];
    const correct = st.checked && val === answer;
    return h("button", {
      class: "gap-btn" + (st.checked ? (correct ? " correct" : " wrong") : "") + (val && !st.checked ? " filled" : ""),
      disabled: st.checked,
      onclick: () => openPicker(task, st, gap, redraw, task.bank, "word")
    }, entry ? entry.word : gap,
      st.checked && !correct
        ? h("sup", { style: { color: "var(--ok)", marginLeft: ".2rem" } },
            task.bank.find((b) => b.id === answer)?.word || answer)
        : null);
  }

  function openPicker(task, st, gap, redraw, bank, prop = "text") {
    const used = new Set(Object.entries(st.answers).filter(([g]) => g !== String(gap)).map(([, v]) => v));
    let close;
    const body = h("div", { style: { display: "grid", gap: ".35rem", maxHeight: "55vh", overflow: "auto" } },
      ...(bank || task.options).map((opt) =>
        h("button", {
          class: "btn",
          style: { justifyContent: "flex-start", textAlign: "left", whiteSpace: "normal" },
          disabled: used.has(opt.id),
          onclick: () => {
            st.answers[gap] = opt.id;
            close?.();
            redraw();
            updateCounters();
          }
        }, `${opt.id}. ${opt[prop]}`)
      )
    );
    close = modal({ title: t("reading.chooseOption"), body, actions: [] });
  }

  function updateCounters() {
    const total = totalScore();
    summary.textContent = `${total} / 25`;
    drawTabs();
  }

  function refreshAll() {
    drawTabs();
    drawTask();
    const total = totalScore();
    summary.textContent = `${total} / 25`;
  }

  function allChecked() {
    return paper.tasks.every((task) => state[task.id].checked);
  }

  /* ---------- result + answer key ---------- */

  function openResult(slot, task, st, onShowAnswers) {
    const pct = task.marks ? st.score / task.marks : 0;
    mount(slot,
      h("div", { class: "callout " + (pct >= 0.6 ? "ok" : "warn") },
        `${t("common.score")}: ${st.score} / ${task.marks}`,
        st.score < task.marks
          ? h("button", {
              class: "btn btn-sm btn-ghost",
              style: { marginLeft: ".6rem" },
              onclick: () => onShowAnswers?.()
            }, t("reading.showAnswers"))
          : null
      )
    );
  }

  function answerKey(task) {
    const rows = [];
    if (task.type === "match") {
      for (const [gap, ans] of Object.entries(task.answers)) {
        const opt = task.options.find((o) => o.id === ans);
        rows.push([gap, `${ans}. ${opt?.text || ""}`]);
      }
    } else if (task.type === "gap") {
      for (const [gap, ans] of Object.entries(task.answers)) {
        const word = task.bank.find((b) => b.id === ans)?.word || ans;
        rows.push([gap, word]);
      }
    } else if (task.type === "table") {
      task.rows.forEach((row, i) => rows.push([i + 1, `${row.answer} · ${pick(row.label)}`]));
    } else {
      task.statements.forEach((s, i) => rows.push([i + 1, s.answer ? t("reading.true") : t("reading.false")]));
    }
    return h("div", { class: "card", style: { marginTop: "1rem", background: "var(--surface-2)" } },
      h("div", { class: "eyebrow" }, t("reading.answerKey")),
      h("ul", { class: "list-clean" },
        ...rows.map(([n, txt]) => h("li", {}, h("span", { class: "badge" }, String(n)), h("span", {}, txt)))
      )
    );
  }

  /* ---------- page ---------- */

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/reading" }, `← ${t("reading.title")}`),
      h("span", { class: "badge badge-brand" }, `${paper.minutes}′`),
      h("span", { class: "badge" }, `${paper.tasks.length} ${t("writing.tasks").toLowerCase()}`),
      h("span", { class: "muted small", style: { marginLeft: "auto" } },
        best ? `${t("reading.best")}: ${best}/25` : "")
    ),
    h("div", { class: "section-head" },
      h("div", {},
        h("div", { class: "eyebrow" }, t("reading.paper")),
        h("h1", { style: { marginBottom: ".25rem" } }, pick(paper.title)),
        h("div", { class: "muted small" }, paper.topics.map(topicName).join(" · "))
      ),
      ring((best / 25) * 100, 64)
    ),

    h("div", { class: "card", style: { marginBottom: "1rem" } },
      h("div", { class: "btn-row" },
        h("div", { style: { display: "flex", alignItems: "center", gap: ".5rem" } },
          timerDisplay, timerBtn, timerReset),
        h("span", { style: { marginLeft: "auto" } }, summary)
      )
    ),

    tabsBar,
    taskHost,

    h("div", { class: "card", style: { marginTop: "1.4rem" } },
      h("h3", {}, t("reading.glossary")),
      h("ul", { class: "list-clean" },
        ...paper.glossary.map(([el, en]) =>
          h("li", {},
            h("span", { style: { flex: 1 } }, el),
            h("span", { class: "muted small" }, en),
            h("button", { class: "icon-btn", onclick: () => speak(el), title: t("common.listen") }, "🔊"))
        )
      )
    ),

    h("div", { class: "btn-row", style: { marginTop: "1.4rem" } },
      h("a", { class: "btn", href: "#/reading" }, t("reading.allPapers")),
      h("a", { class: "btn btn-ghost", href: "#/listening" }, t("listening.title"))
    )
  );

  drawTabs();
  drawTask();
}

/* ------------------------------------------------------------------ */

function gapParagraph(text, renderGap) {
  return String(text).split(/(\{\{\d+\}\})/g).map((part) => {
    const m = part.match(/^\{\{(\d+)\}\}$/);
    return m ? renderGap(m[1]) : document.createTextNode(part);
  });
}

function scoreTask(task, answers) {
  if (task.type === "match") {
    return Object.keys(task.answers).reduce((n, gap) => n + (answers[gap] === task.answers[gap] ? 1 : 0), 0);
  }
  if (task.type === "gap") {
    return Object.keys(task.answers).reduce((n, gap) => n + (answers[gap] === task.answers[gap] ? 1 : 0), 0);
  }
  if (task.type === "tf") {
    return task.statements.reduce((n, s, i) => n + (answers[i] === (s.answer ? "true" : "false") ? 1 : 0), 0);
  }
  return task.rows.reduce((n, row, i) => n + (answers[i] === row.answer ? 0.5 : 0), 0);
}
