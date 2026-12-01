import { getSettings, saveSettings, exportAll, importAll, resetAll, noteExport } from "../store.js";
import { t } from "../i18n.js";
import { h, toast, download, modal, clear, canInstall, promptInstall, isStandalone } from "../ui.js";
import { testConnection } from "../ai.js";
import { pageHead } from "./common.js";

export function settingsView() {
  const s = getSettings();
  const keyInput = h("input", {
    type: "password",
    value: s.key || "",
    placeholder: "sk-…",
    autocomplete: "off",
    spellcheck: false
  });
  const modelInput = h("input", { type: "text", value: s.model || "", placeholder: "gpt-4o-mini" });
  const baseInput = h("input", { type: "text", value: s.baseUrl || "", placeholder: "https://api.openai.com/v1/chat/completions" });
  const providerSel = h("select", {},
    h("option", { value: "openai" }, "OpenAI / OpenAI-compatible"),
    h("option", { value: "anthropic" }, "Anthropic"),
    h("option", { value: "gemini" }, "Google Gemini")
  );
  providerSel.value = s.provider || "openai";

  const testOut = h("div", { class: "small", style: { marginTop: ".6rem" } });

  const providerDefaults = {
    openai: "gpt-4o-mini",
    anthropic: "claude-3-5-haiku-latest",
    gemini: "gemini-1.5-flash"
  };

  providerSel.addEventListener("change", () => {
    saveSettings({ provider: providerSel.value });
    if (!modelInput.value || Object.values(providerDefaults).includes(modelInput.value)) {
      modelInput.value = providerDefaults[providerSel.value];
      saveSettings({ model: modelInput.value });
    }
  });

  const saveAi = () => {
    saveSettings({
      provider: providerSel.value,
      key: keyInput.value.trim(),
      model: modelInput.value.trim(),
      baseUrl: baseInput.value.trim()
    });
    toast(t("toast.saved"));
  };

  const langButtons = h("div", { class: "btn-row" },
    ...[["en", "English"], ["el", "Ελληνικά"]].map(([code, label]) =>
      h("button", {
        class: "btn " + ((getSettings().lang === code) ? "btn-primary" : ""),
        onclick: () => {
          saveSettings({ lang: code });
          location.reload();
        }
      }, label)
    )
  );

  const themeButtons = h("div", { class: "btn-row" },
    ...["light", "dark"].map((theme) =>
      h("button", {
        class: "btn " + (getSettings().theme === theme ? "btn-primary" : ""),
        onclick: () => {
          saveSettings({ theme });
          document.documentElement.dataset.theme = theme;
          location.reload();
        }
      }, t(theme === "light" ? "settings.light" : "settings.dark"))
    )
  );

  const fileInput = h("input", {
    type: "file",
    accept: "application/json",
    style: { display: "none" },
    onchange: async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const obj = JSON.parse(await file.text());
        importAll(obj);
        toast(t("common.saved"));
        location.reload();
      } catch (err) {
        toast(String(err.message || err));
      }
    }
  });

  const version = document.querySelector('meta[name="b1-version"]')?.content || "1.2.0";
  const standalone = isStandalone();
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const installable = canInstall() && !standalone;
  const installBtn = h("button", {
    class: "btn btn-primary",
    style: { display: installable ? "inline-flex" : "none" },
    onclick: async () => {
      const accepted = await promptInstall();
      if (accepted) {
        installBtn.style.display = "none";
        toast(t("pwa.installed"));
      }
    }
  }, `↓ ${t("pwa.install")}`);

  const onlineBadge = h("span", { class: "badge" }, "");
  const offlineBadge = h("span", { class: "badge" }, t("pwa.notReady"));
  const refreshOnline = () => {
    onlineBadge.className = "badge " + (navigator.onLine ? "badge-ok" : "badge-warn");
    onlineBadge.textContent = navigator.onLine ? t("pwa.online") : t("pwa.offline");
  };
  const markOfflineReady = () => {
    offlineBadge.className = "badge badge-ok";
    offlineBadge.textContent = t("pwa.offlineReady");
  };
  refreshOnline();
  if (navigator.serviceWorker?.controller) markOfflineReady();
  else navigator.serviceWorker?.ready?.then(() => {
    if (document.contains(offlineBadge)) markOfflineReady();
  }).catch(() => {});

  const ac = new AbortController();
  window.addEventListener("online", refreshOnline, { signal: ac.signal });
  window.addEventListener("offline", refreshOnline, { signal: ac.signal });
  navigator.serviceWorker?.addEventListener?.("controllerchange", markOfflineReady, { signal: ac.signal });
  const detach = new MutationObserver(() => {
    if (!document.body.contains(onlineBadge)) {
      ac.abort();
      detach.disconnect();
    }
  });
  detach.observe(document.body, { childList: true, subtree: true });

  return h("div", {},
    pageHead({ eyebrow: t("nav.settings"), title: t("settings.title"), lead: t("settings.note") }),

    h("section", { class: "section card" },
      h("h2", {}, t("pwa.appSection")),
      h("div", { class: "install-status" },
        onlineBadge,
        offlineBadge,
        standalone ? h("span", { class: "badge badge-brand" }, t("pwa.installed")) : null,
        h("span", { class: "badge" }, `${t("pwa.version")} v${version}`)
      ),
      h("div", { class: "btn-row", style: { marginTop: ".8rem" } }, installBtn),
      h("p", { class: "muted small", style: { marginTop: ".6rem" } },
        installable ? t("pwa.installHint")
          : standalone ? t("pwa.installed")
          : isIOS ? t("pwa.iosHint")
          : t("pwa.installUnavailable")),
      h("p", { class: "muted small", style: { marginBottom: 0 } },
        `${t("pwa.storageNote")} ${t("pwa.storageOnly")}`)
    ),

    h("section", { class: "section card" },
      h("h2", {}, t("settings.interface")),
      h("label", { class: "field" }, h("span", {}, t("settings.lang")), langButtons),
      h("label", { class: "field" }, h("span", {}, t("settings.theme")), themeButtons)
    ),

    h("section", { class: "section card" },
      h("h2", {}, t("settings.ai")),
      h("p", { class: "muted small" }, t("settings.aiLead")),
      h("label", { class: "field" }, h("span", {}, t("settings.provider")), providerSel),
      h("label", { class: "field" }, h("span", {}, t("settings.key")), keyInput),
      h("label", { class: "field" }, h("span", {}, t("settings.model")), modelInput),
      h("label", { class: "field" }, h("span", {}, `${t("settings.baseUrl")} (${t("common.optional")})`), baseInput),
      h("div", { class: "btn-row" },
        h("button", { class: "btn btn-primary", onclick: saveAi }, t("common.save")),
        h("button", {
          class: "btn",
          onclick: async () => {
            saveAi();
            clear(testOut);
            testOut.append(h("span", { class: "muted" }, t("settings.testing")));
            try {
              const out = await testConnection(getSettings());
              clear(testOut);
              testOut.append(h("span", { class: "badge badge-ok" }, t("settings.testOk")), " ", h("span", { class: "muted" }, out.slice(0, 40)));
            } catch (err) {
              clear(testOut);
              testOut.append(h("span", { class: "badge badge-bad" }, t("settings.testFail").replace("{msg}", err.message || String(err))));
            }
          }
        }, t("settings.test")),
        h("button", {
          class: "btn btn-ghost",
          onclick: () => {
            keyInput.value = "";
            saveSettings({ key: "" });
            toast(t("toast.saved"));
          }
        }, t("settings.clearKey"))
      ),
      testOut
    ),

    h("section", { class: "section card" },
      h("h2", {}, t("settings.data")),
      h("p", { class: "muted small" }, t("settings.dataNote")),
      h("div", { class: "btn-row" },
        h("button", {
          class: "btn",
          onclick: () => {
            download(`b1-progress-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(exportAll(), null, 2));
            noteExport();
          }
        }, t("settings.export")),
        h("button", { class: "btn", onclick: () => fileInput.click() }, t("settings.import")),
        h("button", {
          class: "btn btn-danger",
          onclick: () => modal({
            title: t("progress.reset"),
            body: h("p", {}, t("progress.confirmReset")),
            actions: [
              { label: t("common.no") },
              { label: t("common.yes"), primary: true, onClick: () => { resetAll(); location.hash = "#/"; location.reload(); } }
            ]
          })
        }, t("common.reset"))
      ),
      fileInput
    ),

    h("section", { class: "section card" },
      h("h2", {}, t("settings.about")),
      h("p", { class: "muted" }, t("settings.aboutText"))
    )
  );
}
