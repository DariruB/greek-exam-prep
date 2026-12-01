import { EXAM_SECTIONS, EXAM_SOURCES, EXAM_FACTS } from "../data/exam.js";
import { t, pick, getLang } from "../i18n.js";
import { h } from "../ui.js";
import { pageHead } from "./common.js";

export function examView() {
  return h("div", {},
    pageHead({
      eyebrow: t("home.eyebrow"),
      title: t("exam.title"),
      lead: t("exam.lead")
    }),

    h("div", { class: "stat-row", style: { marginBottom: "2rem" } },
      h("div", { class: "stat" },
        h("b", {}, "4"),
        h("small", {}, t("exam.sectionPlural"))
      ),
      h("div", { class: "stat" },
        h("b", {}, "25"),
        h("small", {}, `${t("exam.marks")} × 4 = 100`)
      ),
      h("div", { class: "stat" },
        h("b", {}, "2h"),
        h("small", {}, t("exam.totalWritten"))
      ),
      h("div", { class: "stat" },
        h("b", {}, "60%"),
        h("small", {}, t("exam.pass"))
      )
    ),

    h("div", { class: "callout info", style: { marginBottom: "2rem" } },
      h("strong", {}, `${t("exam.passTitle")}: `),
      t("exam.passText")
    ),

    ...EXAM_SECTIONS.map((section) =>
      h("section", { class: "section" },
        h("div", { class: "section-head" },
          h("h2", {}, t(`exam.sections.${section.id}`)),
          h("div", { class: "btn-row" },
            h("span", { class: "badge badge-brand" }, `${section.minutes}′`),
            h("span", { class: "badge" }, `${section.items} ${t("exam.marks").toLowerCase()}`)
          )
        ),
        h("div", { class: "card" },
          h("div", { class: "eyebrow", style: { marginBottom: ".4rem" } }, t("exam.format")),
          h("ul", { class: "list-clean" },
            ...section.tasks.map((task) =>
              h("li", {}, h("span", { style: { flex: 1 } }, pick(task)))
            )
          ),
          h("p", { class: "muted small", style: { marginTop: ".9rem", marginBottom: 0 } },
            pick(section.textTypes))
        ),
        section.id === "speaking"
          ? h("p", { class: "muted small", style: { marginTop: ".5rem" } }, t("exam.speakingNote"))
          : null,
        section.id === "writing"
          ? h("div", { class: "btn-row", style: { marginTop: ".7rem" } },
              h("a", { class: "btn btn-sm", href: "#/writing" }, `${t("nav.writing")} →`))
          : null,
        section.id === "reading"
          ? h("div", { class: "btn-row", style: { marginTop: ".7rem" } },
              h("a", { class: "btn btn-sm", href: "#/reading" }, `${t("nav.reading")} →`))
          : null,
        section.id === "listening"
          ? h("div", { class: "btn-row", style: { marginTop: ".7rem" } },
              h("a", { class: "btn btn-sm", href: "#/listening" }, `${t("nav.listening")} →`))
          : null,
        section.id === "speaking"
          ? h("div", { class: "btn-row", style: { marginTop: ".7rem" } },
              h("a", { class: "btn btn-sm", href: "#/speaking" }, `${t("nav.speaking")} →`),
              h("a", { class: "btn btn-sm", href: "#/pictures" }, `${t("nav.pictures")} →`))
          : null
      )
    ),

    h("section", { class: "section" },
      h("h2", {}, t("exam.tips")),
      h("div", { class: "grid grid-2" },
        ...[1, 2, 3, 4].map((n) =>
          h("div", { class: "card card-tight" },
            h("span", { class: "badge badge-accent" }, String(n)),
            h("p", { style: { margin: ".5rem 0 0" } }, t(`exam.tip${n}`))
          )
        )
      )
    ),

    h("section", { class: "section" },
      h("h2", {}, t("exam.sources")),
      h("p", { class: "muted" }, t("exam.sourcesText")),
      h("ul", { class: "list-clean" },
        ...EXAM_SOURCES.map((src) =>
          h("li", {},
            h("a", { href: src.url, target: "_blank", rel: "noopener noreferrer" }, pick(src.label)),
            h("span", { class: "muted small", style: { marginLeft: "auto" } }, "↗")
          )
        )
      )
    )
  );
}
