import { PICTURES, PICTURE_BY_ID, PICTURE_FRAMES, PICTURE_STRUCTURE } from "../data/pictures.js";
import { SCENES } from "../data/scenes.js";
import { TOPIC_BY_ID } from "../data/topics.js";
import { markPicture, getProgress } from "../store.js";
import { t, pick, getLang } from "../i18n.js";
import {
  h, mount, speak, toast, Timer, fmtTime, recordAudio, recorderSupported, ring
} from "../ui.js";
import { pageHead, emptyState, topicName } from "./common.js";

export function picturesView({ id, navigate }) {
  const root = h("div");
  if (id && PICTURE_BY_ID[id]) renderDetail(root, PICTURE_BY_ID[id], navigate);
  else renderIndex(root);
  return root;
}

/* ------------------------------------------------------------------ */

function renderIndex(root) {
  const progress = getProgress();
  root.append(
    pageHead({
      eyebrow: t("speaking.part2"),
      title: t("pics.title"),
      lead: t("pics.lead"),
      actions: [h("a", { class: "btn", href: "#/speaking/part2" }, t("speaking.part2"))]
    }),

    h("div", { class: "callout info", style: { marginBottom: "1.6rem" } },
      h("strong", {}, `${t("pics.howTo")}: `),
      `${t("pics.step1")} ${t("pics.step2")} ${t("pics.step3")}`),

    h("div", { class: "grid grid-3" },
      ...PICTURES.map((pic) => {
        const done = progress.pictures?.[pic.id];
        return h("a", { class: "card card-hover", href: `#/pictures/${pic.id}`, style: { padding: ".7rem", color: "inherit" } },
          h("div", { style: { borderRadius: "10px", overflow: "hidden", border: "1px solid var(--line)", lineHeight: 0 } },
            h("div", {
              html: (SCENES.find((s) => s.id === pic.sceneId)?.svg || "")
                .replace("<svg ", '<svg style="width:100%;height:auto;display:block" ')
            })
          ),
          h("div", { style: { padding: ".6rem .4rem .2rem", display: "flex", alignItems: "center", gap: ".5rem" } },
            h("strong", { style: { fontSize: ".95rem" } }, pick(pic.title)),
            done ? h("span", { class: "badge badge-ok", style: { marginLeft: "auto" } }, "✓") : null
          ),
          h("div", { class: "muted small", style: { padding: "0 .4rem .2rem" } },
            pic.topics.map(topicName).join(" · "))
        );
      })
    )
  );
}

/* ------------------------------------------------------------------ */

function renderDetail(root, pic, navigate) {
  const scene = SCENES.find((s) => s.id === pic.sceneId);
  const seenHotspots = new Set();
  let prepTimer, speakTimer;
  let recorder = null;
  let audioUrl = null;

  const timerLabel = h("div", { class: "muted small" }, t("pics.prep"));
  const timerDisplay = h("div", { class: "timer-display" }, "1:00");

  const timerReset = h("button", { class: "btn btn-ghost" }, t("common.reset"));

  const recordBtn = h("button", { class: "btn" }, `● ${t("pics.record")}`);
  const audioSlot = h("div", { style: { marginTop: ".7rem" } });

  const hotspotList = h("div", { class: "btn-row" });
  const tooltip = h("div", { class: "pic-tooltip", style: { display: "none" } });

  const totalKnown = pic.hotspots.length + pic.vocab.length;
  const knownLabel = h("span", { class: "badge badge-brand" }, `0 / ${totalKnown}`);
  const checklistBoxes = [];
  const modelBox = h("div", { style: { display: "none" } });

  /* --- picture stage --- */
  const stage = h("div", { class: "pic-stage" });
  const svgWrap = h("div", { html: scene?.svg || "" });
  stage.append(svgWrap, tooltip);

  for (const spot of pic.hotspots) {
    const dot = h("button", {
      class: "hotspot",
      style: { left: `${spot.x}%`, top: `${spot.y}%` },
      title: spot.el,
      "aria-label": spot.el,
      onclick: (e) => {
        e.stopPropagation();
        speak(spot.el);
        if (!seenHotspots.has(spot.el)) {
          seenHotspots.add(spot.el);
          dot.classList.add("seen");
          updateKnown();
        }
        tooltip.innerHTML = `<b>${spot.el}</b><small>${spot.en}</small>`;
        tooltip.style.display = "block";
        const rect = stage.getBoundingClientRect();
        const x = (spot.x / 100) * rect.width;
        const y = (spot.y / 100) * rect.height;
        tooltip.style.left = `${Math.max(8, Math.min(rect.width - 200, x - 90))}px`;
        tooltip.style.top = `${Math.max(8, y - 76)}px`;
        setTimeout(() => { tooltip.style.display = "none"; }, 2600);
      }
    }, "+");
    stage.append(dot);
  }
  stage.addEventListener("click", () => { tooltip.style.display = "none"; });

  function updateKnown() {
    const n = seenHotspots.size;
    knownLabel.textContent = `${n} / ${pic.hotspots.length}`;
    if (n === 0) knownLabel.className = "badge badge-brand";
    else if (n < pic.hotspots.length) knownLabel.className = "badge badge-warn";
    else knownLabel.className = "badge badge-ok";
  }

  /* --- hotspots chips --- */
  function chip(spot) {
    return h("button", {
      class: "pill",
      onclick: () => {
        speak(spot.el);
        seenHotspots.add(spot.el);
        updateKnown();
      }
    }, `${spot.el} · ${spot.en}`);
  }
  mount(hotspotList, ...pic.hotspots.map(chip));

  const vocabList = h("div", { class: "btn-row", style: { marginTop: ".6rem" } },
    ...pic.vocab.map(([el, en]) =>
      h("button", { class: "pill", onclick: () => speak(el) }, `${el} · ${en}`)
    )
  );

  /* --- timers --- */
  function setupTimer(seconds, label) {
    timerLabel.textContent = label;
    timerDisplay.textContent = fmtTime(seconds);
    timerDisplay.classList.remove("low");
    return new Timer(seconds, {
      onTick: (left) => {
        timerDisplay.textContent = fmtTime(left);
        timerDisplay.classList.toggle("low", left <= 10);
      },
      onEnd: () => {
        toast(`${label}: ${t("common.done")}`);
      }
    });
  }

  let activeTimer = setupTimer(60, t("pics.prep"));

  timerReset.addEventListener("click", () => {
    activeTimer.reset(activeTimer.total);
  });

  const btnPrep = h("button", { class: "btn" }, t("pics.startPrep"));
  const btnSpeak = h("button", { class: "btn btn-primary" }, t("pics.startSpeak"));

  btnPrep.addEventListener("click", () => {
    activeTimer.pause();
    activeTimer = setupTimer(60, t("pics.prep"));
    activeTimer.start();
  });
  btnSpeak.addEventListener("click", () => {
    activeTimer.pause();
    activeTimer = setupTimer(120, t("pics.describe"));
    activeTimer.start();
  });

  /* --- recorder --- */
  recordBtn.addEventListener("click", async () => {
    if (!recorderSupported()) {
      toast(t("pics.noMic"));
      return;
    }
    if (recorder && !recorder.done) {
      const out = await recorder.stop();
      recorder.done = true;
      recorder = null;
      recordBtn.textContent = `● ${t("pics.record")}`;
      mount(audioSlot,
        h("div", { class: "small muted" }, t("pics.playback")),
        h("audio", { controls: true, src: out.url }),
        h("a", { class: "btn btn-sm", href: out.url, download: `${pic.id}.webm`, style: { marginTop: ".5rem" } }, "↓")
      );
      return;
    }
    try {
      recorder = await recordAudio();
      recordBtn.textContent = `■ ${t("pics.stop")}`;
      toast(t("pics.recording"));
    } catch (err) {
      toast(String(err.message || err));
    }
  });

  /* --- checklist --- */
  const checklist = h("ul", { class: "checklist" },
    ...[1, 2, 3, 4, 5, 6].map((n) => {
      const box = h("input", { type: "checkbox" });
      checklistBoxes.push(box);
      return h("li", {}, h("label", { style: { display: "flex", gap: ".6rem", alignItems: "flex-start" } },
        box, h("span", {}, t(`pics.check${n}`))));
    })
  );

  /* --- model --- */
  const modelBtn = h("button", { class: "btn" }, t("writing.revealModel"));
  modelBtn.addEventListener("click", () => {
    const open = modelBox.style.display !== "none";
    modelBox.style.display = open ? "none" : "block";
    modelBtn.textContent = open ? t("writing.revealModel") : t("common.hide");
  });
  mount(modelBox,
    h("div", { class: "model-box" },
      h("div", { class: "eyebrow" }, t("pics.model")),
      h("div", { class: "m-el" },
        ...pic.model.el.split(/\n+/).map((p) => h("p", {}, p))
      ),
      h("div", { class: "m-en" }, pic.model.en),
      h("div", { class: "btn-row", style: { marginTop: ".8rem" } },
        h("button", { class: "icon-btn", onclick: () => speak(pic.model.el), title: t("common.listen") }, "🔊"),
        h("button", {
          class: "btn btn-sm",
          onclick: () => {
            navigator.clipboard?.writeText(pic.model.el);
            toast(t("toast.copied"));
          }
        }, t("common.copy"))
      )
    )
  );

  /* --- page --- */
  root.append(
    h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
      h("a", { class: "btn btn-sm btn-ghost", href: "#/pictures" }, `← ${t("nav.pictures")}`),
      h("span", { class: "badge badge-brand" }, pick(pic.title)),
      h("span", { class: "muted small", style: { marginLeft: "auto" } },
        pic.topics.map(topicName).join(" · "))
    ),

    h("div", { class: "editor-shell" },
      h("div", {},
        h("div", { class: "section-head" },
          h("h2", { style: { margin: 0 } }, pick(pic.title)),
          knownLabel
        ),
        stage,
        h("p", { class: "muted small", style: { marginTop: ".5rem" } }, t("pics.hotspotHint")),

        h("div", { class: "grid grid-2", style: { marginTop: "1.2rem" } },
          h("div", { class: "card" },
            h("h3", {}, t("pics.questions")),
            h("ol", { class: "list-clean" },
              ...pic.questions.map((q) =>
                h("li", {}, h("span", { style: { flex: 1 } }, q),
                  h("button", { class: "icon-btn", onclick: () => speak(q), title: t("common.listen") }, "🔊"))
              )
            )
          ),
          h("div", { class: "card" },
            h("h3", {}, t("pics.structure")),
            h("ol", { class: "list-clean" },
              ...PICTURE_STRUCTURE.map((s) =>
                h("li", {}, h("span", { style: { flex: 1 } }, pick(s)))
              )
            )
          )
        ),

        h("div", { class: "card", style: { marginTop: "1.2rem" } },
          h("h3", {}, t("pics.useful")),
          hotspotList,
          vocabList
        ),

        h("div", { class: "card", style: { marginTop: "1.2rem" } },
          h("h3", {}, t("pics.frames")),
          h("ul", { class: "phrase-list" },
            ...PICTURE_FRAMES.map(([el, en]) =>
              h("li", { onclick: () => speak(el), title: t("common.listen") },
                el, h("small", {}, en))
            )
          )
        ),
        h("div", { style: { marginTop: "1.2rem" } }, modelBtn, modelBox)
      ),

      h("div", {},
        h("div", { class: "card" },
          h("div", { class: "timer-card", style: { border: 0, padding: 0, background: "transparent" } },
            h("div", {},
              timerLabel,
              timerDisplay
            ),
            h("div", { class: "btn-row", style: { marginLeft: "auto" } }, timerReset)
          ),
          h("div", { class: "btn-row", style: { marginTop: ".9rem" } },
            btnPrep,
            btnSpeak
          ),
          h("div", { class: "rec-row", style: { marginTop: "1rem" } }, recordBtn),
          audioSlot
        ),

        h("div", { class: "card", style: { marginTop: "1rem" } },
          h("h3", {}, t("pics.checklist")),
          checklist,
          h("button", {
            class: "btn btn-primary", style: { width: "100%", marginTop: "1rem" },
            onclick: () => {
              markPicture(pic.id);
              toast(t("toast.markedDone"));
            }
          }, t("pics.done"))
        ),

        h("div", { class: "card", style: { marginTop: "1rem" } },
          h("h3", {}, t("pics.frames")),
          h("div", { class: "muted small" }, t("pics.tip"))
        ),

        h("div", { class: "card", style: { marginTop: "1rem" } },
          h("h4", { style: { marginTop: 0 } }, t("pics.other")),
          h("div", { class: "btn-row" },
            ...PICTURES.filter((p) => p.id !== pic.id).slice(0, 3).map((p) =>
              h("a", { class: "btn btn-sm", href: `#/pictures/${p.id}` }, pick(p.title))
            )
          )
        )
      )
    )
  );

  updateKnown();
}
