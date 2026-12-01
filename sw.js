/* Service worker for the B1 trainer.
 * Network-first for same-origin GETs (fresh content when online), with a
 * precached app shell so the whole app keeps working offline.
 * Bump VERSION together with the version in index.html when releasing.
 */
const VERSION = "1.2.1";
const CACHE = `b1-greek-${VERSION}`;

const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./js/app.js",
  "./js/i18n.js",
  "./js/store.js",
  "./js/ui.js",
  "./js/ai.js",
  "./js/data/exam.js",
  "./js/data/topics.js",
  "./js/data/topics-a.js",
  "./js/data/topics-b.js",
  "./js/data/topics-c.js",
  "./js/data/scenes.js",
  "./js/data/pictures.js",
  "./js/data/writing.js",
  "./js/data/speaking.js",
  "./js/data/reading.js",
  "./js/data/reading-a.js",
  "./js/data/reading-b.js",
  "./js/data/listening.js",
  "./js/data/listening-a.js",
  "./js/data/listening-b.js",
  "./js/views/common.js",
  "./js/views/home.js",
  "./js/views/vocab.js",
  "./js/views/pictures.js",
  "./js/views/reading.js",
  "./js/views/listening.js",
  "./js/views/writing.js",
  "./js/views/speaking.js",
  "./js/views/exam.js",
  "./js/views/progress.js",
  "./js/views/settings.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

function cacheKey(request) {
  const url = new URL(request.url);
  url.search = "";
  return url.href;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigations: network first, app shell offline.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE);
          cache.put(cacheKey(request), response.clone());
        }
        return response;
      } catch {
        return (await caches.match("./index.html")) || (await caches.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Everything else: network first, fall back to the precached copy.
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE);
        cache.put(cacheKey(request), response.clone());
      }
      return response;
    } catch {
      const cached = await caches.match(cacheKey(request));
      if (cached) return cached;
      if (request.destination === "document") {
        return (await caches.match("./index.html")) || Response.error();
      }
      return Response.error();
    }
  })());
});
