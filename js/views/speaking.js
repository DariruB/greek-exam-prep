import { SPEAKING_SPEC, WARMUP, MONOLOGUES, ROLEPLAYS } from "../data/speaking.js";
import { markSpeaking, getProgress, getDraft, saveDraft, getSettings } from "../store.js";
import { t, pick, getLang } from "../i18n.js";
import {
  h, mount, speak, toast, Timer, fmtTime, recordAudio, recorderSupported,
  speechRecognitionSupported, createRecognizer, shuffle
} from "../ui.js";
import { pageHead, emptyState, topicName, statCard } from "./common.js";
import { reviewSpeaking } from "../ai.js";

export function speakingView({ id, navigate }) {
  // id can be "part1", "part2", "part3", "part2/<monologueId>", "part3/<roleplayId>"
  const [part, itemId] = (id || "").split("/");
  const root = h("div");

  if (part === "part1") renderPart1(root);
  else if (part === "part2" && itemId && MONOLOGUES.some((m) => m.id === itemId)) {
    renderMonologue(root, MONOLOGUES.find((m) => m.id === itemId));
  } else if (part === "part3" && itemId && ROLEPLAYS.some((r) => r.id === itemId)) {
    renderRoleplay(root, ROLEPLAYS.find((r) => r.id === itemId));
  } else if (part === "part2") renderPart2(root);
  else if (part === "part3") renderPart3(root);
  else renderIndex(root);

  return root;
}

/* ------------------------------------------------------------------ */
/* index                                                              */
/* ------------------------------------------------------------------ */

function renderIndex(root) {
  const progress = getProgress();
  const doneMonologues = Object.keys(progress.monologues || {}).length;
  const doneRoles = Object.keys(progress.speaking || {}).length;

  const cards = [
    {
      href: "#/speaking/part1",
      part: SPEAKING_SPEC.parts[0],
      icon: "💬",
      meta: t("speaking.questionCount").replace("{n}", WARMUP.length)
    },
    {
      href: "#/speaking/part2",
      part: SPEAKING_SPEC.parts[1],
      icon: "🗣️",
      meta: t("speaking.topicsCount").replace("{n}", MONOLOGUES.length)
    },
    {
      href: "#/speaking/part3",
      part: SPEAKING_SPEC.parts[2],
      icon: "🎭",
      meta: t("speaking.roleplaysCount").replace("{n}", ROLEPLAYS.length)
    }
  ];

  root.append(
    pageHead({
      eyebrow: t("home.eyebrow"),
      title: t("speaking.title"),
      lead: t("speaking.lead")
    }),

    h("div", { class: "stat-row", style: { marginBottom: "1.6rem" } },
      statCard("12′", t("speaking.everyPart")),
      statCard("25", t("exam.marks")),
      statCard("2 + 4 + 5", t("speaking.partsCount")),
      statCard(t("speaking.noPrep"), t("speaking.prepLabel"))
    ),

    h("div", { class: "grid grid-3", style: { marginBottom: "1.6rem" } },
      ...cards.map((c) =>
        h("a", { class: "module-card card-hover", href: c.href },
          h("div", { class: "m-ico" }, c.icon),
          h("div", { class: "muted small" }, `${t("common.part")} ${c.part.id}`),
          h("h3", {}, getLang() === "el" ? c.part.el : c.part.en),
          h("p", {}, pick(c.part.text)),
          h("div", { class: "m-meta" },
            h("span", {}, `${c.part.minutes}′`),
            h("span", {}, c.meta))
        )
      )
    ),

    h("div", { class: "card" },
      h("h3", {}, t("common.tips")),
      h("ul", { class: "list-clean" },
        h("li", {}, "1. ", t("speaking.tip1")),
        h("li", {}, "2. ", t("speaking.tip2")),
        h("li", {}, "3. ", t("speaking.tip3"))
      ),
      h("div", { class: "btn-row", style: { marginTop: "1rem" } },
        h("a", { class: "btn btn-primary", href: "#/speaking/part2" }, t("speaking.part2")),
        h("a", { class: "btn", href: "#/pictures" }, t("nav.pictures"))
      )
    )
  );
}

/* ------------------------------------------------------------------ */
/* shared practice controls                                           */
/* ------------------------------------------------------------------ */

function practicePanel({ seconds, label, transcriptKey }) {
  const display = h("div", { class: "timer-display" }, fmtTime(seconds));
  const phase = h("div", { class: "muted small" }, label);
  const startBtn = h("button", { class: "btn btn-primary" }, t("speaking.start"));
  const resetBtn = h("button", { class: "btn btn-ghost" }, t("common.reset"));
  const recordBtn = h("button", { class: "btn" }, `● ${t("pics.record")}`);
  const audioSlot = h("div", { style: { marginTop: ".6rem" } });
  let recorder = null;

  const timer = new Timer(seconds, {
    onTick: (left) => {
      display.textContent = fmtTime(left);
      display.classList.toggle("low", left <= 10);
    },
    onEnd: () => {
      toast(`${label}: ${t("common.done")}`);
      startBtn.textContent = t("speaking.start");
    }
  });

  startBtn.addEventListener("click", () => {
    if (timer.running) {
      timer.pause();
      startBtn.textContent = t("speaking.start");
    } else {
      timer.start();
      startBtn.textContent = t("speaking.pause");
    }
  });
  resetBtn.addEventListener("click", () => {
    timer.reset(seconds);
    startBtn.textContent = t("speaking.start");
  });

  recordBtn.addEventListener("click", async () => {
    if (!recorderSupported()) { toast(t("pics.noMic")); return; }
    if (recorder) {
      const out = await recorder.stop();
      recorder = null;
      recordBtn.textContent = `● ${t("pics.record")}`;
      mount(audioSlot,
        h("div", { class: "small muted" }, t("pics.playback")),
        h("audio", { controls: true, src: out.url })
      );
      return;
    }
    try {
      recorder = await recordAudio();
      recordBtn.textContent = `■ ${t("pics.stop")}`;
      toast(t("pics.recording"));
    } catch (err) { toast(String(err.message || err)); }
  });

  /* transcript with optional dictation */
  const transcript = h("textarea", {
    rows: 4,
    placeholder: t("speaking.transcriptHint"),
    lang: "el"
  });
  if (transcriptKey) transcript.value = getDraft(transcriptKey) || "";
  let dictating = false;
  let recognizer = null;
  let base = "";
  const micBtn = h("button", { class: "btn btn-sm" }, `🎤 ${t("speaking.mic")}`);
  if (!speechRecognitionSupported()) {
    micBtn.disabled = true;
    micBtn.title = t("speaking.noSpeech");
  }
  micBtn.addEventListener("click", () => {
    if (dictating) {
      recognizer?.stop();
      dictating = false;
      micBtn.classList.remove("btn-accent");
      return;
    }
    base = transcript.value ? transcript.value.trim() + " " : "";
    recognizer = createRecognizer({
      lang: "el-GR",
      onText: (text) => { transcript.value = base + text; },
      onEnd: () => {
        if (transcriptKey) saveDraft(transcriptKey, transcript.value);
      }
    });
    if (!recognizer) return;
    dictating = true;
    micBtn.classList.add("btn-accent");
    recognizer.start();
  });
  transcript.addEventListener("blur", () => {
    if (transcriptKey) saveDraft(transcriptKey, transcript.value);
  });

  const node = h("div", { class: "card" },
    h("div", { class: "timer-card", style: { border: 0, padding: 0, background: "transparent" } },
      h("div", {}, phase, display),
      h("div", { class: "btn-row", style: { marginLeft: "auto" } }, startBtn, resetBtn)
    ),
    h("div", { class: "rec-row", style: { marginTop: ".9rem" } }, recordBtn),
    audioSlot,
    h("div", { style: { marginTop: "1rem" } },
      h("div", { class: "small muted", style: { marginBottom: ".3rem" } }, t("speaking.transcript")),
      transcript,
      h("div", { class: "btn-row", style: { marginTop: ".4rem" } }, micBtn)
    )
  );

  return { node, timer, transcript };
}

function phrasesBox(phrases) {
  return h("div", { class: "card" },
    h("h3", {}, t("speaking.phraseBank")),
    h("ul", { class: "phrase-list" },
      ...phrases.map(([el, en]) =>
        h("li", { onclick: () => speak(el), title: t("common.listen") }, el, h("small", {}, en))
      )
    )
  );
}


/* ------------------------------------------------------------------ */
/* optional AI review of a transcript                                  */
/* ------------------------------------------------------------------ */

function aiSpeakingPanel({ kind, promptText, getTranscript }) {
  const out = h("div", { style: { marginTop: ".6rem" } });
  const btn = h("button", { class: "btn btn-accent" }, `✨ ${t("writing.ai")}`);
  const hasKey = !!getSettings().key;
  let busy = false;

  if (!hasKey) {
    out.append(h("div", { class: "callout", style: { marginTop: ".6rem" } },
      h("a", { href: "#/settings" }, t("writing.aiNeedKey"))));
  }

  btn.addEventListener("click", async () => {
    if (!getSettings().key) {
      mount(out, h("div", { class: "callout warn" }, h("a", { href: "#/settings" }, t("writing.aiNeedKey"))));
      return;
    }
    const text = (getTranscript() || "").trim();
    if (text.length < 20) {
      toast(t("speaking.transcriptHint"));
      return;
    }
    if (busy) return;
    busy = true;
    btn.disabled = true;
    mount(out, h("div", { class: "callout info" }, t("writing.aiWorking")));
    try {
      const res = await reviewSpeaking({ kind, prompt: promptText, text });
      renderSpeakingReview(out, res);
    } catch (err) {
      mount(out, h("div", { class: "callout warn" },
        t("writing.aiError").replace("{msg}", err.message || String(err))));
    } finally {
      busy = false;
      btn.disabled = false;
    }
  });

  return h("div", { class: "card", style: { marginTop: "1rem" } },
    h("div", { class: "btn-row" }, btn),
    h("p", { class: "muted small", style: { margin: ".5rem 0 0" } }, t("writing.aiDisclaimer")),
    out
  );
}

function renderSpeakingReview(out, res) {
  if (res.raw) {
    mount(out, h("pre", { style: { whiteSpace: "pre-wrap", fontFamily: "inherit" } }, res.raw));
    return;
  }
  mount(out,
    h("div", { style: { marginTop: ".8rem" } },
      h("div", { class: "btn-row" },
        h("div", { class: "score-big" }, String(res.score ?? "—"), h("small", {}, " / 25")),
        h("span", { class: "badge " + ((res.score || 0) >= 15 ? "badge-ok" : "badge-warn") },
          (res.score || 0) >= 15 ? t("common.pass") : t("writing.passMark"))
      ),
      res.comment ? h("p", { style: { marginTop: ".5rem" } }, res.comment) : null,
      res.strengths?.length
        ? h("div", { style: { marginTop: ".6rem" } },
            h("h4", {}, t("writing.aiStrengths")),
            h("ul", { class: "list-clean" }, ...res.strengths.map((x) => h("li", {}, x))))
        : null,
      res.corrections?.length
        ? h("div", { style: { marginTop: ".6rem" } },
            h("h4", {}, t("writing.aiFixes")),
            h("ul", { class: "list-clean" },
              ...res.corrections.map((c) =>
                h("li", { style: { display: "block" } },
                  h("div", {}, h("span", { style: { color: "var(--bad)" } }, c.original), " → ",
                    h("span", { style: { color: "var(--ok)" } }, c.corrected)),
                  h("div", { class: "muted small" }, c.explanation)))))
        : null,
      res.upgrades?.length
        ? h("div", { style: { marginTop: ".6rem" } },
            h("h4", {}, t("writing.aiUpgrade")),
            h("ul", { class: "list-clean" },
              ...res.upgrades.map((u) =>
                h("li", { style: { display: "block" } },
                  h("div", {}, `${u.original} → `, h("strong", {}, u.better)),
                  h("div", { class: "muted small" }, u.why)))))
        : null
    )
  );
}

/* ------------------------------------------------------------------ */
/* Part 1                                                             */
/* ------------------------------------------------------------------ */

function renderPart1(root) {
  let index = 0;
  const question = h("div", { class: "serif", style: { fontSize: "1.5rem", lineHeight: 1.35, minHeight: "3.6rem" } });
  const panel = practicePanel({ seconds: 45, label: t("speaking.part1") });

  function drawQuestion() {
    question.textContent = WARMUP[index].el;
    if (getLang() === "en") {
      question.append(h("div", { class: "muted small", style: { fontFamily: "var(--sans)" } }, WARMUP[index].en));
    }
  }

  const nextBtn = h("button", { class: "btn btn-primary" }, t("speaking.next"));
  nextBtn.addEventListener("click", () => {
    index = (index + 1) % WARMUP.length;
    drawQuestion();
    panel.timer.reset(45);
  });

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/speaking" }, `← ${t("speaking.title")}`),
      h("span", { class: "badge badge-brand" }, t("speaking.part1"))
    ),
    h("h1", {}, t("speaking.part1")),
    h("p", { class: "lead" }, t("speaking.questions")),
    h("div", { class: "editor-shell" },
      h("div", {},
        h("div", { class: "card", style: { marginBottom: "1rem" } },
          h("div", { class: "eyebrow" }, `1 / ${WARMUP.length}`),
          question,
          h("div", { class: "btn-row", style: { marginTop: "1rem" } },
            h("button", { class: "icon-btn", onclick: () => speak(WARMUP[index].el) }, "🔊"),
            nextBtn,
            h("button", {
              class: "btn btn-ghost",
              onclick: () => {
                index = Math.floor(Math.random() * WARMUP.length);
                drawQuestion();
              }
            }, "⤨")
          )
        ),
        panel.node
      ),
      h("div", {},
        h("div", { class: "card" },
          h("h3", {}, t("vocab.speakingQs")),
          h("ol", { class: "list-clean" },
            ...WARMUP.map((q, i) =>
              h("li", {},
                h("span", { style: { flex: 1 } }, q.el),
                h("button", {
                  class: "icon-btn",
                  onclick: () => { index = i; drawQuestion(); speak(q.el); }
                }, "🔊")
              )
            )
          )
        ),
        h("div", { class: "callout info", style: { marginTop: "1rem" } }, t("speaking.tip1"))
      )
    )
  );

  drawQuestion();
}

/* ------------------------------------------------------------------ */
/* Part 2 list                                                        */
/* ------------------------------------------------------------------ */

function renderPart2(root) {
  root.append(
    pageHead({
      eyebrow: t("speaking.part2"),
      title: t("speaking.monologue"),
      lead: t("speaking.points"),
      actions: [
        h("a", { class: "btn", href: "#/pictures" }, t("nav.pictures")),
        h("a", { class: "btn btn-sm btn-ghost", href: "#/speaking" }, `← ${t("speaking.title")}`)
      ]
    }),
    h("div", { class: "grid grid-2" },
      ...MONOLOGUES.map((m) =>
        h("a", { class: "card card-hover", href: `#/speaking/part2/${m.id}`, style: { color: "inherit" } },
          h("div", { class: "btn-row", style: { marginBottom: ".4rem" } },
            h("span", { class: "badge badge-brand" }, topicName(m.topicId)),
            getProgress().monologues?.[m.id]
              ? h("span", { class: "badge badge-ok", style: { marginLeft: "auto" } }, "✓") : null
          ),
          h("p", { style: { margin: 0, fontFamily: "var(--serif)", fontSize: "1.05rem" } }, m.prompt.el),
          h("div", { class: "muted small", style: { marginTop: ".4rem" } }, m.prompt.en)
        )
      )
    )
  );
}

/* ------------------------------------------------------------------ */
/* Part 2 detail                                                      */
/* ------------------------------------------------------------------ */

function renderMonologue(root, m) {
  const panel = practicePanel({ seconds: 120, label: t("pics.describe"), transcriptKey: `sp-${m.id}` });
  const modelWrap = h("div", { style: { display: "none" } });
  const modelBtn = h("button", { class: "btn" }, t("writing.revealModel"));
  modelBtn.addEventListener("click", () => {
    const open = modelWrap.style.display !== "none";
    modelWrap.style.display = open ? "none" : "block";
    modelBtn.textContent = open ? t("writing.revealModel") : t("common.hide");
  });
  mount(modelWrap,
    h("div", { class: "model-box" },
      h("div", { class: "eyebrow" }, t("common.model")),
      h("div", { class: "m-el" }, m.model.el),
      h("div", { class: "m-en" }, m.model.en)
    )
  );

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/speaking/part2" }, `← ${t("speaking.part2")}`),
      h("span", { class: "badge badge-brand" }, topicName(m.topicId))
    ),
    h("h1", { style: { fontSize: "1.6rem" } }, m.prompt.el),
    getLang() === "en" ? h("p", { class: "muted" }, m.prompt.en) : null,

    h("div", { class: "editor-shell" },
      h("div", {},
        h("div", { class: "card", style: { marginBottom: "1rem" } },
          h("h3", {}, t("speaking.points")),
          h("ul", { class: "list-clean" },
            ...m.points.map((p) => h("li", {}, "• ", pick(p)))
          ),
          h("div", { class: "btn-row", style: { marginTop: ".8rem" } },
            h("button", { class: "icon-btn", onclick: () => speak(m.prompt.el) }, "🔊"),
            h("button", {
              class: "btn btn-sm",
              onclick: () => { markSpeaking("monologue", m.id); toast(t("toast.markedDone")); }
            }, t("common.done"))
          )
        ),
        panel.node,
        h("div", { class: "btn-row", style: { marginTop: "1rem" } }, modelBtn),
        modelWrap,
        aiSpeakingPanel({
          kind: "monologue",
          promptText: m.prompt.el,
          getTranscript: () => panel.transcript.value
        })
      ),
      h("div", {},
        phrasesBox(m.phrases),
        h("div", { class: "callout info", style: { marginTop: "1rem" } }, t("speaking.tip2"))
      )
    )
  );
}

/* ------------------------------------------------------------------ */
/* Part 3 list                                                        */
/* ------------------------------------------------------------------ */

function renderPart3(root) {
  root.append(
    pageHead({
      eyebrow: t("speaking.part3"),
      title: t("speaking.rolePlay"),
      lead: t("speaking.readRole") + " (2′) · " + t("speaking.discuss") + " (5′)",
      actions: [h("a", { class: "btn btn-sm btn-ghost", href: "#/speaking" }, `← ${t("speaking.title")}`)]
    }),
    h("div", { class: "grid grid-2" },
      ...ROLEPLAYS.map((r) =>
        h("a", { class: "card card-hover", href: `#/speaking/part3/${r.id}`, style: { color: "inherit" } },
          h("div", { class: "btn-row", style: { marginBottom: ".4rem" } },
            h("span", { class: "badge badge-brand" }, topicName(r.topicId)),
            getProgress().speaking?.[r.id]
              ? h("span", { class: "badge badge-ok", style: { marginLeft: "auto" } }, "✓") : null
          ),
          h("h3", { style: { margin: ".2rem 0" } }, pick(r.title)),
          h("p", { class: "muted small", style: { margin: 0 } }, pick(r.situation))
        )
      )
    )
  );
}

/* ------------------------------------------------------------------ */
/* Part 3 detail                                                      */
/* ------------------------------------------------------------------ */

function renderRoleplay(root, r) {
  const readPanel = practicePanel({ seconds: 120, label: t("speaking.readRole") });
  const talkPanel = practicePanel({ seconds: 300, label: t("speaking.discuss"), transcriptKey: `rp-${r.id}` });
  const lang = getLang();

  const roleCard = (which) => {
    const role = which === "A" ? r.A : r.B;
    return h("div", { class: `role-card ${which.toLowerCase()}` },
      h("span", { class: "badge " + (which === "A" ? "badge-brand" : "badge-accent") },
        which === "A" ? t("speaking.roleA") : t("speaking.roleB")),
      h("div", { class: "role-text", style: { marginTop: ".6rem" } }, lang === "el" ? role.el : role.el),
      lang === "en" ? h("div", { class: "role-en" }, role.en) : null
    );
  };

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/speaking/part3" }, `← ${t("speaking.part3")}`),
      h("span", { class: "badge badge-brand" }, topicName(r.topicId))
    ),
    h("h1", { style: { fontSize: "1.6rem" } }, pick(r.title)),
    h("p", { class: "lead" }, pick(r.situation)),

    h("div", { class: "role-grid", style: { marginBottom: "1.2rem" } },
      roleCard("A"),
      roleCard("B")
    ),

    h("div", { class: "editor-shell" },
      h("div", {},
        h("h3", {}, `1 · ${t("speaking.readRole")}`),
        readPanel.node,
        h("h3", { style: { marginTop: "1.4rem" } }, `2 · ${t("speaking.discuss")}`),
        talkPanel.node,
        h("div", { class: "btn-row", style: { marginTop: "1rem" } },
          h("button", {
            class: "btn btn-primary",
            onclick: () => { markSpeaking("roleplay", r.id); toast(t("toast.markedDone")); }
          }, t("common.done"))
        ),
        aiSpeakingPanel({
          kind: "roleplay",
          promptText: `${r.situation.el} — ${r.A.el}`,
          getTranscript: () => talkPanel.transcript.value
        })
      ),
      h("div", {},
        phrasesBox(r.phrases),
        h("div", { class: "card", style: { marginTop: "1rem" } },
          h("h4", { style: { marginTop: 0 } }, t("common.tips")),
          h("ul", { class: "list-clean" },
            h("li", {}, t("speaking.tip3")),
            h("li", {}, t("exam.tip4"))
          )
        )
      )
    )
  );
}
