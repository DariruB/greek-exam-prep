import { TOPICS_A } from "./topics-a.js";
import { TOPICS_B } from "./topics-b.js";
import { TOPICS_C } from "./topics-c.js";

const raw = [...TOPICS_A, ...TOPICS_B, ...TOPICS_C];

// Normalise terse tuple entries into objects used by the UI and the SRS store.
export const TOPICS = raw.map((t) => ({
  ...t,
  words: t.words.map(([el, en, pos, note], i) => ({
    id: `${t.id}-${i}`,
    topicId: t.id,
    el,
    en,
    pos: pos || "n",
    note: note || ""
  }))
}));

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const ALL_WORDS = TOPICS.flatMap((t) => t.words);

export const POS_LABEL = {
  n: { en: "noun", el: "ουσιαστικό" },
  v: { en: "verb", el: "ρήμα" },
  adj: { en: "adjective", el: "επίθετο" },
  adv: { en: "adverb", el: "επίρρημα" },
  phr: { en: "phrase", el: "φράση" }
};
