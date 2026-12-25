/* Service worker: fa funzionare l'app anche senza internet.
   - Le pagine del sito: apre subito la copia salvata, senza aspettare internet,
     e intanto scarica quella nuova. Quando è pronta, il sito la apre da solo appena nessuno lo sta usando.
   - I caratteri delle scritte: sono dentro il sito, nella cartella fonts.
   - Google Calendar e l'accesso a Google: mai salvati, vanno sempre su internet.
   Quando cambi qualcosa nel sito, aumenta il numero di VERSIONE qui sotto,
   VER in index.html e n in versione.json: devono essere uguali. */
const VERSIONE = "v24";
const CACHE = "cosa-cucino-oggi-" + VERSIONE;
const FILE = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon-48.png"];
/* A parte: se la cartella fonts mancasse, il sito funziona lo stesso anche senza internet */
const CARATTERI = ["./fonts/atkinson-hyperlegible-400.woff2", "./fonts/atkinson-hyperlegible-700.woff2", "./fonts/caveat-700.woff2", "./fonts/kalam-700.woff2", "./fonts/merienda-800.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: "reload" }))).then(() => Promise.all(CARATTERI.map((f) => c.add(f).catch(() => {}))))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomi) => Promise.all(nomi.filter((n) => n.startsWith("cosa-cucino-oggi-") && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Calendar e accesso: sempre dal vivo
  if (url.hostname === "www.googleapis.com" || url.hostname === "accounts.google.com") return;

  // File del sito: subito la copia salvata, e intanto la si aggiorna per la prossima volta
  if (url.origin === self.location.origin) {
    const chiave = req.mode === "navigate" ? "./index.html" : url.origin + url.pathname;
    const rete = fetch(req.mode === "navigate" ? url.href : req, { cache: "no-cache" }).then(async (r) => {
      if (r.ok && !r.redirected) { const copia = r.clone(); const c = await caches.open(CACHE); await c.put(chiave, copia); }
      return r;
    });
    e.waitUntil(rete.catch(() => {}));
    e.respondWith(caches.open(CACHE).then((c) => c.match(chiave)).then((salvata) => salvata || rete).catch(() => Response.error()));
  }
});

/* Tocco su una notifica: apre (o riporta in primo piano) l'app sulla pagina delle medicine */
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
    for (const w of lista) if ("focus" in w) return w.focus();
    return self.clients.openWindow("./#medicine");
  }));
});
