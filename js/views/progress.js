import { ALL_WORDS } from "../data/topics.js";
import { PICTURES } from "../data/pictures.js";
import { WRITING_TASKS } from "../data/writing.js";
import { ROLEPLAYS } from "../data/speaking.js";
import { READING_SETS } from "../data/reading.js";
import { LISTENING_SETS } from "../data/listening.js";
import { getProgress, srsStats, dueWords, activeDays, resetAll, exportAll, noteExport, lastExport } from "../store.js";
import { t, pick } from "../i18n.js";
import { h, fmtDate, modal, toast, ring, download } from "../ui.js";
import { pageHead, statCard, progressBar, activityText, activityHref, emptyState } from "./common.js";

export function progressView() {
  const p = getProgress();
  const stats = srsStats(ALL_WORDS);
  const due = dueWords(ALL_WORDS).length;
  const days = activeDays(7);
  const activeCount = days.filter((d) => d.active).length;
  const pics = Object.keys(p.pictures || {}).length;
  const works = Object.keys(p.writing || {}).length;
  const roles = Object.keys(p.speaking || {}).length + Object.keys(p.monologues || {}).length;
  const readings = Object.keys(p.reading || {}).length;
  const listenings = Object.keys(p.listening || {}).length;

  const maxActivity = Math.max(1, ...days.map((d) => {
    const key = d.date.toDateString();
    return (p.activity || []).filter((a) => new Date(a.ts).toDateString() === key).length;
  }));

  return h("div", {},
    pageHead({
      eyebrow: t("nav.progress"),
      title: t("progress.title"),
      lead: t("progress.lead")
    }),

    h("div", { class: "stat-row", style: { marginBottom: "2rem" } },
      statCard(stats.seen, t("progress.wordsSeen")),
      statCard(stats.mastered, t("progress.mastered")),
      statCard(due, t("progress.dueNow")),
      statCard(activeCount, t("progress.streak"))
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" }, h("h2", {}, t("progress.last7"))),
      h("div", { class: "card" },
        h("div", { style: { display: "flex", gap: ".5rem", alignItems: "flex-end" } },
          ...days.map((d) => {
            const key = d.date.toDateString();
            const n = (p.activity || []).filter((a) => new Date(a.ts).toDateString() === key).length;
            const hgt = 8 + Math.round((n / maxActivity) * 52);
            return h("div", { style: { flex: 1, textAlign: "center" } },
              h("div", {
                title: `${n}`,
                style: {
                  height: `${hgt}px`,
                  borderRadius: "6px",
                  background: d.active ? "var(--brand)" : "var(--bg-soft)",
                  opacity: d.active ? 1 : .7,
                  marginBottom: ".3rem"
                }
              }),
              h("small", { class: "muted" }, d.date.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2))
            );
          })
        )
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" }, h("h2", {}, t("home.modules"))),
      h("div", { class: "grid grid-2" },
        moduleRow(t("nav.vocab"), stats.seen, ALL_WORDS.length, `${stats.mastered} ${t("progress.mastered").toLowerCase()}`),
        moduleRow(t("nav.pictures"), pics, PICTURES.length, `${t("pics.done")}`),
        moduleRow(t("nav.writing"), works, WRITING_TASKS.length, `${t("writing.completed")}`),
        moduleRow(t("nav.speaking"), roles, ROLEPLAYS.length + 14, `${t("progress.rolesDone")}`),
        moduleRow(t("nav.reading"), readings, READING_SETS.length, `${t("reading.papers")}`),
        moduleRow(t("nav.listening"), listenings, LISTENING_SETS.length, `${t("listening.papers")}`)
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "section-head" }, h("h2", {}, t("progress.activity"))),
      (p.activity || []).length
        ? h("div", { class: "card" },
            h("ul", { class: "list-clean" },
              ...(p.activity || []).slice(0, 40).map((a) => {
                const href = activityHref(a);
                return h("li", {},
                  h("span", { class: "badge badge-brand" }, a.type),
                  href ? h("a", { href }, activityText(a)) : h("span", {}, activityText(a)),
                  a.score != null ? h("span", { class: "badge" }, `${a.score}%`) : null,
                  h("span", { class: "muted small", style: { marginLeft: "auto" } }, fmtDate(a.ts))
                );
              })
            )
          )
        : emptyState("📈", t("progress.noActivity"), null,
            h("a", { class: "btn btn-primary", href: "#/vocab", style: { marginTop: "1rem" } }, t("nav.vocab")))
    ),

    h("section", { class: "section" },
      h("div", { class: "card" },
        h("h3", {}, t("settings.data")),
        h("p", { class: "muted small", style: { marginBottom: ".6rem" } }, t("pwa.storageNote")),
        lastExport()
          ? h("p", { class: "small muted" }, `${t("progress.lastBackup")}: ${fmtDate(lastExport())}`)
          : h("p", { class: "callout warn small", style: { marginBottom: ".8rem" } }, t("progress.neverBackedUp")),
        h("div", { class: "btn-row" },
          h("button", {
            class: "btn btn-primary",
            onclick: () => {
              download(`b1-progress-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(exportAll(), null, 2));
              noteExport();
              toast(t("toast.saved"));
            }
          }, t("progress.backupNow")),
          h("a", { class: "btn", href: "#/settings" }, t("settings.import"))
        )
      )
    ),

    h("section", { class: "section" },
      h("div", { class: "card" },
        h("h3", {}, t("progress.reset")),
        h("p", { class: "muted small" }, t("progress.resetHint")),
        h("button", {
          class: "btn btn-danger",
          onclick: () => {
            modal({
              title: t("progress.reset"),
              body: h("p", {}, t("progress.confirmReset")),
              actions: [
                { label: t("common.no") },
                {
                  label: t("common.yes"),
                  primary: true,
                  onClick: () => {
                    resetAll();
                    toast(t("toast.reset"));
                    location.hash = "#/";
                    location.reload();
                  }
                }
              ]
            });
          }
        }, t("progress.reset"))
      )
    )
  );
}

function moduleRow(label, done, total, note) {
  const pct = Math.round((done / Math.max(1, total)) * 100);
  return h("div", { class: "card card-tight" },
    h("div", { style: { display: "flex", alignItems: "center", gap: "1rem" } },
      ring(pct),
      h("div", { style: { flex: 1 } },
        h("strong", {}, label),
        h("div", { class: "muted small" }, `${done} / ${total} · ${note}`),
        h("div", { style: { marginTop: ".5rem" } }, progressBar(pct))
      )
    )
  );
}
