import { READING_A } from "./reading-a.js";
import { READING_B } from "./reading-b.js";

export const READING_SETS = [...READING_A, ...READING_B];

export const READING_TASK_TYPES = {
  match: { marks: 6, name: { el: "Αντιστοίχιση", en: "Matching" } },
  table: { marks: 6, name: { el: "Πίνακας", en: "Table completion" } },
  tf: { marks: 6, name: { el: "Σωστό / Λάθος", en: "True / False" } },
  gap: { marks: 7, name: { el: "Συμπλήρωση κενών", en: "Gap-fill" } }
};

export const READING_SPEC = {
  minutes: 40,
  marks: 25,
  words: "600–700",
  pass: 15
};
