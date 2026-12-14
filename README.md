# Cosa cucino oggi? — come metterlo online e collegarlo a Google Calendar

Il sito diventa un'app vera sul telefono della mamma: icona sulla schermata Home, si apre a tutto schermo, funziona anche senza internet e si collega al suo Google Calendar.

## Cosa c'è nel pacchetto

| File | A cosa serve |
|---|---|
| `index.html` | Il sito, tutto in un file |
| `manifest.webmanifest` | Dice al telefono nome, icona e colori dell'app |
| `sw.js` | Fa funzionare l'app senza internet e la aggiorna da sola |
| `icons/` | L'icona dell'app in varie misure |
| `README.md` | Queste istruzioni |

---

## Passo 1 — Metterlo online con GitHub Pages (gratis, 5 minuti)

**Dal sito di GitHub (il modo più semplice)**

1. Su github.com crea un repository nuovo, per esempio `cucina`. Deve essere **pubblico**: con l'account gratuito GitHub Pages funziona solo così.
2. Nel repository tocca **Add file → Upload files** e trascina **tutto il contenuto** della cartella del pacchetto (non la cartella stessa): `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` e la cartella `icons`. Poi **Commit changes**.
3. Vai in **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, e tocca **Save**.
4. Aspetta 1-2 minuti. Il sito sarà su:
   `https://TUONOME.github.io/cucina/`

**Oppure da VS Code con git**

```bash
cd cartella-del-pacchetto
git init
git add .
git commit -m "Cosa cucino oggi: prima versione"
git branch -M main
git remote add origin https://github.com/TUONOME/cucina.git
git push -u origin main
```
Poi attiva Pages come al punto 3.

> Nel repository c'è solo il codice. Ricette, medicine e tutto il resto della mamma restano **solo sul suo telefono**, non finiscono mai su GitHub.

---

## Passo 2 — Preparare Google Calendar (gratis, 10 minuti, una volta sola)

Serve per avere il "Client ID", il codice che permette al sito di chiedere il permesso a Google.

1. Vai su **console.cloud.google.com** e crea un progetto nuovo, per esempio `Cosa cucino oggi`.
2. Menu **API e servizi → Libreria**: cerca **Google Calendar API** e tocca **Abilita**.
3. Menu **Google Auth Platform** (a volte si chiama "Schermata consenso OAuth"):
   - **Branding**: nome dell'app `Cosa cucino oggi` e la tua email.
   - **Pubblico (Audience)**: tipo **Esterno**. In **Utenti di test** aggiungi l'**email Google della mamma** (e la tua, se vuoi provare).
   - **Accesso ai dati (Data access)**, facoltativo: aggiungi `.../auth/calendar.app.created` e `.../auth/calendar.events.readonly`.
4. Sempre in Google Auth Platform vai in **Client → Crea client**:
   - Tipo di applicazione: **Applicazione web**
   - **Origini JavaScript autorizzate**: `https://TUONOME.github.io`
     (solo questo: niente `/cucina`, niente barra finale)
   - Tocca **Crea** e **copia il Client ID** (finisce con `.apps.googleusercontent.com`).

> Le modifiche su Google possono metterci da 5 minuti a qualche ora prima di funzionare. Se il primo tentativo fallisce, riprova più tardi.

---

## Passo 3 — Inserire il Client ID

Hai due strade:

- **Nel codice (consigliato)**: apri `index.html`, cerca la riga
  ```js
  const GCLIENT="";
  ```
  e incolla il Client ID tra le virgolette:
  ```js
  const GCLIENT="123456-abc.apps.googleusercontent.com";
  ```
  Poi ricarica il file su GitHub. Così resta anche se la mamma ricomincia da capo.
- **Dal sito**: sul telefono della mamma, **Altro → Calendario**, incolla il Client ID e tocca **Salva**.

---

## Passo 4 — Installarlo sul telefono della mamma (Android)

1. Apri `https://TUONOME.github.io/cucina/` con **Chrome**.
2. Menu **⋮ → Installa app** (oppure "Aggiungi a schermata Home").
3. Da ora si apre dall'icona, a tutto schermo, come un'app.

## Passo 5 — Collegare Google Calendar

1. Nell'app: **Altro → Calendario → Collega Google Calendar**.
2. Scegli l'account Google della mamma.
3. Comparirà **"Google non ha verificato questa app"**: è normale per le app personali. Tocca **Avanzate → Vai a Cosa cucino oggi** e poi **Continua / Consenti**.
4. Fatto: in Google Calendar compare il calendario **"Cosa cucino oggi?"**, con menù, medicine e promemoria.

> Per sicurezza Google fa durare il permesso un'ora. Quando la mamma riapre l'app dopo un po', se serve basta toccare **Aggiorna adesso** e confermare.

---

## Quando modifichi il sito

1. Sostituisci `index.html` su GitHub.
2. In `sw.js` aumenta il numero di versione (`"v1"` → `"v2"`), così i telefoni scaricano la versione nuova.
3. Sul telefono l'aggiornamento arriva da solo la volta dopo che l'app viene aperta con internet.

I dati della mamma non si perdono con gli aggiornamenti. Ogni tanto conviene comunque un **backup** (Altro → Backup).

---

## Problemi comuni

| Messaggio | Cosa fare |
|---|---|
| "Qui Google non è raggiungibile" | Il sito è aperto nell'anteprima di Claude: usa quello su GitHub Pages |
| `origin_mismatch` | L'origine nel Client ID è sbagliata: deve essere esattamente `https://TUONOME.github.io` |
| `access_denied` o "Accesso bloccato" | L'email della mamma non è tra gli **Utenti di test** |
| La finestra di Google non si apre | Tocca di nuovo il pulsante: la prima volta il telefono a volte blocca la finestra |
| L'app non mostra le modifiche | Hai aumentato la versione in `sw.js`? Chiudi e riapri l'app due volte |

---

## Come funziona il codice (in breve)

**`manifest.webmanifest`** — la "carta d'identità" dell'app:
```json
"display": "standalone",   // si apre senza la barra del browser
"start_url": "./",         // pagina di partenza
"icons": [ ... ]           // l'icona per la schermata Home
```

**`sw.js`** — un piccolo programma che sta tra l'app e internet:
```js
// file del sito: prima internet (aggiornamenti subito), se manca usa la copia salvata
fetch(req).catch(() => caches.match(req))
// caratteri scritti a mano: copia salvata subito, aggiornata in sottofondo
// Google Calendar: mai salvato, sempre dal vivo
```

**In fondo a `index.html`** — la riga che attiva `sw.js`:
```js
navigator.serviceWorker.register("sw.js")
```

**In `index.html`, sezione Google Calendar**:
```js
const GCLIENT = "";   // il tuo Client ID
const GSCOPE = "...calendar.app.created ...calendar.events.readonly";
// app.created      → crea e gestisce SOLO il calendario "Cosa cucino oggi?"
// events.readonly  → legge gli impegni del giorno, senza poterli modificare
```
