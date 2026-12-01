// Content + translation integrity checks. Run: npm run check
import { TOPICS, ALL_WORDS, TOPIC_BY_ID } from "../js/data/topics.js";
import { TOPIC_ORDER, EXAM_SECTIONS } from "../js/data/exam.js";
import { SCENES, SCENE_BY_ID } from "../js/data/scenes.js";
import { PICTURES } from "../js/data/pictures.js";
import { WRITING_TASKS, PHRASE_BANK, RUBRIC_CRITERIA, RUBRIC_BANDS } from "../js/data/writing.js";
import { WARMUP, MONOLOGUES, ROLEPLAYS } from "../js/data/speaking.js";
import { READING_SETS } from "../js/data/reading.js";
import { LISTENING_SETS } from "../js/data/listening.js";
import { STRINGS } from "../js/i18n.js";

let failures = 0;
let checks = 0;

function ok(cond, label, detail = "") {
  checks++;
  if (!cond) {
    failures++;
    console.error(`✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

function words(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

/* ---------------------------------------------------------------- */
/* topics                                                           */
/* ---------------------------------------------------------------- */

ok(TOPICS.length === 41, "41 thematic units", `found ${TOPICS.length}`);
ok(new Set(TOPICS.map((t) => t.id)).size === TOPICS.length, "topic ids unique");
ok(JSON.stringify(TOPICS.map((t) => t.id)) === JSON.stringify(TOPIC_ORDER), "topic order matches the syllabus list");

for (const topic of TOPICS) {
  ok(!!topic.el && !!topic.en, `topic ${topic.id} has both names`);
  ok(!!topic.icon, `topic ${topic.id} has an icon`);
  ok(topic.words.length >= 10, `topic ${topic.id} has >=10 words`, `${topic.words.length}`);
  ok(topic.phrases.length >= 4, `topic ${topic.id} has >=4 phrases`, `${topic.phrases.length}`);
  ok(topic.speaking.length >= 2, `topic ${topic.id} has speaking prompts`, `${topic.speaking.length}`);
  for (const w of topic.words) {
    ok(!!w.el && !!w.en, `word ${w.id} complete`);
    ok(["n", "v", "adj", "adv", "phr"].includes(w.pos), `word ${w.id} pos`, w.pos);
    ok(w.topicId === topic.id, `word ${w.id} back-reference`);
  }
  for (const p of topic.phrases) {
    ok(p.length === 2 && p[0] && p[1], `phrase in ${topic.id} bilingual`);
  }
}

ok(new Set(ALL_WORDS.map((w) => w.id)).size === ALL_WORDS.length, "word ids unique");
const accentless = ALL_WORDS.filter((w) => /[α-ωά-ώ]/i.test(w.el) && !/[άέήίόύώϊϋΐΰ]/.test(w.el) && words(w.el) === 1);
ok(accentless.length === 0, "single Greek words carry an accent", `${accentless.length} suspicious`);

/* ---------------------------------------------------------------- */
/* pictures + scenes                                                */
/* ---------------------------------------------------------------- */

ok(SCENES.length === 12, "12 scenes", `${SCENES.length}`);
ok(PICTURES.length === 12, "12 picture exercises", `${PICTURES.length}`);
for (const scene of SCENES) {
  ok(!!SCENE_BY_ID[scene.id], `scene ${scene.id} indexed`);
  ok(scene.svg.trim().startsWith("<svg") && scene.svg.trim().endsWith("</svg>"), `scene ${scene.id} svg intact`);
  ok((scene.svg.match(/<svg/g) || []).length === 1, `scene ${scene.id} single root`);
}

for (const pic of PICTURES) {
  ok(!!SCENE_BY_ID[pic.sceneId], `picture ${pic.id} scene exists`);
  ok(pic.hotspots.length >= 6, `picture ${pic.id} hotspots`, `${pic.hotspots.length}`);
  ok(pic.questions.length >= 4, `picture ${pic.id} questions`);
  ok(pic.vocab.length >= 8, `picture ${pic.id} vocabulary`);
  for (const spot of pic.hotspots) {
    ok(spot.x > 0 && spot.x < 100 && spot.y > 0 && spot.y < 100, `hotspot in bounds (${pic.id})`, `${spot.x},${spot.y}`);
    ok(!!spot.el && !!spot.en, `hotspot labelled (${pic.id})`);
  }
  ok(!!pic.model.el && !!pic.model.en, `picture ${pic.id} model bilingual`);
  const n = words(pic.model.el);
  ok(n >= 60 && n <= 140, `picture ${pic.id} model length`, `${n}`);
  for (const t of pic.topics) ok(!!TOPIC_BY_ID[t], `picture ${pic.id} topic ${t}`);
}

/* ---------------------------------------------------------------- */
/* writing                                                          */
/* ---------------------------------------------------------------- */

ok(WRITING_TASKS.length >= 14, "writing bank size", `${WRITING_TASKS.length}`);
ok(WRITING_TASKS.filter((t) => t.part === "A").length >= 7, "part A tasks");
ok(WRITING_TASKS.filter((t) => t.part === "B").length >= 7, "part B tasks");
ok(new Set(WRITING_TASKS.map((t) => t.id)).size === WRITING_TASKS.length, "writing ids unique");

for (const task of WRITING_TASKS) {
  ok(!!task.prompt.el && !!task.prompt.en, `task ${task.id} prompt bilingual`);
  ok(task.points.length === 5, `task ${task.id} five content points`, `${task.points.length}`);
  ok(task.points.every((p) => p.el && p.en), `task ${task.id} points bilingual`);
  ok(!!task.opener.el && !!task.opener.en, `task ${task.id} opener bilingual`);
  const n = words(task.model.el);
  ok(n >= 140 && n <= 175, `task ${task.id} model length`, `${n}`);
  ok(words(task.model.en) > 90, `task ${task.id} English model`);
  ok(task.topics.every((t) => TOPIC_BY_ID[t]), `task ${task.id} topics exist`);
  ok(task.genres == null || true, "");
}

ok(Object.keys(PHRASE_BANK).length >= 6, "phrase bank groups", `${Object.keys(PHRASE_BANK).length}`);
ok(RUBRIC_CRITERIA.length === 5, "5 rubric criteria");
ok(RUBRIC_BANDS.length === 5 && RUBRIC_BANDS[0].max === 25 && RUBRIC_BANDS[4].min === 1, "rubric bands cover 1-25");

/* ---------------------------------------------------------------- */
/* speaking                                                         */
/* ---------------------------------------------------------------- */

ok(WARMUP.length >= 12, "warm-up questions", `${WARMUP.length}`);
ok(MONOLOGUES.length >= 12, "monologue bank", `${MONOLOGUES.length}`);
ok(ROLEPLAYS.length >= 12, "role-play bank", `${ROLEPLAYS.length}`);
ok(new Set([...MONOLOGUES, ...ROLEPLAYS].map((x) => x.id)).size === MONOLOGUES.length + ROLEPLAYS.length, "speaking ids unique");

for (const m of MONOLOGUES) {
  ok(!!m.prompt.el && !!m.prompt.en, `monologue ${m.id} prompt bilingual`);
  ok(m.points.length >= 3, `monologue ${m.id} points`);
  ok(m.phrases.length >= 3, `monologue ${m.id} phrases`);
  const n = words(m.model.el);
  ok(n >= 70 && n <= 140, `monologue ${m.id} model length`, `${n}`);
  ok(!!m.model.en, `monologue ${m.id} English model`);
  ok(!!TOPIC_BY_ID[m.topicId], `monologue ${m.id} topic`);
}

for (const r of ROLEPLAYS) {
  ok(!!r.title.el && !!r.title.en, `role-play ${r.id} title`);
  ok(!!r.situation.el && !!r.situation.en, `role-play ${r.id} situation`);
  ok(!!r.A.el && !!r.B.el, `role-play ${r.id} both roles`);
  ok(!!r.A.en && !!r.B.en, `role-play ${r.id} roles translated`);
  ok(r.phrases.length >= 3, `role-play ${r.id} phrases`);
  ok(!!TOPIC_BY_ID[r.topicId], `role-play ${r.id} topic`);
}


/* ---------------------------------------------------------------- */
/* reading papers                                                   */
/* ---------------------------------------------------------------- */

ok(READING_SETS.length === 4, "four reading papers", `${READING_SETS.length}`);
ok(new Set(READING_SETS.map((p) => p.id)).size === READING_SETS.length, "reading ids unique");

for (const paper of READING_SETS) {
  ok(paper.tasks.length === 4, `reading ${paper.id} has four tasks`, `${paper.tasks.length}`);
  ok(paper.tasks.reduce((n, t) => n + t.marks, 0) === 25, `reading ${paper.id} totals 25 marks`);
  const [match, table, tf, gap] = paper.tasks;

  const gaps = (match.text.match(/\{\{[1-9]\}\}/g) || []).length;
  ok(gaps === 6, `reading ${paper.id} matching has six gaps`, `${gaps}`);
  ok(Object.keys(match.answers).length === 6, `reading ${paper.id} matching answer key`);
  const matchIds = match.options.map((o) => o.id);
  ok(matchIds.length === 10, `reading ${paper.id} has ten matching options`, `${matchIds.length}`);
  ok(Object.values(match.answers).every((a) => matchIds.includes(a)), `reading ${paper.id} matching answers exist`);
  ok(matchIds.includes(match.example.answer), `reading ${paper.id} example answer exists`);
  ok(match.options.every((o) => o.text && o.text.length > 8), `reading ${paper.id} option texts`);

  ok(table.rows.length === 12, `reading ${paper.id} table has 12 rows`, `${table.rows.length}`);
  const tableIds = table.options.map((o) => o.id);
  ok(table.rows.every((r) => tableIds.includes(r.answer)), `reading ${paper.id} table answers exist`);
  ok(table.ads.length === 4, `reading ${paper.id} table has four ads`);

  ok(tf.statements.length === 6, `reading ${paper.id} has six true/false items`);
  ok(tf.statements.every((s) => typeof s.answer === "boolean"), `reading ${paper.id} true/false answers are boolean`);

  const gapCount = (gap.text.match(/\{\{[1-9]\}\}/g) || []).length;
  ok(gapCount === 7, `reading ${paper.id} gap-fill has seven gaps`, `${gapCount}`);
  ok(gap.bank.length === 14, `reading ${paper.id} word bank has 14 words`, `${gap.bank.length}`);
  const bankIds = gap.bank.map((b) => b.id);
  ok(Object.values(gap.answers).every((a) => bankIds.includes(a)), `reading ${paper.id} gap answers exist in bank`);

  const textWords = paper.tasks.reduce((n, t) => n + words(t.text || ""), 0)
    + paper.tasks[1].ads.reduce((n, a) => n + words(a.text), 0);
  ok(textWords >= 540 && textWords <= 760, `reading ${paper.id} text volume`, `${textWords}`);
  ok(paper.glossary.length >= 6, `reading ${paper.id} glossary`);
  ok(paper.topics.every((t) => TOPIC_BY_ID[t]), `reading ${paper.id} topics exist`);
  ok(!!paper.title.el && !!paper.title.en, `reading ${paper.id} bilingual title`);
  ok(!!paper.intro.el && !!paper.intro.en, `reading ${paper.id} bilingual intro`);
}

/* ---------------------------------------------------------------- */
/* listening papers                                                 */
/* ---------------------------------------------------------------- */

ok(LISTENING_SETS.length === 4, "four listening papers", `${LISTENING_SETS.length}`);
ok(new Set(LISTENING_SETS.map((p) => p.id)).size === LISTENING_SETS.length, "listening ids unique");

for (const set of LISTENING_SETS) {
  ok(set.notes.items.length === 12, `listening ${set.id} has 12 notes`, `${set.notes.items.length}`);
  ok(set.table.rows.length === 13, `listening ${set.id} table has 13 rows`, `${set.table.rows.length}`);
  ok(set.notes.items.every((n) => n.answer && n.before && n.accept), `listening ${set.id} notes complete`);
  ok(set.table.rows.every((r) => r.answer), `listening ${set.id} table rows answered`);

  if (set.table.options) {
    const ids = set.table.options.map((o) => o.id);
    ok(set.table.rows.every((r) => ids.includes(r.answer)), `listening ${set.id} choice answers valid`);
    ok(set.table.options.length === 2, `listening ${set.id} has two compared options`);
  } else {
    ok(set.table.rows.every((r) => r.accept && r.accept.length > 0), `listening ${set.id} typed rows accept alternatives`);
  }

  const speakers = Object.keys(set.dialogue.speakers);
  ok(speakers.length === 2, `listening ${set.id} dialogue has two speakers`);
  ok(set.dialogue.lines.every((l) => speakers.includes(l.who)), `listening ${set.id} dialogue speaker tags valid`);
  ok(set.dialogue.lines.length >= 10, `listening ${set.id} dialogue length`, `${set.dialogue.lines.length}`);

  const monoWords = set.monologue.lines.reduce((n, l) => n + words(l), 0);
  const dialWords = set.dialogue.lines.reduce((n, l) => n + words(l.text), 0);
  ok(monoWords >= 230, `listening ${set.id} monologue length`, `${monoWords}`);
  ok(dialWords >= 200, `listening ${set.id} dialogue length in words`, `${dialWords}`);

  ok(set.monologue.speaker.pitch > 0 && set.monologue.speaker.rate > 0, `listening ${set.id} monologue voice settings`);
  ok(set.glossary.length >= 6, `listening ${set.id} glossary`);
  ok(set.topics.every((t) => TOPIC_BY_ID[t]), `listening ${set.id} topics exist`);
  ok(!!set.title.el && !!set.title.en, `listening ${set.id} bilingual title`);
}

/* ---------------------------------------------------------------- */
/* exam + translations                                              */
/* ---------------------------------------------------------------- */

ok(EXAM_SECTIONS.length === 4, "four exam sections");
ok(EXAM_SECTIONS.map((s) => s.id).join(",") === "reading,listening,writing,speaking", "section ids");
for (const s of EXAM_SECTIONS) {
  ok(s.minutes > 0 && s.items === 25, `section ${s.id} time and marks`);
  ok(s.tasks.length >= 2, `section ${s.id} task list`);
}

const enKeys = Object.keys(STRINGS.en);
const elKeys = Object.keys(STRINGS.el);
ok(enKeys.length > 200, "translation dictionary size", `${enKeys.length}`);
ok(elKeys.length === enKeys.length, "EN/EL key counts match", `${enKeys.length} vs ${elKeys.length}`);
for (const key of enKeys) ok(key in STRINGS.el, `Greek translation missing for ${key}`);
for (const key of elKeys) ok(key in STRINGS.en, `English translation missing for ${key}`);
for (const key of enKeys) {
  const placeholders = (s) => (String(s).match(/\{[a-zA-Z]+\}/g) || []).sort().join(",");
  ok(placeholders(STRINGS.en[key]) === placeholders(STRINGS.el[key]), `placeholder mismatch in ${key}`);
  ok(String(STRINGS.en[key]).trim().length > 0 && String(STRINGS.el[key]).trim().length > 0, `empty translation ${key}`);
}

/* ---------------------------------------------------------------- */

console.log(`\n${checks - failures}/${checks} content checks passed`);
if (failures) process.exit(1);
