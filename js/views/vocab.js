import { TOPICS, TOPIC_BY_ID, ALL_WORDS, POS_LABEL } from "../data/topics.js";
import { t, pick, getLang } from "../i18n.js";
import { h, mount, speak, shuffle, sample } from "../ui.js";
import { pageHead, emptyState } from "./common.js";

export function vocabView({ id, navigate }) {
  const root = h("div");
  if (id && TOPIC_BY_ID[id]) renderTopic(root, TOPIC_BY_ID[id], navigate);
  else renderIndex(root, navigate);
  return root;
}

/* ------------------------------------------------------------------ */
/* index                                                              */
/* ------------------------------------------------------------------ */

function renderIndex(root, navigate) {
  let query = "";

  const grid = h("div", { class: "grid grid-auto" });
  const countLine = h("p", { class: "muted small" });

  function cardFor(topic) {
    return h("a", { class: "topic-card", href: `#/vocab/${topic.id}` },
      h("div", { class: "t-top" },
        h("span", { class: "t-ico" }, topic.icon),
        h("span", { class: "t-name" }, getLang() === "el" ? topic.el : topic.en)
      ),
      h("div", { class: "t-en" }, getLang() === "el" ? topic.en : topic.el),
      h("div", { class: "t-foot" },
        h("span", {}, `${topic.words.length} ${t("common.words")}`),
        h("span", { class: "muted small" }, `${topic.phrases.length} ${t("vocab.phrases").toLowerCase()}`)
      )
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
      actions: [h("a", { class: "btn", href: "#/pictures" }, t("nav.pictures"))]
    }),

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
  let tab = "words";

  const body = h("div", { style: { marginTop: "1.2rem" } });

  function drawWords() {
    mount(body,
      h("div", { class: "card" },
        h("ul", { class: "list-clean" },
          ...topic.words.map((w) =>
            h("li", {},
              h("div", { style: { minWidth: 0, flex: 1 } },
                h("div", { class: "serif", style: { fontSize: "1.05rem" } }, w.el),
                h("div", { class: "muted small" }, w.en),
                w.note ? h("div", { class: "muted small" }, w.note) : null
              ),
              h("span", { class: "badge" }, POS_LABEL[w.pos] ? pick(POS_LABEL[w.pos]) : w.pos),
              h("button", {
                class: "icon-btn",
                title: t("common.listen"),
                "aria-label": t("common.listen"),
                onclick: () => speak(w.el)
              }, "🔊")
            )
          )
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
      h("span", { class: "badge" }, `${topic.words.length} ${t("vocab.words")}`)
    ),
    h("div", { class: "section-head" },
      h("div", {},
        h("div", { class: "eyebrow" }, t("common.topic")),
        h("h1", { style: { marginBottom: ".2rem" } }, `${topic.icon} ${getLang() === "el" ? topic.el : topic.en}`),
        h("p", { class: "muted", style: { margin: 0 } }, getLang() === "el" ? topic.en : topic.el)
      )
    ),
    h("div", { class: "card", style: { marginBottom: "1.2rem" } },
      h("div", { class: "btn-row" },
        h("button", { class: "btn btn-primary", onclick: () => startStudy(root, topic, navigate, [...topic.words]) },
          `▶ ${t("common.start")} · ${topic.words.length} ${t("vocab.words")}`),
        h("button", { class: "btn btn-accent", onclick: () => startQuiz(root, topic, navigate) },
          `${t("vocab.quiz")}`)
      )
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

function startStudy(root, topic, navigate, words) {
  const list = shuffle(words);
  if (!list.length) return;
  let i = 0;
  let flipped = false;
  const repeated = new Set();

  const progressLine = h("div", { class: "muted small" });
  const cardWrap = h("div", { class: "flash-wrap" });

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
      h("div", { class: "f-tap" }, t("vocab.flashHint"))
    );

    const actionRow = flipped
      ? h("div", { class: "rate-row" },
          h("button", { class: "btn", onclick: () => repeat() }, `↺ ${t("vocab.repeat")}`),
          h("button", { class: "btn btn-primary", onclick: () => next() }, `${t("common.next")} →`)
        )
      : h("div", { class: "rate-row" },
          h("button", { class: "btn btn-primary", style: { gridColumn: "1 / -1" }, onclick: () => { flipped = true; draw(); } },
            t("common.reveal"))
        );

    mount(cardWrap,
      progressLine,
      h("div", { style: { marginTop: ".6rem" } }, card),
      actionRow,
      h("div", { class: "center muted small", style: { marginTop: ".8rem" } },
        `${t("vocab.remaining").replace("{n}", list.length - i - 1)}`)
    );
  }

  function next() {
    i++;
    flipped = false;
    draw();
  }

  // Put the current word back at the end of the deck, once.
  function repeat() {
    const w = list[i];
    if (!repeated.has(w.id)) {
      repeated.add(w.id);
      list.push(w);
    }
    next();
  }

  function drawDone() {
    const actions = [
      h("button", {
        class: "btn btn-primary",
        onclick: () => startStudy(root, topic, navigate, topic.words)
      }, t("common.tryAgain")),
      h("button", { class: "btn btn-accent", onclick: () => startQuiz(root, topic, navigate) }, t("vocab.quiz")),
      h("button", { class: "btn", onclick: () => renderTopic(root, topic, navigate) }, t("common.back"))
    ];
    mount(cardWrap,
      h("div", { class: "card center", style: { padding: "2.5rem 1.5rem" } },
        h("div", { style: { fontSize: "2.4rem" } }, "🎉"),
        h("h2", {}, t("common.done")),
        h("p", { class: "muted" }, `${list.length} ${t("vocab.words")}`),
        h("div", { class: "btn-row", style: { justifyContent: "center", marginTop: "1.2rem" } }, ...actions)
      )
    );
  }

  mount(root,
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("button", {
        class: "btn btn-sm btn-ghost",
        onclick: () => renderTopic(root, topic, navigate)
      }, `← ${t("common.back")}`),
      h("span", { class: "badge badge-brand" }, pick(topic))
    ),
    cardWrap
  );
  draw();
}

/* ------------------------------------------------------------------ */
/* quiz                                                               */
/* ------------------------------------------------------------------ */

/**
 * Three wrong meanings, all sharing the word's part of speech: same-POS words
 * from the topic first, then the whole word bank. Identical meanings and the
 * word itself are skipped, so the options are never a mix of nouns and verbs.
 */
function distractorsFor(word, pool, count = 3) {
  const seen = new Set([word.en]);
  const out = [];

  const fill = (candidates) => {
    for (const cand of shuffle(candidates)) {
      if (out.length >= count) return;
      if (cand.id === word.id || seen.has(cand.en)) continue;
      seen.add(cand.en);
      out.push(cand.en);
    }
  };

  fill(pool.filter((x) => x.pos === word.pos));
  fill(ALL_WORDS.filter((x) => x.pos === word.pos));
  fill(ALL_WORDS); // safety net if a part of speech ever has fewer than 4 words
  return out;
}

function startQuiz(root, topic, navigate) {
  const pool = topic.words.length >= 4 ? topic.words : ALL_WORDS;
  const chosen = sample(topic.words, Math.min(10, topic.words.length));
  let i = 0;
  let score = 0;
  let answered = false;

  const questions = chosen.map((w) => {
    const options = shuffle([w.en, ...distractorsFor(w, pool)]);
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
        onclick: () => renderTopic(root, topic, navigate)
      }, `← ${t("common.back")}`),
      h("span", { class: "badge badge-accent" }, `${t("vocab.quiz")} · ${pick(topic)}`)
    ),
    wrap
  );
  draw();
}
