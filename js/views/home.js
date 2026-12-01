import { TOPICS, ALL_WORDS } from "../data/topics.js";
import { EXAM_SECTIONS } from "../data/exam.js";
import { dueWords, srsStats, getProgress } from "../store.js";
import { t, pick } from "../i18n.js";
import { h, ring, fmtDate } from "../ui.js";
import { pageHead, statCard, activityText, activityHref, emptyState } from "./common.js";

export function homeView() {
  const due = dueWords(ALL_WORDS);
  const stats = srsStats(ALL_WORDS);
  const progress = getProgress();
  const picsDone = Object.keys(progress.pictures || {}).length;
  const writingsDone = Object.keys(progress.writing || {}).length;
  const readingDone = Object.keys(progress.reading || {}).length;
  const listeningDone = Object.keys(progress.listening || {}).length;

  const modules = [
    {
      href: "#/vocab",
      icon: "📚",
      title: t("nav.vocab"),
      text: `${stats.seen} ${t("common.words")} · ${TOPICS.length} ${t("vocab.topics").toLowerCase()}`,
      pct: Math.round((stats.seen / ALL_WORDS.length) * 100)
    },
    {
      href: "#/reading",
      icon: "📖",
      title: t("nav.reading"),
      text: `4 ${t("reading.papers").toLowerCase()} · 40 ${t("common.min")}`,
      pct: Math.round((readingDone / 4) * 100)
    },
    {
      href: "#/listening",
      icon: "🎧",
      title: t("nav.listening"),
      text: `4 ${t("listening.papers").toLowerCase()} · ${t("listening.audioTwice")}`,
      pct: Math.round((listeningDone / 4) * 100)
    },
    {
      href: "#/pictures",
      icon: "🖼️",
      title: t("nav.pictures"),
      text: `${picsDone}/12 · ${t("pics.step2")}`,
      pct: Math.round((picsDone / 12) * 100)
    },
    {
      href: "#/writing",
      icon: "✍️",
      title: t("nav.writing"),
      text: `${writingsDone}/15 · ${t("writing.time")}`,
      pct: Math.round((writingsDone / 15) * 100)
    },
    {
      href: "#/speaking",
      icon: "🎙️",
      title: t("nav.speaking"),
      text: `${t("speaking.partsCount")} · 12 ${t("common.min")}`,
      pct: Math.round(
        ((Object.keys(progress.speaking || {}).length + Object.keys(progress.monologues || {}).length) / 27) * 100
      )
    }
  ];

  const recent = (progress.activity || []).slice(0, 5);

  return h("div", {},
    h("section", { class: "hero" },
      h("div", { class: "eyebrow" }, t("home.eyebrow")),
      h("h1", {}, t("home.title")),
      h("p", {}, t("home.lead")),
      h("div", { class: "hero-actions" },
        h("a", { class: "btn btn-primary btn-lg", href: due.length ? "#/vocab/review" : "#/vocab" },
          due.length ? `${t("home.reviewNow")} (${due.length})` : t("home.ctaStart")),
        h("a", { class: "btn btn-ghost", href: "#/exam" }, t("home.ctaGuide"))
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "stat-row" },
        statCard(stats.seen, t("progress.wordsSeen")),
        statCard(due.length, t("progress.dueNow")),
        statCard(picsDone, t("progress.picsDone")),
        statCard(writingsDone, t("progress.tasksDone")),
        statCard(readingDone + listeningDone, t("nav.reading") + " + " + t("nav.listening"))
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" },
        h("h2", {}, t("home.dueTitle")),
        h("a", { class: "btn btn-sm btn-ghost", href: "#/vocab/review" }, t("common.review"))
      ),
      h("div", { class: "card" },
        h("p", { class: "muted", style: { marginBottom: ".75rem" } }, t("home.dueLead")),
        due.length
          ? h("div", {},
              h("div", { class: "btn-row", style: { marginBottom: "1rem" } },
                ...due.slice(0, 8).map((w) =>
                  h("span", { class: "pill", title: w.en }, w.el)
                )
              ),
              h("div", { class: "btn-row" },
                h("a", { class: "btn btn-primary", href: "#/vocab/review" },
                  t("vocab.startReview").replace("{n}", due.length)),
                h("a", { class: "btn", href: "#/vocab" }, t("vocab.topics"))
              )
            )
          : h("div", {},
              h("div", { class: "callout ok", style: { marginBottom: "1rem" } }, t("home.allDone")),
              h("div", { class: "btn-row" },
                h("a", { class: "btn btn-primary", href: "#/vocab" }, t("vocab.topics")),
                h("a", { class: "btn", href: "#/pictures" }, t("nav.pictures"))
              )
            )
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" }, h("h2", {}, t("home.modules"))),
      h("div", { class: "grid grid-3" },
        ...modules.map((m) =>
          h("a", { class: "module-card card-hover", href: m.href },
            h("div", { class: "m-ico" }, m.icon),
            h("h3", {}, m.title),
            h("p", {}, m.text),
            h("div", { class: "m-meta" },
              ring(m.pct)
            )
          )
        )
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" },
        h("h2", {}, t("home.facts")),
        h("a", { class: "btn btn-sm btn-ghost", href: "#/exam" }, t("common.more"))
      ),
      h("div", { class: "table-wrap" },
        h("table", {},
          h("thead", {},
            h("tr", {},
              h("th", {}, t("exam.section")),
              h("th", { class: "num" }, t("exam.time")),
              h("th", { class: "num" }, t("exam.marks"))
            )
          ),
          h("tbody", {},
            ...EXAM_SECTIONS.map((s) =>
              h("tr", {},
                h("td", {},
                  h("strong", {}, t(`exam.sections.${s.id}`)),
                  h("div", { class: "muted small" }, s.tasks[0] ? pick(s.tasks[0]) : "")
                ),
                h("td", { class: "num nowrap" }, `${s.minutes}′`),
                h("td", { class: "num" }, String(s.items))
              )
            )
          )
        )
      ),
      h("p", { class: "muted small", style: { marginTop: ".6rem" } },
        `${t("exam.totalWritten")} · ${t("exam.speakingNote")}`)
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" }, h("h2", {}, t("home.recent"))),
      recent.length
        ? h("div", { class: "card" },
            h("ul", { class: "list-clean" },
              ...recent.map((a) => {
                const href = activityHref(a);
                return h("li", {},
                  h("span", { class: "badge badge-brand" }, a.type === "quiz" ? "quiz" : a.type),
                  href ? h("a", { href }, activityText(a)) : h("span", {}, activityText(a)),
                  h("span", { class: "muted small", style: { marginLeft: "auto" } }, fmtDate(a.ts, t("app.title") === "Greek B1" ? "en" : "el"))
                );
              })
            )
          )
        : emptyState("🌱", t("home.noRecent"), t("progress.noActivity"),
            h("a", { class: "btn btn-primary", href: "#/vocab", style: { marginTop: "1rem" } }, t("nav.vocab")))
    )
  );
}
