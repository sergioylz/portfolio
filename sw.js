const CACHE_NAME = "mesa-de-luz-v7";
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/css/main.css",
  "/js/main.js",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/assets/icons/icon-192.png",
  "/assets/icons/icon-512.png",
  "/assets/fonts/RadioCanadaBig-500.woff2",
  "/assets/fonts/RadioCanadaBig-600.woff2",
  "/assets/fonts/RadioCanadaBig-700.woff2",
  "/assets/fonts/JetBrainsMono-400.woff2",
  "/assets/fonts/JetBrainsMono-500.woff2",
  "/assets/previews/adviento-ciberseguridad.png",
  "/assets/previews/encuadre-studio.png",
  "/assets/previews/chi-ol.png",
  "/assets/previews/creator-hub.png",
  "/assets/previews/musilingo.png",
  "/assets/previews/pulso.png",
  "/assets/previews/pylab.png",
  "/assets/previews/tankea.png",
  "/assets/previews/signa-lse.png",
  "/assets/previews/pwnfolio.png",
  "/assets/logos/adviento-ciberseguridad.svg",
  "/assets/logos/encuadre-studio.svg",
  "/assets/logos/chi-ol.svg",
  "/assets/logos/creator-hub.svg",
  "/assets/logos/musilingo.svg",
  "/assets/logos/pulso.svg",
  "/assets/logos/pylab.svg",
  "/assets/logos/tankea.ico",
  "/assets/logos/signa-lse.svg",
  "/assets/logos/pwnfolio.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML so new deployments appear immediately
  if (event.request.mode === "navigate" || event.request.headers.get("accept")?.includes("text/html")) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request).then((res) => res || caches.match("/index.html")))
    );
    return;
  }

  // Cache-first for static assets, fonts, and previews
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
