// Optional AI feedback through the user's own API key.
// Supports OpenAI-compatible endpoints, Anthropic and Google Gemini.

import { getSettings } from "./store.js";

function endpoint(settings) {
  switch (settings.provider) {
    case "anthropic": return "https://api.anthropic.com/v1/messages";
    case "gemini": return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(settings.model || "gemini-1.5-flash")}:generateContent?key=${encodeURIComponent(settings.key)}`;
    default: return (settings.baseUrl || "https://api.openai.com/v1/chat/completions").replace(/\/$/, "");
  }
}

async function callLLM(prompt, settings) {
  if (!settings.key) throw new Error("Missing API key");

  if (settings.provider === "anthropic") {
    const res = await fetch(endpoint(settings), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": settings.key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: settings.model || "claude-3-5-haiku-latest",
        max_tokens: 1400,
        temperature: 0.2,
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    return data?.content?.map((c) => c.text || "").join("\n") || "";
  }

  if (settings.provider === "gemini") {
    const res = await fetch(endpoint(settings), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 1600 }
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    return data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("\n") || "";
  }

  const res = await fetch(endpoint(settings), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${settings.key}`
    },
    body: JSON.stringify({
      model: settings.model || "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: "You are a certified examiner of Greek as a foreign language (level B1, ΚΕΓ). You are precise, concise and encouraging." },
        { role: "user", content: prompt }
      ]
    })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
  return data?.choices?.[0]?.message?.content || "";
}

export function buildWritingPrompt({ task, text, words }) {
  return `You are marking a Greek B1 writing task from the ΚΕΓ exam (Πιστοποίηση Ελληνομάθειας).

TASK (${task.part === "A" ? "informal" : "formal"} text, target ~150 words):
${task.prompt.en}
${task.prompt.el}

CONTENT POINTS THE CANDIDATE MUST COVER:
${task.points.map((p, i) => `${i + 1}. ${p.en}`).join("\n")}

CANDIDATE'S TEXT (${words} words):
"""
${text}
"""

Assess it against the B1 holistic scale (25 marks; 15 = pass). Check: task fulfilment, organisation/cohesion, range and accuracy of vocabulary, grammar (tense, case, agreement), spelling/accents/punctuation, and register (informal vs formal).

Reply with ONLY valid JSON, no markdown fences:
{
  "score": <integer 1-25>,
  "taskFulfilment": "one sentence saying which content points were covered or missed",
  "strengths": ["2-3 short points, in English, quoting Greek where useful"],
  "corrections": [{"original": "exact wrong Greek fragment", "corrected": "corrected Greek", "explanation": "short English explanation"}],
  "upgrades": [{"original": "a correct but basic phrase from the text", "better": "a more natural B1/B2 phrase", "why": "short English reason"}]
}
Give at most 8 corrections and at most 4 upgrades. If the text is empty or not Greek, return score 1 and explain why.`;
}

export async function reviewWriting(task, text) {
  const settings = getSettings();
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const raw = await callLLM(buildWritingPrompt({ task, text, words }), settings);
  return parseReview(raw);
}

export function parseReview(raw) {
  if (!raw) return { raw: "" };
  let cleaned = raw.trim();
  cleaned = cleaned.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start >= 0 && end > start) {
    try {
      const obj = JSON.parse(cleaned.slice(start, end + 1));
      return {
        score: Number.isFinite(obj.score) ? Math.max(1, Math.min(25, Math.round(obj.score))) : null,
        taskFulfilment: obj.taskFulfilment || "",
        strengths: Array.isArray(obj.strengths) ? obj.strengths : [],
        corrections: Array.isArray(obj.corrections) ? obj.corrections : [],
        upgrades: Array.isArray(obj.upgrades) ? obj.upgrades : [],
        raw: ""
      };
    } catch {
      /* fall through */
    }
  }
  return { raw };
}

export async function testConnection(settings) {
  return callLLM("Reply with the single word: OK", settings);
}

/* ------------------------------------------------------------------ */
/* speaking review (from a transcript)                                 */
/* ------------------------------------------------------------------ */

export function buildSpeakingPrompt({ kind, prompt, text }) {
  return `You are assessing a spoken answer in Greek at level B1 (Πιστοποίηση Ελληνομάθειας, ΚΕΓ).

TASK TYPE: ${kind === "roleplay" ? "role-play discussion with another candidate" : "short monologue on an opinion question"}
PROMPT GIVEN TO THE CANDIDATE:
${prompt}

TRANSCRIPT OF WHAT THE CANDIDATE SAID (speech-to-text, so ignore punctuation and obvious transcription noise):
"""
${text}
"""

Assess what can be judged from a transcript: task fulfilment and development of ideas, coherence and linking, range and accuracy of vocabulary, grammar, and interaction (if role-play). You cannot judge pronunciation or intonation — say so in the comment.

Reply with ONLY valid JSON, no markdown fences:
{
  "score": <integer 1-25, 15 = pass>,
  "comment": "2 sentences: overall impression and the single most useful thing to improve",
  "strengths": ["2-3 short points in English, quoting Greek"],
  "corrections": [{"original": "exact Greek fragment", "corrected": "corrected Greek", "explanation": "short English explanation"}],
  "upgrades": [{"original": "basic Greek phrase from the transcript", "better": "a more natural B1/B2 phrase", "why": "short English reason"}]
}
At most 6 corrections and 3 upgrades.`;
}

export async function reviewSpeaking({ kind, prompt, text }) {
  const settings = getSettings();
  const raw = await callLLM(buildSpeakingPrompt({ kind, prompt, text }), settings);
  const parsed = parseReview(raw);
  if (parsed.taskFulfilment && !parsed.comment) parsed.comment = parsed.taskFulfilment;
  return parsed;
}
