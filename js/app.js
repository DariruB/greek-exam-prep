import { setLang, getLang, t } from "./i18n.js";
import { getSettings, saveSettings, dueWords, onChange } from "./store.js";
import { ALL_WORDS } from "./data/topics.js";
import { h, mount, clear, stopSpeaking, toast, watchInstallPrompt } from "./ui.js";

import { homeView } from "./views/home.js";
import { vocabView } from "./views/vocab.js";
import { picturesView } from "./views/pictures.js";
import { readingView } from "./views/reading.js";
import { listeningView } from "./views/listening.js";
import { writingView } from "./views/writing.js";
import { speakingView } from "./views/speaking.js";
import { examView } from "./views/exam.js";
import { progressView } from "./views/progress.js";
import { settingsView } from "./views/settings.js";

const NAV = [
  {
    section: "nav.learn",
    items: [
      { route: "home", href: "#/", label: "nav.home", icon: "☀️" },
      { route: "vocab", href: "#/vocab", label: "nav.vocab", icon: "📚", badge: "due" },
      { route: "reading", href: "#/reading", label: "nav.reading", icon: "📖" },
      { route: "listening", href: "#/listening", label: "nav.listening", icon: "🎧" },
      { route: "pictures", href: "#/pictures", label: "nav.pictures", icon: "🖼️" }
    ]
  },
  {
    section: "nav.practice",
    items: [
      { route: "writing", href: "#/writing", label: "nav.writing", icon: "✍️" },
      { route: "speaking", href: "#/speaking", label: "nav.speaking", icon: "🎙️" }
    ]
  },
  {
    section: "",
    items: [
      { route: "exam", href: "#/exam", label: "nav.exam", icon: "📋" },
      { route: "progress", href: "#/progress", label: "nav.progress", icon: "📈" },
      { route: "settings", href: "#/settings", label: "nav.settings", icon: "⚙️" }
    ]
  }
];

const VIEWS = {
  home: homeView,
  vocab: vocabView,
  pictures: picturesView,
  reading: readingView,
  listening: listeningView,
  writing: writingView,
  speaking: speakingView,
  exam: examView,
  progress: progressView,
  settings: settingsView
};

const TITLES = {
  home: "nav.home",
  vocab: "nav.vocab",
  pictures: "nav.pictures",
  reading: "nav.reading",
  listening: "nav.listening",
  writing: "nav.writing",
  speaking: "nav.speaking",
  exam: "nav.exam",
  progress: "nav.progress",
  settings: "nav.settings"
};

let currentRoute = "home";

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [seg, ...rest] = raw.split("/");
  return { seg: seg || "home", id: rest.join("/") || null };
}

function currentRoot() {
  return document.querySelector(".app-shell");
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = theme === "dark" ? "☀" : "◐";
}

function renderNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const due = dueWords(ALL_WORDS).length;
  clear(nav);
  for (const group of NAV) {
    if (group.section) nav.append(h("div", { class: "nav-section" }, t(group.section)));
    for (const item of group.items) {
      nav.append(
        h("a", {
          class: "nav-link" + (item.route === currentRoute ? " active" : ""),
          href: item.href,
          "aria-current": item.route === currentRoute ? "page" : null
        },
          h("span", { class: "ico" }, item.icon),
          h("span", {}, t(item.label)),
          item.badge === "due" && due > 0 ? h("span", { class: "count" }, String(due)) : null
        )
      );
    }
  }
}

function syncStaticText() {
  for (const el of document.querySelectorAll("[data-i18n]")) {
    el.textContent = t(el.dataset.i18n);
  }
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = getLang() === "el" ? "ΕΛ" : "EN";
}

async function render() {
  stopSpeaking();
  const { seg, id } = parseHash();
  const route = VIEWS[seg] ? seg : "home";
  currentRoute = route;

  syncStaticText();
  renderNav();

  const title = document.getElementById("topbarTitle");
  if (title) title.textContent = t(TITLES[route]);
  document.title = `${t(TITLES[route])} · ${t("app.title")}`;

  const main = document.getElementById("view");
  if (!main) return;
  main.innerHTML = "";
  main.setAttribute("aria-busy", "true");
  main.append(h("div", { class: "muted small", style: { padding: "2rem 0" } }, "…"));

  try {
    const node = await VIEWS[route]({ id, navigate: (href) => { location.hash = href.replace(/^#/, ""); } });
    mount(main, node);
  } catch (err) {
    console.error(err);
    mount(main,
      h("div", { class: "empty" },
        h("div", { class: "e-ico" }, "⚠️"),
        h("h2", {}, t("toast.error")),
        h("p", { class: "muted" }, String(err?.message || err)),
        h("a", { class: "btn", href: "#/" }, t("common.back"))
      )
    );
  } finally {
    main.removeAttribute("aria-busy");
  }

  currentRoot()?.classList.remove("nav-open");
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}


/* ------------------------------------------------------------------ */
/* PWA: service worker, updates, offline notices                       */
/* ------------------------------------------------------------------ */

function setupServiceWorker() {
  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;

  (async () => {
    try {
      const reg = await navigator.serviceWorker.register(new URL("../sw.js", import.meta.url), {
        updateViaCache: "none"
      });
      // GitHub Pages caches aggressively; ask for an update on every load.
      reg.update().catch(() => {});
      let reloading = false;

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (reloading) location.reload();
      });

      const showUpdateBanner = () => {
        if (document.querySelector(".update-banner")) return;
        const bar = h("div", { class: "update-banner", role: "status" },
          h("span", { style: { flex: "1 1 200px" } }, t("pwa.update")),
          h("button", {
            class: "btn btn-primary",
            onclick: () => {
              reloading = true;
              reg.waiting?.postMessage({ type: "SKIP_WAITING" });
              setTimeout(() => { if (reloading) location.reload(); }, 1500);
            }
          }, t("pwa.reload")),
          h("button", { class: "btn btn-ghost", onclick: () => bar.remove() }, t("pwa.later"))
        );
        document.body.append(bar);
      };

      if (reg.waiting && navigator.serviceWorker.controller) showUpdateBanner();
      reg.addEventListener("updatefound", () => {
        const worker = reg.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) showUpdateBanner();
        });
      });
    } catch (err) {
      console.warn("Service worker registration failed:", err);
    }
  })();
}

function setupConnectivityNotices() {
  window.addEventListener("offline", () => toast(t("pwa.offline")));
  window.addEventListener("online", () => toast(t("pwa.online")));
}

function boot() {
  const settings = getSettings();
  setLang(settings.lang);
  applyTheme(settings.theme);

  document.getElementById("langBtn")?.addEventListener("click", () => {
    const next = getLang() === "el" ? "en" : "el";
    saveSettings({ lang: next });
    setLang(next);
    render();
  });

  document.getElementById("themeBtn")?.addEventListener("click", () => {
    const next = getSettings().theme === "dark" ? "light" : "dark";
    saveSettings({ theme: next });
    applyTheme(next);
  });

  document.getElementById("menuBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    currentRoot()?.classList.toggle("nav-open");
  });

  document.addEventListener("click", (e) => {
    const root = currentRoot();
    if (!root?.classList.contains("nav-open")) return;
    if (e.target.closest(".sidebar") || e.target.closest("#menuBtn")) return;
    root.classList.remove("nav-open");
  });

  window.addEventListener("hashchange", render);
  watchInstallPrompt();
  setupServiceWorker();
  setupConnectivityNotices();
  onChange(() => {
    renderNav();
  });

  if (!location.hash) location.replace("#/");
  render();
}

boot();
