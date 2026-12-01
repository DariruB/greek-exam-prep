// Local persistence: settings, spaced-repetition state, progress, drafts.
// Everything stays in this browser's localStorage.

const PREFIX = "b1g.";
const DAY = 24 * 60 * 60 * 1000;
const INTERVALS = [0, 1, 2, 4, 9, 21]; // days for boxes 0..5

const listeners = new Set();

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  for (const fn of listeners) {
    try { fn(); } catch { /* ignore */ }
  }
}

export function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    emit();
  } catch {
    /* storage full or blocked */
  }
}

export function remove(key) {
  localStorage.removeItem(PREFIX + key);
  emit();
}

/* ------------------------------------------------------------------ */
/* settings                                                            */
/* ------------------------------------------------------------------ */

const DEFAULT_SETTINGS = {
  lang: "en",
  theme: "light",
  provider: "openai",
  key: "",
  model: "gpt-4o-mini",
  baseUrl: ""
};

export function getSettings() {
  return { ...DEFAULT_SETTINGS, ...read("settings", {}) };
}

export function saveSettings(patch) {
  const next = { ...getSettings(), ...patch };
  write("settings", next);
  return next;
}

/* ------------------------------------------------------------------ */
/* spaced repetition (Leitner boxes)                                   */
/* ------------------------------------------------------------------ */

export function getSrs() {
  return read("srs", {});
}

export function srsFor(wordId) {
  return getSrs()[wordId] || null;
}

/**
 * Grade a word: "again" (didn't know), "good" (knew it), "easy".
 * Returns the updated record.
 */
export function reviewWord(wordId, grade) {
  const all = getSrs();
  const now = Date.now();
  const prev = all[wordId] || { box: 0, seen: 0, ok: 0, wrong: 0, due: now };
  let box = prev.box;
  if (grade === "again") box = 1;
  else if (grade === "good") box = Math.min(box + 1, 5);
  else box = Math.min(box + 2, 5);

  const delay = grade === "again" ? 10 * 60 * 1000 : INTERVALS[box] * DAY;
  const rec = {
    box,
    seen: prev.seen + 1,
    ok: prev.ok + (grade === "again" ? 0 : 1),
    wrong: prev.wrong + (grade === "again" ? 1 : 0),
    due: now + delay,
    last: now
  };
  all[wordId] = rec;
  write("srs", all);
  return rec;
}

export function dueWords(words) {
  const all = getSrs();
  const now = Date.now();
  return words.filter((w) => {
    const rec = all[w.id];
    return rec && rec.due <= now;
  });
}

export function srsStats(words) {
  const all = getSrs();
  let learning = 0, mastered = 0, seenCount = 0;
  for (const w of words) {
    const rec = all[w.id];
    if (!rec) continue;
    seenCount++;
    if (rec.box >= 4) mastered++;
    else learning++;
  }
  return { learning, mastered, seen: seenCount, total: words.length };
}

/* ------------------------------------------------------------------ */
/* progress                                                            */
/* ------------------------------------------------------------------ */

const DEFAULT_PROGRESS = {
  topics: {},      // { topicId: { studied: ts, quizBest: 0, quizzes: 0 } }
  pictures: {},    // { pictureId: ts }
  writing: {},     // { taskId: { ts, words, score } }
  reading: {},     // { paperId: { best, last, ts } }
  listening: {},   // { paperId: { best, last, ts } }
  speaking: {},    // { roleplayId: ts }
  monologues: {},  // { monologueId: ts }
  activity: []     // [{ ts, type, label, score }]
};

export function getProgress() {
  return { ...DEFAULT_PROGRESS, ...read("progress", {}) };
}

function logActivity(entry) {
  const p = getProgress();
  p.activity = [{ ts: Date.now(), ...entry }, ...p.activity].slice(0, 150);
  write("progress", p);
  return p;
}

export function markTopicStudied(topicId, extra = {}) {
  const p = getProgress();
  const prev = p.topics[topicId] || {};
  p.topics[topicId] = { ...prev, studied: Date.now(), ...extra };
  write("progress", p);
  logActivity({ type: "study", label: topicId });
}

export function markTopicQuiz(topicId, correct, total) {
  const p = getProgress();
  const prev = p.topics[topicId] || {};
  const pct = total ? Math.round((correct / total) * 100) : 0;
  p.topics[topicId] = {
    ...prev,
    studied: prev.studied || Date.now(),
    quizzes: (prev.quizzes || 0) + 1,
    quizBest: Math.max(prev.quizBest || 0, pct)
  };
  write("progress", p);
  logActivity({ type: "quiz", label: topicId, score: pct });
}

export function markPicture(pictureId) {
  const p = getProgress();
  p.pictures[pictureId] = Date.now();
  write("progress", p);
  logActivity({ type: "picture", label: pictureId });
}

export function markWriting(taskId, words, score) {
  const p = getProgress();
  p.writing[taskId] = { ts: Date.now(), words, score: score || 0 };
  write("progress", p);
  logActivity({ type: "writing", label: taskId, score });
}

export function markReading(paperId, score, max = 25) {
  const p = getProgress();
  const prev = p.reading[paperId] || {};
  p.reading[paperId] = {
    best: Math.max(prev.best || 0, score),
    last: score,
    ts: Date.now()
  };
  write("progress", p);
  if (score > (prev.best || 0)) {
    logActivity({ type: "reading", label: paperId, score: Math.round((score / max) * 100) });
  }
}

export function markListening(paperId, score, max = 25) {
  const p = getProgress();
  const prev = p.listening[paperId] || {};
  p.listening[paperId] = {
    best: Math.max(prev.best || 0, score),
    last: score,
    ts: Date.now()
  };
  write("progress", p);
  if (score > (prev.best || 0)) {
    logActivity({ type: "listening", label: paperId, score: Math.round((score / max) * 100) });
  }
}

export function markSpeaking(kind, id) {
  const p = getProgress();
  if (kind === "roleplay") p.speaking[id] = Date.now();
  else p.monologues[id] = Date.now();
  write("progress", p);
  logActivity({ type: kind === "roleplay" ? "roleplay" : "monologue", label: id });
}

export function activeDays(n = 7) {
  const p = getProgress();
  const days = new Set();
  for (const a of p.activity) days.add(new Date(a.ts).toDateString());
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * DAY);
    out.push({ date: d, active: days.has(d.toDateString()) });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* drafts & self-assessment                                            */
/* ------------------------------------------------------------------ */

export function getDraft(taskId) {
  return read("drafts", {})[taskId] || "";
}

export function saveDraft(taskId, text) {
  const drafts = read("drafts", {});
  drafts[taskId] = text;
  write("drafts", drafts);
}

export function getScores() {
  return read("scores", {});
}

export function saveScore(taskId, criteria) {
  const scores = getScores();
  scores[taskId] = { ...criteria, ts: Date.now() };
  write("scores", scores);
}

/* ------------------------------------------------------------------ */
/* backup                                                              */
/* ------------------------------------------------------------------ */

export function exportAll() {
  const out = { version: 1, exportedAt: new Date().toISOString(), data: {} };
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(PREFIX)) {
      out.data[key.slice(PREFIX.length)] = localStorage.getItem(key);
    }
  }
  return out;
}

export function noteExport() {
  write("lastExport", Date.now());
}

export function lastExport() {
  return read("lastExport", 0);
}

export function importAll(obj) {
  if (!obj || typeof obj !== "object" || !obj.data) throw new Error("Invalid backup file");
  for (const [key, raw] of Object.entries(obj.data)) {
    localStorage.setItem(PREFIX + key, raw);
  }
  emit();
}

export function resetAll() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(PREFIX)) keys.push(key);
  }
  for (const k of keys) localStorage.removeItem(k);
  emit();
}
