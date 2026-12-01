# Ελληνομάθεια B1 — exam trainer

An offline-first web app for preparing the **Greek language B1 certification exam** (Πιστοποίηση Ελληνομάθειας, Κέντρο Ελληνικής Γλώσσας).

It covers all four exam sections — **reading, listening, writing and speaking** — and backs them with vocabulary for **all 41 thematic units** of the B1 syllabus. Picture description (the photo task in speaking) gets its own trainer.

No build step, no account, no server-side code. Everything runs in the browser and progress stays in `localStorage`.

---

## Quick start

```bash
cd greek-exam-prep
python serve.py          # or: npm start
# open http://localhost:5173
```

`serve.py` is a tiny static server that sends `Cache-Control: no-store`, so updates always show up on a normal reload. Any static server works, but if you use `python -m http.server` and see an old build after an update, hard-refresh once (Ctrl+Shift+R). Opening `index.html` directly via `file://` is not supported: ES modules, the microphone and speech synthesis need an `http(s)` origin.

The sidebar footer shows the build version (`v1.2.1`); if it does not, the page is still an older cached copy.

### Publish it for others (free, no login)

Host the folder on any free static host — **Cloudflare Pages** is the best free option, GitHub Pages and Netlify Drop work too — and share the URL. Visitors need no account; their progress is stored in their own browser, and they can install the site as an app that works offline.

Step-by-step instructions, custom domains, privacy notes and an update checklist are in **[DEPLOY.md](DEPLOY.md)**. In short:

```bash
node scripts/bump-version.mjs 1.3.0   # before each release
npm run check
# deploy the folder (no build command, no output directory)
```

### Browser support

| Feature | Works in |
|---|---|
| Everything core | Any modern browser |
| Greek text-to-speech (vocabulary + listening) | Depends on an installed `el-GR` voice (Windows: Settings → Language → Greek). Without one, listening falls back to transcripts. |
| Recording answers | Chrome / Edge / Firefox (needs microphone permission) |
| Dictation of answers | Chrome / Edge (`webkitSpeechRecognition`) |
| Optional AI feedback | Any browser with `fetch` (API key required) |
| Install as an app / offline use | Chrome, Edge, Safari 16.4+ over HTTPS (service worker); install via the browser menu or “Add to Home Screen” |

---

## What is inside

### 1. Vocabulary — all 41 thematic units
- 41 units from the syllabus document, **763 words and 206 phrases** with English meanings.
- Per-unit study mode: flip cards, rate `Again / Good / Easy`, requeue mistakes.
- Leitner spaced repetition (boxes 1–5, intervals 1 → 2 → 4 → 9 → 21 days); a mixed **review queue** collects everything due across units.
- 10-question multiple-choice quizzes per unit, with best-score tracking.
- Greek audio for every word and phrase.

### 2. Reading (Κατανόηση γραπτού λόγου)
- 4 full practice papers, each with the exam's four task types and 25 marks: sentence matching into a text, a 12-row comparison table, true/false, and a word-bank gap-fill.
- Texts of 550–650 words per paper across work, travel, environment and education.
- A 40-minute exam timer, inline option pickers, per-task checking with corrections, revealable answer keys, retry, and per-paper best scores.
- Glossaries with audio for the harder words.

### 3. Listening (Κατανόηση προφορικού λόγου)
- 4 practice papers, each mirroring the exam: 12 notes from a monologue and a 13-item table from a dialogue.
- Two players per paper with the exam's **two plays**, and distinct voices/pitches for the two dialogue speakers.
- Answer checking is accent- and case-insensitive and accepts alternatives (numbers, word forms).
- Transcripts unlock after checking; if the browser has no Greek voice, the first play falls back to the transcript without using up a play.
- Audio is generated locally by the browser's speech synthesis — no audio files, nothing uploaded.

### 4. Picture description (speaking part 2)
- 12 original flat-style SVG scenes (gym, supermarket, bus stop, doctor, kitchen, beach, office, park, restaurant, classroom, station, recycling) — bundled, so they work offline.
- Clickable hotspots with Greek + English and audio.
- Exam-style examiner questions per picture, a suggested answer structure, sentence frames.
- **1-minute preparation → 2-minute description** timers, optional recording with playback/download.
- A B1-level model description (Greek + English) and a six-point self-check.

### 5. Writing (Παραγωγή γραπτού λόγου)
- 15 exam-style tasks: 8 informal (part A) and 7 formal (part B), each with five content points and a 140–175-word model answer.
- Live word counter with the ~150-word target band, autosaving drafts.
- Self-assessment against the **official 25-mark holistic B1 scale**, condensed to five criteria (content, organisation, vocabulary, grammar, spelling/accents) with the 15/25 pass mark.
- Insertable phrase bank (openings, closings, requests, complaints, connectors).
- Optional **AI correction**: score out of 25, task fulfilment, strengths, a correction table and vocabulary upgrades.

### 6. Speaking (Παραγωγή προφορικού λόγου)
- Part 1: 14 warm-up questions with a 45-second drill.
- Part 2: 14 opinion monologues with guiding points, target phrases, a 2-minute timer, recorder, optional dictation and model answers.
- Part 3: 13 role-play cards (both candidates' roles), 2-minute reading + 5-minute discussion timers, per-play useful expressions.
- Optional AI review of a transcript, with the same score/corrections format as writing.

### 7. Exam guide & progress
- Official section structure, timings, marks and task types, with links to the ΚΕΓ PDFs.
- Progress dashboard: words studied/mastered, due count, 7-day activity chart, per-module completion, full activity log.
- JSON export/import of all local data.

### Language
The interface toggles between **English and Greek**; all practice content is Greek with English support. The choice persists.

---

## Optional AI feedback

Settings → *Optional AI feedback*. Bring your own key:

| Provider | Default model | Notes |
|---|---|---|
| OpenAI or OpenAI-compatible | `gpt-4o-mini` | Also works with local/proxy endpoints via *Base URL* |
| Anthropic | `claude-3-5-haiku-latest` | Uses the browser-access header |
| Google Gemini | `gemini-1.5-flash` | Key passed as a query parameter |

The key is stored only in this browser's `localStorage` and sent directly to the provider. Use **Test connection** before relying on it. AI feedback is a study aid, not an official ΚΕΓ mark.

---

## Project structure

```
index.html              app shell
styles.css              design system (light/dark, responsive)
manifest.json           PWA metadata (name, icons, shortcuts)
sw.js                   service worker: precache + offline fallback
icons/                  app icons (192/512/maskable/apple-touch)
serve.py                local no-cache static server
DEPLOY.md               publishing guide (free hosting, updates, privacy)
js/app.js               hash router, navigation, language/theme
js/ui.js                DOM helpers, toast/modal, TTS, recorder, timer
js/store.js             localStorage: settings, SRS, progress, drafts, backup
js/i18n.js              EN/EL interface strings
js/ai.js                optional provider adapters + review prompts/parsers
js/data/topics-*.js     vocabulary for the 41 units
js/data/scenes.js       SVG scene illustrations
js/data/pictures.js     picture exercises, hotspots, model descriptions
js/data/writing.js      writing tasks, models, phrase bank, rubric
js/data/speaking.js     warm-ups, monologues, role-play cards
js/data/reading-*.js    four reading papers (texts, items, keys)
js/data/listening-a.js  listening papers 1-2 (transcripts, notes, tables)
js/data/listening-b.js  listening papers 3-4
js/data/exam.js         official exam structure facts + sources
js/views/*.js           one module per screen
scripts/check.mjs       content + translation integrity checks
scripts/bump-version.mjs  bumps version in index.html and sw.js together
```

### Checks

```bash
npm run check     # 4.9k assertions: ids, bilingual fields, word counts, answer keys, i18n coverage
```

---

## Where the exam facts come from

- [Δομή εξεταστικών θεμάτων Β1](https://www.greek-language.gr/certification/sites/greeklanguage.gr.certification/files/b1_0.pdf) — 4 sections × 25 marks; reading 40′, listening 25′, writing 55′, speaking 12′ per pair; writing = part A informal (~150 words, 12 marks) + part B formal (~150 words, 13 marks).
- [B1 sample papers (sets A and B)](https://www.greek-language.gr/certification/node/142.html) — task wording used for the speaking questions and role-plays.
- [B1 writing assessment criteria](https://www.greek-language.gr/certification/sites/greeklanguage.gr.certification/files/kritiria_gia_tin_axiologisi_paragogis_graptoy_logoy_epipedoy_v1.pdf) — the holistic 1–25 scale reproduced in the rubric.
- The 41 thematic units come from the supplied syllabus document.

A written production is successful with at least 60% (15/25); the app uses that threshold throughout.

---

## Notes

- All content is authored for practice. Model answers are examples, not official ΚΕΓ answers.
- Progress is local to one browser and origin. Use Export/Import (Settings or Progress) to move it; clearing site data deletes it.
- Practice reading texts and listening recordings are close to, but a little shorter than, the real exam's 600–700-word texts and 12-minute audio.
- Listening audio is synthesized by your browser's Greek voice; quality depends on the installed voice.
- Recordings are kept in memory for the session only; download them if you want to keep them.
- The app is not affiliated with the Centre for the Greek Language.
