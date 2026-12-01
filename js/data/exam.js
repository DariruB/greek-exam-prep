// Facts about the B1 certification exam, taken from the official ΚΕΓ documents:
// Δομή εξεταστικών δοκιμασιών Β1 and the two sets of sample papers.

export const EXAM_FACTS = {
  writtenTotal: "2 ώρες",
  speakingPerPair: "12 λεπτά",
  marksPerSection: 25,
  pass: 60
};

export const EXAM_SECTIONS = [
  {
    id: "reading",
    minutes: 40,
    words: "600–700",
    items: 25,
    tasks: [
      { el: "Αντιστοίχιση προτάσεων/ενοτήτων με κείμενο (6 μονάδες)", en: "Matching sentences/headings to a text (6 marks)" },
      { el: "Σύγκριση – συμπλήρωση πίνακα (12 × 0,5 = 6 μονάδες)", en: "Comparison – table completion (12 × 0.5 = 6 marks)" },
      { el: "Σωστό – Λάθος (6 μονάδες)", en: "True – False (6 marks)" },
      { el: "Συμπλήρωση κενών με λέξεις από πίνακα (7 μονάδες)", en: "Gap-fill with words from a box (7 marks)" }
    ],
    textTypes: {
      el: "Ενημερωτικά κείμενα, περιγραφικά, διαφημίσεις, αποτελέσματα έρευνας, αφηγήσεις, απλά άρθρα.",
      en: "Informative texts, descriptions, adverts, survey results, narratives, simple articles."
    }
  },
  {
    id: "listening",
    minutes: 25,
    words: "600–700",
    items: 25,
    tasks: [
      { el: "Σημειώσεις από μονόλογο (12 μονάδες)", en: "Note-taking from a monologue (12 marks)" },
      { el: "Σύγκριση – συμπλήρωση πίνακα από διάλογο (13 μονάδες)", en: "Comparison – table completion from a dialogue (13 marks)" }
    ],
    textTypes: {
      el: "Φιλικοί μονόλογοι, εξιστόρηση γεγονότων, συνεντεύξεις, διάλογοι 2–3 ατόμων. Κάθε ηχητικό ακούγεται δύο φορές.",
      en: "Friendly monologues, storytelling, interviews, dialogues between 2–3 people. Each recording is played twice."
    }
  },
  {
    id: "writing",
    minutes: 55,
    words: "300 (2 × 150)",
    items: 25,
    tasks: [
      { el: "Α΄ μέρος: φιλική επιστολή, εκτεταμένη ανακοίνωση ή διαφήμιση (~150 λέξεις, 12 μονάδες)", en: "Part A: informal letter, extended announcement or advert (~150 words, 12 marks)" },
      { el: "Β΄ μέρος: τυπικό κείμενο — πληροφορίες, αιτιολογημένο αίτημα άδειας, παράπονα (~150 λέξεις, 13 μονάδες)", en: "Part B: formal text — giving information, requesting permission with reasons, complaints (~150 words, 13 marks)" }
    ],
    textTypes: {
      el: "Φιλικό ύφος στο Α΄ μέρος, τυπικό ύφος στο Β΄. Στο τέλος δεν υπογράφετε με το πραγματικό σας όνομα.",
      en: "Informal style in Part A, formal style in Part B. Do not sign with your real name."
    }
  },
  {
    id: "speaking",
    minutes: 12,
    words: "—",
    items: 25,
    tasks: [
      { el: "Α΄ μέρος: απλές ερωτήσεις γνωριμίας (όνομα, κατοικία, σχολείο, ελεύθερος χρόνος)", en: "Part 1: simple warm-up questions (name, home, school, free time)" },
      { el: "Β΄ μέρος: σύντομος μονόλογος σε συνεχή λόγο· με φωτογραφία ζητούνται συναισθήματα και αιτιολόγηση", en: "Part 2: short continuous monologue; with a photo, feelings and justification are requested" },
      { el: "Γ΄ μέρος: παιχνίδι ρόλων ανάμεσα σε δύο υποψηφίους με επιχειρηματολογία", en: "Part 3: role-play between two candidates with argumentation" }
    ],
    textTypes: {
      el: "Χωρίς χρόνο προετοιμασίας· μόνο στο Γ΄ μέρος δίνονται ~2 λεπτά για να διαβάσετε τον ρόλο σας.",
      en: "No preparation time; only in Part 3 do you get ~2 minutes to read your role."
    }
  }
];

export const EXAM_SOURCES = [
  {
    label: { el: "Δομή εξεταστικών θεμάτων Β1 (ΚΕΓ, PDF)", en: "B1 exam structure (ΚΕΓ, PDF)" },
    url: "https://www.greek-language.gr/certification/sites/greeklanguage.gr.certification/files/b1_0.pdf"
  },
  {
    label: { el: "Δείγματα θεμάτων Β1 — Α΄ και Β΄ σειρά", en: "B1 sample papers — sets A and B" },
    url: "https://www.greek-language.gr/certification/node/142.html"
  },
  {
    label: { el: "Κριτήρια αξιολόγησης παραγωγής γραπτού λόγου Β1", en: "B1 writing assessment criteria" },
    url: "https://www.greek-language.gr/certification/sites/greeklanguage.gr.certification/files/kritiria_gia_tin_axiologisi_paragogis_graptoy_logoy_epipedoy_v1.pdf"
  },
  {
    label: { el: "Επίσημη σελίδα Πιστοποίησης Ελληνομάθειας", en: "Official Greek Language Certification site" },
    url: "https://www.greek-language.gr/certification/index.html"
  }
];

// The 41 thematic units, in the order of the syllabus document.
export const TOPIC_ORDER = [
  "personal-info", "appearance-character", "family", "friendship", "countries",
  "city-village", "daily-life", "free-time", "entertainment", "sports",
  "weather", "travel", "transport", "hotels", "house", "renting",
  "home-repairs", "celebrations", "invitations", "shopping", "food",
  "cooking", "healthy-eating", "education", "work", "job-seeking",
  "workplace-problems", "body", "health", "health-advice", "accidents",
  "experience", "adverts", "bank", "post-office", "public-services",
  "environment", "pollution", "technology", "internet", "technology-pros-cons"
];
