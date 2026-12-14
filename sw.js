/* Service worker: fa funzionare l'app anche senza internet.
   - Le pagine del sito: prima prova internet (così gli aggiornamenti arrivano subito),
     se non c'è connessione usa la copia salvata.
   - I caratteri di Google: usa la copia salvata e intanto la aggiorna.
   - Google Calendar e l'accesso a Google: mai salvati, vanno sempre su internet.
   Quando cambi qualcosa nel sito, aumenta il numero di VERSIONE qui sotto. */
const VERSIONE = "v1";
const CACHE = "cosa-cucino-oggi-" + VERSIONE;
const FILE = ["./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon-48.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE)).then(() => self.skipWaiting()));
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

  // Caratteri scritti a mano: copia salvata subito, aggiornata in sottofondo
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const salvata = await c.match(req);
      const nuova = fetch(req).then((r) => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => salvata);
      return salvata || nuova;
    }));
    return;
  }

  // File del sito: prima internet, poi la copia salvata
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then((r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); } return r; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./index.html")))
    );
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
