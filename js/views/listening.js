import { LISTENING_SETS, LISTENING_SPEC } from "../data/listening.js";
import { markListening, getProgress } from "../store.js";
import { t, pick, getLang } from "../i18n.js";
import { h, mount, toast, speak, ring, playLines, stopSpeaking } from "../ui.js";
import { pageHead, topicName } from "./common.js";

export function listeningView({ id }) {
  const root = h("div");
  if (id && LISTENING_SETS.some((s) => s.id === id)) {
    renderPaper(root, LISTENING_SETS.find((s) => s.id === id));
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
      title: t("listening.title"),
      lead: t("listening.lead"),
      actions: [h("a", { class: "btn", href: "#/reading" }, t("reading.title"))]
    }),
    h("div", { class: "stat-row", style: { marginBottom: "1.6rem" } },
      h("div", { class: "stat" }, h("b", {}, "4"), h("small", {}, t("listening.papers"))),
      h("div", { class: "stat" }, h("b", {}, "25′"), h("small", {}, t("reading.time"))),
      h("div", { class: "stat" }, h("b", {}, "25"), h("small", {}, t("exam.marks"))),
      h("div", { class: "stat" }, h("b", {}, "2×"), h("small", {}, t("listening.play")))
    ),
    h("div", { class: "callout info", style: { marginBottom: "1rem" } }, t("listening.tip")),
    h("div", { class: "callout", style: { marginBottom: "1.4rem" } }, t("listening.audioNote")),
    h("div", { class: "grid grid-2" },
      ...LISTENING_SETS.map((set) => {
        const done = progress.listening?.[set.id];
        return h("a", { class: "card card-hover", href: `#/listening/${set.id}`, style: { color: "inherit" } },
          h("div", { class: "btn-row", style: { marginBottom: ".4rem" } },
            h("span", { class: "badge badge-brand" }, `${set.notes.items.length + set.table.rows.length} ${t("reading.statement").toLowerCase()}`),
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

/* ------------------------------------------------------------------ */
/* paper                                                              */
/* ------------------------------------------------------------------ */

function renderPaper(root, set) {
  let active = "notes";
  const state = {
    notes: { values: {}, checked: false, score: 0 },
    table: { values: {}, checked: false, score: 0 }
  };
  const progress = getProgress();
  const best = progress.listening?.[set.id]?.best || 0;

  const tabsBar = h("div", { class: "tabs" });
  const host = h("div");
  const totalBadge = h("span", { class: "badge badge-brand" }, `0 / 25`);

  function totalScore() {
    return (state.notes.score || 0) + (state.table.score || 0);
  }

  function drawTabs() {
    mount(tabsBar,
      ...[
        ["notes", t("listening.task1")],
        ["table", t("listening.task2")]
      ].map(([key, label]) =>
        h("button", {
          class: "tab" + (active === key ? " active" : ""),
          onclick: () => {
            stopSpeaking();
            active = key;
            drawTabs();
            drawTask();
          }
        }, label,
          state[key].checked
            ? h("span", { class: "badge badge-ok", style: { marginLeft: ".4rem" } },
                `${state[key].score}/${key === "notes" ? LISTENING_SPEC.task1 : LISTENING_SPEC.task2}`)
            : null)
      )
    );
  }

  function drawTask() {
    if (active === "notes") {
      mount(host, notesTask(set, state.notes, onChecked));
    } else {
      mount(host, tableTask(set, state.table, onChecked));
    }
  }

  function onChecked() {
    totalBadge.textContent = `${totalScore()} / 25`;
    drawTabs();
    drawTask();
    if (state.notes.checked && state.table.checked) {
      markListening(set.id, totalScore(), 25);
      toast(`${t("common.score")}: ${totalScore()}/25`);
    }
  }

  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/listening" }, `← ${t("listening.title")}`),
      h("span", { class: "badge badge-brand" }, `${set.minutes}′`),
      h("span", { class: "badge" }, `2 × ${t("listening.play").toLowerCase()}`),
      h("span", { style: { marginLeft: "auto" } }, totalBadge),
      h("span", { class: "muted small" },
        best ? `${t("reading.best")}: ${best}/25` : "")
    ),
    h("div", { class: "section-head" },
      h("div", {},
        h("div", { class: "eyebrow" }, t("listening.title")),
        h("h1", { style: { marginBottom: ".25rem" } }, pick(set.title)),
        h("div", { class: "muted small" }, set.topics.map(topicName).join(" · "))
      ),
      ring((best / 25) * 100, 64)
    ),
    tabsBar,
    host,
    h("div", { class: "card", style: { marginTop: "1.4rem" } },
      h("h3", {}, t("reading.glossary")),
      h("ul", { class: "list-clean" },
        ...set.glossary.map(([el, en]) =>
          h("li", {},
            h("span", { style: { flex: 1 } }, el),
            h("span", { class: "muted small" }, en),
            h("button", { class: "icon-btn", onclick: () => speak(el), title: t("common.listen") }, "🔊"))
        )
      )
    ),
    h("div", { class: "btn-row", style: { marginTop: "1.4rem" } },
      h("a", { class: "btn", href: "#/listening" }, t("listening.allPapers")),
      h("a", { class: "btn btn-ghost", href: "#/reading" }, t("reading.title"))
    )
  );

  drawTabs();
  drawTask();
}

/* ------------------------------------------------------------------ */
/* audio player                                                       */
/* ------------------------------------------------------------------ */

function audioPlayer({ lines, checked = false, onNoVoice }) {
  let plays = LISTENING_SPEC.plays;
  let unlimited = checked;
  let playing = false;

  const counter = h("span", { class: "badge" }, t("listening.playsLeft").replace("{n}", plays));
  const status = h("span", { class: "muted small" });
  const btn = h("button", { class: "btn btn-primary" }, t("listening.play"));
  const bars = h("div", { class: "audio-bars", style: { display: "none" } },
    ...Array.from({ length: 9 }, () => h("span", {}))
  );

  function update() {
    btn.textContent = playing ? t("listening.stop") : t("listening.play");
    counter.textContent = unlimited
      ? t("listening.playsLeft").replace("{n}", "∞")
      : t("listening.playsLeft").replace("{n}", plays);
    counter.className = "badge" + (plays > 0 || unlimited ? "" : " badge-warn");
    status.textContent = playing ? t("listening.playing") : "";
    bars.style.display = playing ? "flex" : "none";
  }

  btn.addEventListener("click", () => {
    if (playing) {
      stopSpeaking();
      playing = false;
      update();
      return;
    }
    if (!unlimited) {
      if (plays <= 0) {
        toast(t("listening.noMorePlays"));
        return;
      }
      plays--;
    }
    playing = true;
    const started = playLines(lines, {
      onEnd: () => { playing = false; update(); }
    });
    if (!started) {
      playing = false;
      if (!unlimited) plays++;
      status.textContent = t("listening.noVoice");
      toast(t("listening.noVoice"));
      onNoVoice?.();
    }
    update();
  });

  update();

  return {
    node: h("div", { class: "audio-card" },
      h("div", { style: { display: "flex", alignItems: "center", gap: ".8rem", flexWrap: "wrap" } },
        bars,
        h("div", { style: { flex: 1, minWidth: "150px" } },
          h("div", { style: { fontWeight: 700 } }, t("listening.play")),
          h("div", { class: "muted small" }, t("listening.audioNote"))
        ),
        counter,
        btn
      ),
      status ? h("div", { style: { marginTop: ".4rem" } }, status) : null
    ),
    /** unlock unlimited replays once the task has been checked */
    unlock() {
      unlimited = true;
      update();
    }
  };
}

/* ------------------------------------------------------------------ */
/* task 1 – notes                                                     */
/* ------------------------------------------------------------------ */

function notesTask(set, st, onChecked) {
  const lines = set.monologue.lines.map((text) => ({
    text,
    pitch: set.monologue.speaker.pitch,
    rate: set.monologue.speaker.rate
  }));
  const inputs = [];
  const list = h("div");
  const resultSlot = h("div", { style: { marginTop: "1rem" } });
  const checkBtn = h("button", { class: "btn btn-primary" }, t("listening.check"));
  const retryBtn = h("button", { class: "btn", style: { display: "none" } }, t("common.tryAgain"));
  const transcriptBtn = h("button", { class: "btn btn-ghost" }, t("listening.showTranscript"));
  const transcriptBox = h("div", { style: { display: "none", marginTop: "1rem" } });
  const player = audioPlayer({
    lines,
    checked: st.checked,
    onNoVoice: () => revealTranscript()
  });

  function revealTranscript() {
    transcriptBtn.disabled = false;
    transcriptBtn.textContent = t("listening.hideTranscript");
    transcriptBox.style.display = "block";
    if (!transcriptBox.firstChild) {
      mount(transcriptBox, transcriptNode(
        set.monologue.lines.map((text) => ({ text })),
        { name: set.monologue.speaker.name },
        true
      ));
    }
  }

  bindInputs(list, set.notes.items, st, inputs);
  checkBtn.addEventListener("click", () => {
    if (st.checked) return;
    st.checked = true;
    st.score = scoreItems(set.notes.items, st.values);
    onChecked();
  });

  retryBtn.addEventListener("click", () => {
    stopSpeaking();
    st.values = {};
    st.checked = false;
    st.score = 0;
    onChecked();
  });

  transcriptBtn.addEventListener("click", () => {
    const open = transcriptBox.style.display !== "none";
    transcriptBox.style.display = open ? "none" : "block";
    transcriptBtn.textContent = open ? t("listening.showTranscript") : t("listening.hideTranscript");
    if (!open) {
      mount(transcriptBox, transcriptNode(
        set.monologue.lines.map((text) => ({ text })),
        { name: set.monologue.speaker.name },
        true
      ));
    }
  });
  transcriptBtn.disabled = !st.checked;
  transcriptBtn.title = st.checked ? "" : t("listening.transcriptLocked");

  if (st.checked) {
    resultSlot.append(h("div", { class: "callout " + (st.score / 12 >= 0.6 ? "ok" : "warn") },
      `${t("common.score")}: ${st.score} / 12`));
    checkBtn.disabled = true;
    retryBtn.style.display = "inline-flex";
    transcriptBtn.disabled = false;
  }

  return h("div", { class: "card" },
    h("div", { class: "section-head", style: { marginBottom: ".6rem" } },
      h("h3", { style: { margin: 0 } }, t("listening.task1")),
      st.checked ? h("span", { class: "badge badge-ok" }, `${st.score} / 12`) : null
    ),
    h("p", { class: "muted small" }, pick(set.notes.instructions)),
    player.node,
    h("div", { style: { marginTop: "1.1rem" } },
      h("div", { class: "eyebrow" }, t("listening.notes")),
      list
    ),
    h("div", { class: "btn-row", style: { marginTop: "1.2rem" } }, checkBtn, retryBtn, transcriptBtn),
    resultSlot,
    transcriptBox
  );
}

/* ------------------------------------------------------------------ */
/* task 2 – table                                                     */
/* ------------------------------------------------------------------ */

function tableTask(set, st, onChecked) {
  const lines = set.dialogue.lines.map((l) => ({
    text: l.text,
    pitch: set.dialogue.speakers[l.who].pitch,
    rate: set.dialogue.speakers[l.who].rate
  }));
  const isChoice = Array.isArray(set.table.options);
  const inputs = [];
  const list = h("div");

  if (isChoice) {
    list.append(
      h("div", { class: "btn-row", style: { marginBottom: ".8rem" } },
        ...set.table.options.map((o) =>
          h("span", { class: "pill" }, `${o.id} · ${pick(o.label)}`)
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
            ...set.table.rows.map((row, i) => {
              const sel = h("select", { onchange: (e) => { st.values[i] = e.target.value; } },
                h("option", { value: "" }, "—"),
                ...set.table.options.map((o) => h("option", { value: o.id }, o.id))
              );
              sel.disabled = st.checked;
              if (st.checked) sel.classList.add(st.values[i] === row.answer ? "correct" : "wrong");
              sel.value = st.values[i] || "";
              inputs.push(sel);
              return h("tr", {},
                h("td", { class: "muted" }, String(i + 1)),
                h("td", {}, pick(row.label)),
                h("td", {}, sel,
                  st.checked && st.values[i] !== row.answer
                    ? h("div", { class: "small", style: { color: "var(--ok)" } }, row.answer)
                    : null)
              );
            })
          )
        )
      )
    );
  } else {
    set.table.rows.forEach((row, i) => {
      const input = h("input", {
        class: "note-input",
        type: "text",
        value: st.values[i] || "",
        disabled: st.checked,
        "aria-label": pick(row.label),
        oninput: (e) => { st.values[i] = e.target.value; }
      });
      if (st.checked) input.classList.add(isCorrect(row, st.values[i]) ? "correct" : "wrong");
      inputs.push(input);
      list.append(
        h("div", { class: "note-line" },
          h("span", { class: "note-num" }, String(i + 1)),
          h("span", { style: { minWidth: "45%" } }, pick(row.label)),
          input,
          st.checked && !isCorrect(row, st.values[i])
            ? h("span", { class: "note-answer" }, row.answer)
            : null
        )
      );
    });
  }

  const resultSlot = h("div", { style: { marginTop: "1rem" } });
  const checkBtn = h("button", { class: "btn btn-primary" }, t("listening.check"));
  const retryBtn = h("button", { class: "btn", style: { display: "none" } }, t("common.tryAgain"));
  const transcriptBtn = h("button", { class: "btn btn-ghost" }, t("listening.showTranscript"));
  const transcriptBox = h("div", { style: { display: "none", marginTop: "1rem" } });
  const player = audioPlayer({
    lines,
    checked: st.checked,
    onNoVoice: () => revealTranscript()
  });

  function revealTranscript() {
    transcriptBtn.disabled = false;
    transcriptBtn.textContent = t("listening.hideTranscript");
    transcriptBox.style.display = "block";
    if (!transcriptBox.firstChild) {
      mount(transcriptBox, transcriptNode(set.dialogue.lines, set.dialogue.speakers, false));
    }
  }

  checkBtn.addEventListener("click", () => {
    if (st.checked) return;
    st.checked = true;
    st.score = isChoice
      ? set.table.rows.reduce((n, row, i) => n + (st.values[i] === row.answer ? 1 : 0), 0)
      : set.table.rows.reduce((n, row, i) => n + (isCorrect(row, st.values[i]) ? 1 : 0), 0);
    onChecked();
  });

  retryBtn.addEventListener("click", () => {
    stopSpeaking();
    st.values = {};
    st.checked = false;
    st.score = 0;
    onChecked();
  });

  transcriptBtn.addEventListener("click", () => {
    const open = transcriptBox.style.display !== "none";
    transcriptBox.style.display = open ? "none" : "block";
    transcriptBtn.textContent = open ? t("listening.showTranscript") : t("listening.hideTranscript");
    if (!open) {
      mount(transcriptBox, transcriptNode(set.dialogue.lines, set.dialogue.speakers, false));
    }
  });
  transcriptBtn.disabled = !st.checked;
  transcriptBtn.title = st.checked ? "" : t("listening.transcriptLocked");
  if (st.checked) {
    resultSlot.append(h("div", { class: "callout " + (st.score / 13 >= 0.6 ? "ok" : "warn") },
      `${t("common.score")}: ${st.score} / 13`));
    checkBtn.disabled = true;
    retryBtn.style.display = "inline-flex";
    transcriptBtn.disabled = false;
  }

  return h("div", { class: "card" },
    h("div", { class: "section-head", style: { marginBottom: ".6rem" } },
      h("h3", { style: { margin: 0 } }, t("listening.task2")),
      st.checked ? h("span", { class: "badge badge-ok" }, `${st.score} / 13`) : null
    ),
    h("p", { class: "muted small" }, pick(set.table.instructions)),
    player.node,
    h("div", { style: { marginTop: "1.1rem" } },
      h("div", { class: "eyebrow" }, t("listening.table")),
      list
    ),
    h("div", { class: "btn-row", style: { marginTop: "1.2rem" } }, checkBtn, retryBtn, transcriptBtn),
    resultSlot,
    transcriptBox
  );
}

/* ------------------------------------------------------------------ */
/* helpers                                                            */
/* ------------------------------------------------------------------ */

function bindInputs(list, items, st, inputs) {
  items.forEach((item, i) => {
    const input = h("input", {
      class: "note-input",
      type: "text",
      value: st.values[i] || "",
      "aria-label": `${i + 1}`,
      disabled: st.checked,
      oninput: (e) => {
        st.values[i] = e.target.value;
        e.target.style.width = `${Math.max(6, Math.min(22, e.target.value.length + 1))}ch`;
      }
    });
    if (st.checked) input.classList.add(isCorrect(item, st.values[i]) ? "correct" : "wrong");
    inputs.push(input);
    list.append(
      h("div", { class: "note-line" },
        h("span", { class: "note-num" }, String(i + 1)),
        h("span", {}, item.before),
        input,
        h("span", {}, item.after),
        st.checked && !isCorrect(item, st.values[i])
          ? h("span", { class: "note-answer" }, item.answer)
          : null
      )
    );
  });
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ς/g, "σ")
    .replace(/[.,!;·:()«»"']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(row, value) {
  const v = normalize(value);
  if (!v) return false;
  const accepted = [row.answer, ...(row.accept || [])].map(normalize);
  return accepted.includes(v);
}

function scoreItems(items, values) {
  return items.reduce((n, item, i) => n + (isCorrect(item, values[i]) ? 1 : 0), 0);
}

function transcriptNode(lines, speakers, monologue) {
  const box = h("div", { class: "transcript" });
  if (monologue) {
    const name = speakers.name || t("listening.transcript");
    box.append(h("div", { class: "turn" },
      h("span", { class: "who" }, name),
      ...lines.map((l) => h("p", { style: { margin: "0 0 .5rem" } }, l.text))
    ));
    return box;
  }
  for (const line of lines) {
    const sp = speakers[line.who] || {};
    box.append(
      h("div", { class: "turn " + (line.who === "B" ? "b" : "") },
        h("span", { class: "who" }, sp.name || line.who),
        line.text
      )
    );
  }
  return box;
}
