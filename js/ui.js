// Small DOM + browser helpers shared by all views.

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  if (attrs && typeof attrs === "object") {
    for (const [key, val] of Object.entries(attrs)) {
      if (val == null || val === false) continue;
      if (key === "class") el.className = val;
      else if (key === "text") el.textContent = val;
      else if (key === "html") el.innerHTML = val;
      else if (key === "dataset") Object.assign(el.dataset, val);
      else if (key === "style" && typeof val === "object") Object.assign(el.style, val);
      else if (key.startsWith("on") && typeof val === "function") {
        el.addEventListener(key.slice(2).toLowerCase(), val);
      } else if (key in el && key !== "list") {
        try { el[key] = val; } catch { el.setAttribute(key, val); }
      } else {
        el.setAttribute(key, val);
      }
    }
  }
  append(el, children);
  return el;
}

export function frag(...children) {
  const f = document.createDocumentFragment();
  append(f, children);
  return f;
}

function append(parent, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

export function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
  return node;
}

export function mount(node, ...children) {
  clear(node);
  append(node, children);
  return node;
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

let toastTimer = null;
export function toast(message, ms = 2200) {
  const node = document.getElementById("toast");
  if (!node) return;
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("show"), ms);
}

export function modal({ title, body, actions = [], onClose }) {
  const backdrop = h("div", { class: "modal-backdrop" });
  const close = () => {
    backdrop.remove();
    document.removeEventListener("keydown", onKey);
    onClose?.();
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  const box = h("div", { class: "modal", role: "dialog", "aria-modal": "true" },
    h("h3", {}, title),
    body,
    h("div", { class: "modal-actions" },
      ...actions.map((a) =>
        h("button", {
          class: `btn ${a.primary ? "btn-primary" : ""}`,
          onclick: async () => {
            if (a.onClick) {
              const r = await a.onClick();
              if (r === false) return;
            }
            if (a.keepOpen !== true) close();
          }
        }, a.label)
      ),
      h("button", { class: "btn btn-ghost", onclick: close }, "✕")
    )
  );
  backdrop.append(box);
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
  document.addEventListener("keydown", onKey);
  document.body.append(backdrop);
  return close;
}

/* ------------------------------------------------------------------ */
/* speech synthesis (Greek)                                           */
/* ------------------------------------------------------------------ */

let voices = [];
function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  voices = window.speechSynthesis.getVoices();
}
if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
}

export function ttsSupported() {
  return "speechSynthesis" in window;
}

export function greekVoice() {
  if (!voices.length) loadVoices();
  return (
    voices.find((v) => /^el/i.test(v.lang)) ||
    voices.find((v) => /greek|ελλην/i.test(v.name)) ||
    null
  );
}

export function speak(text, { rate = 0.9, onEnd } = {}) {
  if (!ttsSupported()) {
    toast("Text-to-speech is not available in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "el-GR";
  u.rate = rate;
  const v = greekVoice();
  if (v) u.voice = v;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

export function stopSpeaking() {
  if (ttsSupported()) window.speechSynthesis.cancel();
}

/* ------------------------------------------------------------------ */
/* recording                                                          */
/* ------------------------------------------------------------------ */

export function recorderSupported() {
  return !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
}

export async function recordAudio() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const chunks = [];
  const rec = new MediaRecorder(stream);
  return new Promise((resolve, reject) => {
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onerror = (e) => reject(e.error || new Error("Recording failed"));
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
      resolve({ blob, url: URL.createObjectURL(blob) });
    };
    try {
      rec.start();
      resolve({
        stop: () => new Promise((res) => {
          rec.onstop = () => {
            stream.getTracks().forEach((t) => t.stop());
            const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
            res({ blob, url: URL.createObjectURL(blob) });
          };
          rec.stop();
        })
      });
    } catch (err) {
      stream.getTracks().forEach((t) => t.stop());
      reject(err);
    }
  });
}

/* ------------------------------------------------------------------ */
/* speech recognition (optional, Chrome/Edge)                         */
/* ------------------------------------------------------------------ */

export function speechRecognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function createRecognizer({ lang = "el-GR", onText, onEnd } = {}) {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Ctor) return null;
  const rec = new Ctor();
  rec.lang = lang;
  rec.continuous = true;
  rec.interimResults = true;
  let full = "";
  rec.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const chunk = e.results[i][0].transcript;
      if (e.results[i].isFinal) full += chunk + " ";
      else interim += chunk;
    }
    onText?.(full + interim, full);
  };
  rec.onend = () => onEnd?.(full);
  rec.onerror = () => onEnd?.(full);
  return {
    start: () => rec.start(),
    stop: () => rec.stop(),
    get text() { return full; }
  };
}

/* ------------------------------------------------------------------ */
/* timer                                                              */
/* ------------------------------------------------------------------ */

export class Timer {
  constructor(seconds, { onTick, onEnd } = {}) {
    this.total = seconds;
    this.left = seconds;
    this.onTick = onTick;
    this.onEnd = onEnd;
    this.running = false;
    this._endAt = 0;
    this._t = null;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this._endAt = Date.now() + this.left * 1000;
    this._t = setInterval(() => {
      this.left = Math.max(0, Math.round((this._endAt - Date.now()) / 1000));
      this.onTick?.(this.left, this.total);
      if (this.left === 0) this._finish();
    }, 200);
    this.onTick?.(this.left, this.total);
  }

  pause() {
    if (!this.running) return;
    this.running = false;
    clearInterval(this._t);
  }

  reset(seconds = this.total) {
    this.pause();
    this.total = seconds;
    this.left = seconds;
    this.onTick?.(this.left, this.total);
  }

  _finish() {
    this.pause();
    this.onEnd?.();
  }
}

export function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/* misc                                                               */
/* ------------------------------------------------------------------ */

export function ring(pct, size = 54) {
  const r = (size - 7) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
  const el = h("div", { class: "ring", style: { width: `${size}px`, height: `${size}px` } });
  el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle class="track" cx="${size / 2}" cy="${size / 2}" r="${r}"></circle>
    <circle class="value" cx="${size / 2}" cy="${size / 2}" r="${r}"
      stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"></circle>
  </svg><span>${Math.round(pct)}%</span>`;
  return el;
}

export function fmtDate(ts, lang = "en") {
  if (!ts) return "";
  return new Date(ts).toLocaleDateString(lang === "el" ? "el-GR" : "en-GB", {
    day: "numeric", month: "short"
  });
}

export function countWords(text) {
  const cleaned = String(text || "").trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export function download(name, text, type = "application/json") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* queued speech playback (used by the listening trainer)             */
/* ------------------------------------------------------------------ */

function splitSentences(text) {
  return String(text)
    .split(/(?<=[.!;·;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Plays a list of {text, pitch, rate} lines in order, splitting long lines into
 * sentences so browsers do not truncate them. Returns false when Greek TTS is
 * unavailable.
 */
export function playLines(lines, { onEnd, onLine } = {}) {
  if (!ttsSupported() || !greekVoice()) return false;
  stopSpeaking();
  const voice = greekVoice();
  const chunks = [];
  lines.forEach((line, lineIndex) => {
    for (const sentence of splitSentences(line.text)) {
      chunks.push({ ...line, text: sentence, lineIndex });
    }
  });
  chunks.forEach((chunk, i) => {
    const u = new SpeechSynthesisUtterance(chunk.text);
    u.lang = "el-GR";
    if (voice) u.voice = voice;
    u.pitch = chunk.pitch ?? 1;
    u.rate = chunk.rate ?? 0.95;
    if (i === 0) u.onstart = () => onLine?.(0);
    if (i === chunks.length - 1) u.onend = () => onEnd?.();
    window.speechSynthesis.speak(u);
  });
  return true;
}

export function isSpeaking() {
  return ttsSupported() ? window.speechSynthesis.speaking : false;
}

/* ------------------------------------------------------------------ */
/* install prompt (PWA)                                                */
/* ------------------------------------------------------------------ */

let deferredInstallPrompt = null;

export function watchInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    window.dispatchEvent(new Event("b1-install-available"));
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    window.dispatchEvent(new Event("b1-installed"));
  });
}

export function canInstall() {
  return !!deferredInstallPrompt;
}

export async function promptInstall() {
  if (!deferredInstallPrompt) return false;
  deferredInstallPrompt.prompt();
  const choice = await deferredInstallPrompt.userChoice;
  if (choice.outcome === "accepted") deferredInstallPrompt = null;
  return choice.outcome === "accepted";
}

export function isStandalone() {
  return (
    window.matchMedia?.("(display-mode: standalone)")?.matches ||
    window.navigator.standalone === true
  );
}
