// Small presentational helpers shared by the views.

import { h } from "../ui.js";
import { t, pick, getLang } from "../i18n.js";
import { TOPIC_BY_ID } from "../data/topics.js";
import { PICTURE_BY_ID } from "../data/pictures.js";
import { WRITING_TASKS } from "../data/writing.js";
import { ROLEPLAYS, MONOLOGUES } from "../data/speaking.js";
import { READING_SETS } from "../data/reading.js";
import { LISTENING_SETS } from "../data/listening.js";

export function pageHead({ eyebrow, title, lead, actions = [] }) {
  return h("header", { class: "section" },
    eyebrow ? h("div", { class: "eyebrow" }, eyebrow) : null,
    h("h1", {}, title),
    lead ? h("p", { class: "lead" }, lead) : null,
    actions.length ? h("div", { class: "btn-row", style: { marginTop: "1rem" } }, ...actions) : null
  );
}

export function topicName(id) {
  const topic = TOPIC_BY_ID[id];
  return topic ? pick(topic) : id;
}

export function topicIcon(id) {
  return TOPIC_BY_ID[id]?.icon || "•";
}

export function activityText(entry) {
  switch (entry.type) {
    case "study": return `${t("vocab.title")}: ${topicName(entry.label)}`;
    case "quiz": return `${t("vocab.quiz")}: ${topicName(entry.label)}`;
    case "picture": return `${t("nav.pictures")}: ${pick(PICTURE_BY_ID[entry.label]?.title) || entry.label}`;
    case "writing": return `${t("nav.writing")}: ${pick(WRITING_TASKS.find((x) => x.id === entry.label)?.title) || entry.label}`;
    case "reading": return `${t("reading.title")}: ${pick(READING_SETS.find((x) => x.id === entry.label)?.title) || entry.label}`;
    case "listening": return `${t("listening.title")}: ${pick(LISTENING_SETS.find((x) => x.id === entry.label)?.title) || entry.label}`;
    case "roleplay": return `${t("speaking.rolePlay")}: ${pick(ROLEPLAYS.find((x) => x.id === entry.label)?.title) || entry.label}`;
    case "monologue": return `${t("speaking.part2")}: ${pick(MONOLOGUES.find((x) => x.id === entry.label)?.prompt) || entry.label}`;
    default: return entry.label;
  }
}

export function activityHref(entry) {
  switch (entry.type) {
    case "study": return `#/vocab/${entry.label}`;
    case "quiz": return `#/vocab/${entry.label}`;
    case "picture": return `#/pictures/${entry.label}`;
    case "writing": return `#/writing/${entry.label}`;
    case "reading": return `#/reading/${entry.label}`;
    case "listening": return `#/listening/${entry.label}`;
    case "roleplay": return `#/speaking/part3/${entry.label}`;
    case "monologue": return `#/speaking/part2/${entry.label}`;
    default: return null;
  }
}

export function scoreBadge(score, max = 25) {
  if (score == null || !score) return h("span", { class: "badge" }, "—");
  const pct = Math.round((score / max) * 100);
  const cls = pct >= 80 ? "badge-ok" : pct >= 60 ? "badge-warn" : "badge-bad";
  return h("span", { class: `badge ${cls}` }, `${score}/${max}`);
}

export function emptyState(icon, title, text, action) {
  return h("div", { class: "empty" },
    h("div", { class: "e-ico" }, icon),
    h("h3", {}, title),
    text ? h("p", { class: "muted" }, text) : null,
    action || null
  );
}

export function langNote(pair) {
  const lang = getLang();
  const other = lang === "el" ? "en" : "el";
  if (!pair || typeof pair === "string") return null;
  const text = pair[other];
  if (!text) return null;
  return h("p", { class: "muted small", style: { marginTop: ".4rem" } }, text);
}

export function tabs(items, active, onPick) {
  return h("div", { class: "tabs", role: "tablist" },
    ...items.map((item) =>
      h("button", {
        class: "tab" + (item.id === active ? " active" : ""),
        role: "tab",
        "aria-selected": item.id === active ? "true" : "false",
        onclick: () => onPick(item.id)
      }, item.label)
    )
  );
}

export function statCard(value, label) {
  return h("div", { class: "stat" }, h("b", {}, String(value)), h("small", {}, label));
}

export function progressBar(pct, tone = "") {
  return h("div", { class: `bar ${tone}` }, h("span", { style: { width: `${Math.min(100, Math.max(0, pct))}%` } }));
}
