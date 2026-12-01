import { TOPICS, TOPIC_BY_ID, ALL_WORDS, POS_LABEL } from "../data/topics.js";
import {
  dueWords, srsStats, srsFor, reviewWord, markTopicStudied, markTopicQuiz, getProgress
} from "../store.js";
import { t, pick, getLang } from "../i18n.js";
import { h, mount, ring, speak, toast, shuffle, sample, countWords } from "../ui.js";
import { pageHead, statCard, emptyState, progressBar, topicName, topicIcon } from "./common.js";

export function vocabView({ id, navigate }) {
  const root = h("div");
  if (id === "review") renderReview(root, navigate);
  else if (id && TOPIC_BY_ID[id]) renderTopic(root, TOPIC_BY_ID[id], navigate);
  else renderIndex(root, navigate);
  return root;
}

/* ------------------------------------------------------------------ */
/* index                                                              */
/* ------------------------------------------------------------------ */

function renderIndex(root, navigate) {
  const due = dueWords(ALL_WORDS);
  const stats = srsStats(ALL_WORDS);
  const progress = getProgress();
  let query = "";

  const grid = h("div", { class: "grid grid-auto" });
  const countLine = h("p", { class: "muted small" });

  function cardFor(topic) {
    const p = progress.topics?.[topic.id] || {};
    const known = topic.words.filter((w) => (srsFor(w.id)?.box || 0) >= 3).length;
    const pct = Math.round((known / topic.words.length) * 100);
    return h("a", { class: "topic-card", href: `#/vocab/${topic.id}` },
      h("div", { class: "t-top" },
        h("span", { class: "t-ico" }, topic.icon),
        h("span", { class: "t-name" }, getLang() === "el" ? topic.el : topic.en)
      ),
      h("div", { class: "t-en" }, getLang() === "el" ? topic.en : topic.el),
      h("div", { class: "t-foot" },
        h("span", {}, `${known}/${topic.words.length}`),
        p.quizBest ? h("span", { class: "badge badge-brand" }, `${p.quizBest}%`) : null
      ),
      progressBar(pct)
    );
  }

  function drawGrid() {
    const q = query.trim().toLowerCase();
    const list = TOPICS.filter((topic) => {
      if (!q) return true;
      const hay = [topic.el, topic.en, topic.id].join(" ").toLowerCase();
      return hay.includes(q) || topic.words.some((w) => w.el.toLowerCase().includes(q) || w.en.toLowerCase().includes(q));
    });
    mount(grid, ...list.map(cardFor));
    countLine.textContent = q
      ? `${list.length} / ${TOPICS.length} ${t("vocab.topics").toLowerCase()}`
      : `${TOPICS.length} ${t("vocab.topics").toLowerCase()} · ${ALL_WORDS.length} ${t("common.wordsTotal")}`;
    if (!list.length) mount(grid, emptyState("🔍", t("common.noResults"), null, null));
  }

  const search = h("input", {
    type: "search",
    placeholder: t("vocab.searchPlaceholder"),
    "aria-label": t("common.search"),
    oninput: (e) => { query = e.target.value; drawGrid(); }
  });

  root.append(
    pageHead({
      eyebrow: t("app.title"),
      title: t("vocab.title"),
      lead: t("vocab.lead"),
      actions: [
        due.length
          ? h("a", { class: "btn btn-primary", href: "#/vocab/review" },
              t("vocab.startReview").replace("{n}", due.length))
          : null,
        h("a", { class: "btn", href: "#/pictures" }, t("nav.pictures"))
      ].filter(Boolean)
    }),

    h("div", { class: "stat-row", style: { marginBottom: "1.6rem" } },
      statCard(stats.seen, t("progress.wordsSeen")),
      statCard(stats.mastered, t("progress.mastered")),
      statCard(stats.learning, t("vocab.learning")),
      statCard(due.length, t("progress.dueNow"))
    ),

    h("div", { class: "section-head" },
      h("h2", {}, t("vocab.topics")),
      h("div", { style: { minWidth: "240px", flex: "0 1 320px" } }, search)
    ),
    countLine,
    h("div", { style: { marginTop: "1rem" } }, grid)
  );

  drawGrid();
}

/* ------------------------------------------------------------------ */
/* topic                                                              */
/* ------------------------------------------------------------------ */

function renderTopic(root, topic, navigate) {
  const due = dueWords(topic.words);
  const known = topic.words.filter((w) => (srsFor(w.id)?.box || 0) >= 3).length;
  const pct = Math.round((known / topic.words.length) * 100);
  let tab = "words";

  const body = h("div", { style: { marginTop: "1.2rem" } });

  function drawWords() {
    mount(body,
      h("div", { class: "card" },
        h("ul", { class: "list-clean" },
          ...topic.words.map((w) => {
            const rec = srsFor(w.id);
            const dot = rec
              ? h("span", {
                  class: `badge ${rec.box >= 4 ? "badge-ok" : rec.box >= 3 ? "badge-brand" : "badge-warn"}`,
                  title: rec.box >= 4 ? t("progress.mastered") : t("vocab.known")
                }, rec.box >= 4 ? "★" : rec.box)
              : h("span", { class: "badge" }, t("common.new"));
            return h("li", {},
              h("div", { style: { minWidth: 0, flex: 1 } },
                h("div", { class: "serif", style: { fontSize: "1.05rem" } }, w.el),
                h("div", { class: "muted small" }, w.en),
                w.note ? h("div", { class: "muted small" }, w.note) : null
              ),
              h("span", { class: "badge" }, POS_LABEL[w.pos] ? pick(POS_LABEL[w.pos]) : w.pos),
              dot,
              h("button", {
                class: "icon-btn",
                title: t("common.listen"),
                "aria-label": t("common.listen"),
                onclick: () => speak(w.el)
              }, "🔊")
            );
          })
        )
      )
    );
  }

  function drawPhrases() {
    mount(body,
      h("div", { class: "card" },
        h("ul", { class: "list-clean" },
          ...topic.phrases.map(([el, en]) =>
            h("li", {},
              h("div", { style: { minWidth: 0, flex: 1 } },
                h("div", {}, el),
                h("div", { class: "muted small" }, en)
              ),
              h("button", {
                class: "icon-btn", title: t("common.listen"), "aria-label": t("common.listen"),
                onclick: () => speak(el)
              }, "🔊")
            )
          )
        )
      )
    );
  }

  function drawSpeaking() {
    mount(body,
      h("div", { class: "card" },
        h("p", { class: "muted small" }, t("speaking.questions")),
        h("ol", { class: "list-clean" },
          ...topic.speaking.map((q) =>
            h("li", {},
              h("span", { style: { flex: 1 } }, q),
              h("a", { class: "btn btn-sm", href: "#/speaking/part2" }, t("common.start"))
            )
          )
        )
      ),
      h("div", { class: "callout info", style: { marginTop: "1rem" } },
        t("speaking.tip1"))
    );
  }

  function drawTab() {
    if (tab === "words") drawWords();
    else if (tab === "phrases") drawPhrases();
    else drawSpeaking();
  }

  const tabsBar = h("div", { class: "tabs", role: "tablist" });
  function drawTabs() {
    mount(tabsBar,
      ...[
        ["words", `${t("vocab.words")} (${topic.words.length})`],
        ["phrases", `${t("vocab.phrases")} (${topic.phrases.length})`],
        ["speaking", t("vocab.speakingQs")]
      ].map(([key, label]) =>
        h("button", {
          class: "tab" + (tab === key ? " active" : ""),
          "aria-selected": tab === key ? "true" : "false",
          onclick: () => { tab = key; drawTabs(); drawTab(); }
        }, label)
      )
    );
  }

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/vocab" }, `← ${t("vocab.topics")}`),
      h("span", { class: "badge" }, `${known}/${topic.words.length} ${t("vocab.known")}`),
      due.length ? h("span", { class: "badge badge-warn" }, `${due.length} ${t("common.due")}`) : null
    ),
    h("div", { class: "section-head" },
      h("div", {},
        h("div", { class: "eyebrow" }, t("common.topic")),
        h("h1", { style: { marginBottom: ".2rem" } }, `${topic.icon} ${getLang() === "el" ? topic.el : topic.en}`),
        h("p", { class: "muted", style: { margin: 0 } }, getLang() === "el" ? topic.en : topic.el)
      ),
      ring(pct, 64)
    ),
    h("div", { class: "card", style: { marginBottom: "1.2rem" } },
      h("div", { class: "btn-row" },
        h("button", { class: "btn btn-primary", onclick: () => startStudy(root, topic, navigate, [...topic.words]) },
          `▶ ${t("common.start")} · ${topic.words.length} ${t("vocab.words")}`),
        h("button", { class: "btn", onclick: () => startStudy(root, topic, navigate, due, true) },
          `${t("common.review")}${due.length ? ` (${due.length})` : ""}`),
        h("button", { class: "btn btn-accent", onclick: () => startQuiz(root, topic, navigate) },
          `${t("vocab.quiz")}`),
        h("span", { class: "muted small", style: { marginLeft: "auto" } },
          t("vocab.gradeHint"))
      ),
      h("div", { style: { marginTop: ".9rem" } }, progressBar(pct))
    ),
    tabsBar,
    body
  );

  drawTabs();
  drawTab();
}

/* ------------------------------------------------------------------ */
/* flashcard session                                                  */
/* ------------------------------------------------------------------ */

function startStudy(root, topic, navigate, words, reviewMode = false) {
  const list = reviewMode ? shuffle(words) : shuffle(words);
  if (!list.length) {
    toast(t("vocab.noDue"));
    return;
  }
  let i = 0;
  let flipped = false;
  let again = 0;
  const results = [];

  const progressLine = h("div", { class: "muted small" });
  const cardWrap = h("div", { class: "flash-wrap" });
  const backRow = h("div", { class: "btn-row", style: { marginBottom: "1rem" } });

  function draw() {
    if (i >= list.length) return drawDone();
    const w = list[i];
    const topicOf = TOPIC_BY_ID[w.topicId];
    progressLine.textContent = `${i + 1} / ${list.length}`;

    const card = h("div", {
      class: "flash" + (flipped ? " flipped" : ""),
      role: "button",
      tabindex: "0",
      "aria-label": t("vocab.flip"),
      onclick: () => { flipped = !flipped; draw(); },
      onkeydown: (e) => {
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); flipped = !flipped; draw(); }
      }
    },
      h("button", {
        class: "icon-btn f-audio",
        title: t("common.listen"),
        onclick: (e) => { e.stopPropagation(); speak(w.el); }
      }, "🔊"),
      h("div", { class: "f-label" },
        `${topicOf ? topicOf.icon + " " + pick(topicOf) : ""} · ${POS_LABEL[w.pos] ? pick(POS_LABEL[w.pos]) : w.pos}`),
      h("div", { class: "f-el" }, w.el),
      flipped
        ? h("div", { class: "f-en" }, w.en)
        : h("div", { class: "f-en muted" }, "…"),
      flipped && w.note ? h("div", { class: "f-note" }, w.note) : null,
      h("div", { class: "f-tap" }, flipped ? t("vocab.gradeHint") : t("vocab.flashHint"))
    );

    const gradeRow = flipped
      ? h("div", { class: "rate-row" },
          h("button", { class: "btn", onclick: () => grade("again") }, `↺ ${t("vocab.again")}`),
          h("button", { class: "btn btn-primary", onclick: () => grade("good") }, `✓ ${t("vocab.good")}`),
          h("button", { class: "btn btn-accent", onclick: () => grade("easy") }, `★ ${t("vocab.easy")}`)
        )
      : h("div", { class: "rate-row" },
          h("button", { class: "btn btn-primary", style: { gridColumn: "1 / -1" }, onclick: () => { flipped = true; draw(); } },
            t("common.reveal"))
        );

    mount(cardWrap,
      progressLine,
      h("div", { style: { marginTop: ".6rem" } }, card),
      gradeRow,
      h("div", { class: "center muted small", style: { marginTop: ".8rem" } },
        `${t("vocab.remaining").replace("{n}", list.length - i - 1)}`)
    );
  }

  function grade(g) {
    const w = list[i];
    reviewWord(w.id, g);
    results.push({ id: w.id, grade: g });
    if (g === "again") { again++; list.push(w); }
    i++;
    flipped = false;
    draw();
  }

  function drawDone() {
    const total = results.length;
    const good = results.filter((r) => r.grade !== "again").length;
    if (!reviewMode) markTopicStudied(topic.id, { studied: Date.now() });
    const actions = reviewMode
      ? [
          h("button", {
            class: "btn btn-primary",
            onclick: () => {
              const next = shuffle(dueWords(ALL_WORDS)).slice(0, 20);
              if (!next.length) { location.hash = "#/vocab"; return; }
              startStudy(root, topic, navigate, next, true);
            }
          }, t("common.review")),
          h("button", { class: "btn", onclick: () => { location.hash = "#/vocab"; } }, t("vocab.topics"))
        ]
      : [
          h("button", {
            class: "btn btn-primary",
            onclick: () => startStudy(root, topic, navigate, topic.words, false)
          }, t("common.tryAgain")),
          h("button", { class: "btn btn-accent", onclick: () => startQuiz(root, topic, navigate) }, t("vocab.quiz")),
          h("button", { class: "btn", onclick: () => renderTopic(root, topic, navigate) }, t("common.back"))
        ];
    mount(cardWrap,
      h("div", { class: "card center", style: { padding: "2.5rem 1.5rem" } },
        h("div", { style: { fontSize: "2.4rem" } }, "🎉"),
        h("h2", {}, t("common.done")),
        h("p", { class: "muted" }, `${good} / ${total} · ${Math.round((good / Math.max(1, total)) * 100)}%`),
        h("div", { class: "btn-row", style: { justifyContent: "center", marginTop: "1.2rem" } }, ...actions)
      )
    );
  }

  function keyHandler(e) {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "1") flipped ? grade("again") : (flipped = true, draw());
    else if (e.key === "2" && flipped) grade("good");
    else if (e.key === "3" && flipped) grade("easy");
  }
  document.addEventListener("keydown", keyHandler);
  const observer = new MutationObserver(() => {
    if (!document.body.contains(root)) {
      document.removeEventListener("keydown", keyHandler);
      observer.disconnect();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  mount(root,
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("button", {
        class: "btn btn-sm btn-ghost",
        onclick: () => {
          if (reviewMode) location.hash = "#/vocab";
          else renderTopic(root, topic, navigate);
        }
      }, `← ${t("common.back")}`),
      h("span", { class: "badge badge-brand" }, reviewMode ? t("vocab.mixed") : pick(topic)),
      h("span", { class: "muted small", style: { marginLeft: "auto" } }, t("vocab.gradeHint"))
    ),
    cardWrap
  );
  draw();
}

/* ------------------------------------------------------------------ */
/* quiz                                                               */
/* ------------------------------------------------------------------ */

function startQuiz(root, topic, navigate) {
  const pool = topic.words.length >= 4 ? topic.words : ALL_WORDS;
  const chosen = sample(topic.words, Math.min(10, topic.words.length));
  let i = 0;
  let score = 0;
  let answered = false;

  const questions = chosen.map((w) => {
    const distractors = sample(pool.filter((x) => x.id !== w.id), 3).map((x) => x.en);
    const options = shuffle([w.en, ...distractors]);
    return { word: w, options, answer: w.en };
  });

  const wrap = h("div", { class: "flash-wrap" });

  function draw() {
    if (i >= questions.length) return drawDone();
    const q = questions[i];
    answered = false;
    mount(wrap,
      h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
        h("span", { class: "badge badge-brand" }, `${i + 1} / ${questions.length}`),
        h("span", { class: "muted small", style: { marginLeft: "auto" } },
          `${t("common.score")}: ${score}`)
      ),
      h("div", { class: "card" },
        h("div", { class: "muted small" }, t("vocab.quizPrompt")),
        h("div", { class: "serif", style: { fontSize: "2rem", margin: ".4rem 0 1.2rem" } }, q.word.el),
        h("div", { class: "grid", style: { gap: ".5rem" } },
          ...q.options.map((opt) =>
            h("button", {
              class: "quiz-option",
              onclick: (e) => {
                if (answered) return;
                answered = true;
                const btn = e.currentTarget;
                const ok = opt === q.answer;
                btn.classList.add(ok ? "correct" : "wrong");
                if (ok) score++;
                else {
                  for (const b of wrap.querySelectorAll(".quiz-option")) {
                    if (b.textContent === q.answer) b.classList.add("correct");
                  }
                }
                setTimeout(() => { i++; draw(); }, ok ? 450 : 1100);
              }
            }, opt)
          )
        ),
        h("button", {
          class: "icon-btn", style: { marginTop: ".9rem" },
          title: t("common.listen"), onclick: () => speak(q.word.el)
        }, "🔊")
      )
    );
  }

  function drawDone() {
    const pct = Math.round((score / questions.length) * 100);
    markTopicQuiz(topic.id, score, questions.length);
    mount(wrap,
      h("div", { class: "card center", style: { padding: "2.5rem 1.5rem" } },
        h("div", { style: { fontSize: "2.4rem" } }, pct >= 80 ? "🏆" : pct >= 60 ? "👍" : "📚"),
        h("h2", {}, t("vocab.quizDone")),
        h("div", { class: "score-big", style: { margin: ".6rem 0" } }, `${pct}%`,
          h("small", {}, ` · ${score}/${questions.length}`)),
        h("div", { class: "badge " + (pct >= 60 ? "badge-ok" : "badge-warn") },
          pct >= 60 ? t("common.pass") : t("common.tryAgain")),
        h("div", { class: "btn-row", style: { justifyContent: "center", marginTop: "1.2rem" } },
          h("button", { class: "btn btn-primary", onclick: () => startQuiz(root, topic, navigate) }, t("vocab.quizAgain")),
          h("button", { class: "btn", onclick: () => startStudy(root, topic, navigate, topic.words) }, t("common.review")),
          h("button", { class: "btn btn-ghost", onclick: () => renderTopic(root, topic, navigate) }, t("common.back"))
        )
      )
    );
  }

  mount(root,
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("button", {
        class: "btn btn-sm btn-ghost",
        onclick: () => {
          if (reviewMode) location.hash = "#/vocab";
          else renderTopic(root, topic, navigate);
        }
      }, `← ${t("common.back")}`),
      h("span", { class: "badge badge-accent" }, `${t("vocab.quiz")} · ${pick(topic)}`)
    ),
    wrap
  );
  draw();
}

/* ------------------------------------------------------------------ */
/* mixed review                                                       */
/* ------------------------------------------------------------------ */

function renderReview(root, navigate) {
  const due = shuffle(dueWords(ALL_WORDS)).slice(0, 20);
  const fallbackTopic = { id: "__mixed", el: t("vocab.mixed"), en: t("vocab.mixed"), icon: "🔁" };

  if (!due.length) {
    root.append(
      pageHead({ eyebrow: t("vocab.review"), title: t("vocab.review"), lead: t("vocab.reviewLead") }),
      emptyState("✅", t("vocab.noDue"), t("home.allDone"),
        h("a", { class: "btn btn-primary", href: "#/vocab", style: { marginTop: "1rem" } }, t("vocab.topics")))
    );
    return;
  }

  root.append(
    pageHead({
      eyebrow: t("vocab.review"),
      title: t("vocab.mixed"),
      lead: t("vocab.reviewLead"),
      actions: [h("a", { class: "btn btn-sm btn-ghost", href: "#/vocab" }, `← ${t("vocab.topics")}`)]
    })
  );
  const holder = h("div");
  root.append(holder);

  startStudy(holder, fallbackTopic, navigate, due, true);
}
