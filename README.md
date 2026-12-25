# Cosa cucino oggi? — come metterlo online e collegarlo a Google Calendar

Il sito diventa un'app vera sul telefono della mamma: icona sulla schermata Home, si apre a tutto schermo, funziona anche senza internet e si collega al suo Google Calendar.

## Cosa c'è nel pacchetto

| File | A cosa serve |
|---|---|
| `index.html` | Il sito, tutto in un file |
| `manifest.webmanifest` | Dice al telefono nome, icona e colori dell'app |
| `sw.js` | Fa funzionare l'app senza internet e la aggiorna da sola |
| `versione.json` | Dice all'app Android che c'è una versione nuova |
| `icons/` | L'icona dell'app in varie misure |
| `fonts/` | I caratteri delle scritte, così funzionano anche senza internet |
| `README.md` | Queste istruzioni |

---

## Passo 1 — Metterlo online con GitHub Pages (gratis, 5 minuti)

**Dal sito di GitHub (il modo più semplice)**

1. Su github.com crea un repository nuovo, per esempio `cucina`. Deve essere **pubblico**: con l'account gratuito GitHub Pages funziona solo così.
2. Nel repository tocca **Add file → Upload files** e trascina **tutto il contenuto** della cartella del pacchetto (non la cartella stessa): `index.html`, `manifest.webmanifest`, `sw.js`, `versione.json`, `README.md` e le cartelle `icons` e `fonts`. Poi **Commit changes**.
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
2. In `sw.js` aumenta il numero di versione (`"v24"` → `"v25"`). Aumenta allo stesso modo `VER` in `index.html` e `n` in `versione.json`: i tre numeri devono essere uguali.
3. Fatto: la prossima volta che la mamma apre il sito con internet, la versione nuova arriva da sola dopo qualche secondo.

I dati della mamma non si perdono con gli aggiornamenti. Ogni tanto conviene comunque un **backup** (Altro → Backup).

---

## Novità della versione 24

- **Cominciamo insieme:** quando l'app è vuota, quattro domande con figure grandi (scritte, allergie, piatti che si sanno già fare, avvisi). Alla fine in Casa c'è già cosa cucinare.
- **Oggi a pranzo / Oggi a cena:** in Casa il prossimo pasto è subito in alto. Un tocco porta ai piatti.
- **Casa più corta:** finché c'è il pranzo da fare, la cena resta in un riquadro piccolo.
- **Promemoria, Dispensa e numeri utili:** se c'è già qualcosa in elenco, il modulo sta dietro un tasto e l'elenco si vede subito.
- **Ultimi 7 giorni delle medicine:** tutti i giorni nello schermo, senza scorrere di lato.
- **Ascolta:** in Settimana legge il menù di oggi e domani, in Dispensa le cose da finire.

## Novità della versione 23

- **Aggiornamenti automatici.** Il sito passa da solo alla versione nuova: basta aprirlo con internet. Non lo fa mentre una finestra è aperta, un timer è attivo o c'è qualcosa scritto a metà.
- **Anche nell'app Android** (dalla 2.4): scarica le pagine nuove dal sito su GitHub, senza installare un nuovo APK. Se una versione nuova non parte, torna da sola a quella di prima.
- **Scheda "Ci sono novità!"** in Casa, la prima volta dopo un aggiornamento.
- **Riquadro "Aggiornamenti"** nella pagina Backup: mostra la versione e permette di controllare subito.

## Novità della versione 22

- **Meno da scorrere:** in cima a ogni pagina figura, frase e tasto Ascolta stanno su una riga sola.
- **Pranzo e cena più corti:** "Cambia" e "Ricetta" sono vicini, la × è in alto a destra del piatto.
- **Medicine e Promemoria:** prima le cose da fare, poi le impostazioni degli avvisi. Se gli avvisi sono spenti, o la sveglia ha un problema, in cima c'è una riga gialla che porta al punto giusto.
- **Ricette:** la ricerca è subito in alto. "Aggiungile tutte insieme" è in fondo alla lista.
- **Saluti delle feste:** Vigilia, Natale, Capodanno, Epifania, Pasqua, festa della mamma e altre.

## Novità della versione 21

- **Più leggero:** le parti chiuse (tabelle della dieta, menu, storico) si preparano solo quando si aprono.
- **Si apre subito:** il sito parte dalla copia salvata sul telefono, senza aspettare internet, e intanto si aggiorna.
- **Animazioni più corte:** sui telefoni lenti, o con il risparmio dati acceso, si spengono da sole.
- **Tasto Su:** nelle pagine lunghe riporta in cima.
- **La tua giornata:** il tasto "Presa" è largo e facile da toccare.
- **Tasto Settimana in Casa:** dice già il prossimo piatto.
- **Barra in basso:** "Settimana" si legge intera anche sui telefoni stretti.
- **Ultimi 14 giorni:** in Casa ora è un riquadro chiuso, si apre con un tocco.

## Novità della versione 20

- **Figure grandi:** ogni pagina ha un disegno e un colore, sempre gli stessi in Casa, nel menu, nella barra in basso e in cima alla pagina.
- **Casa:** la pagina Oggi ora si chiama Casa e ha sei tasti grandi con la figura. Si scelgono in Personalizza → Pagina Oggi (Casa).
- **Tasto Casa:** è in alto a sinistra in ogni pagina e riporta sempre all'inizio.
- **Ascolta:** legge ad alta voce la pagina: cosa comprare, quali medicine mancano, cosa si mangia.
- **Figure accanto alle parole:** prodotti, ingredienti, piatti e promemoria hanno la loro figura. Le medicine hanno alba, sole o luna secondo l'ora.
- **Meno cose nella Spesa:** i prezzi partono nascosti. Si riaccendono con "Mostra i prezzi accanto ai prodotti".
- **Per tornare a prima:** Personalizza → Aspetto → togli la spunta a "Figure grandi e parole semplici".

## Novità della versione 19

- **Caratteri dentro il sito:** le scritte sono giuste anche senza internet, e aprendo il sito il telefono non chiede più niente a Google Fonts.
- **Quando carichi su GitHub:** c'è una cartella nuova, `fonts`. Va caricata insieme a `icons`.

I caratteri (Atkinson Hyperlegible, Merienda, Kalam e Caveat) vengono da Google Fonts e sono gratuiti, con licenza SIL Open Font License 1.1: https://openfontlicense.org

## Novità della versione 18

- **Cucina passo per passo:** i passi seguono la grandezza delle scritte scelta in Personalizza.
- **Finestre:** i pulsanti in basso stanno su una riga e i titoli lunghi occupano meno spazio.
- **Telefono girato in orizzontale:** l'avviso delle medicine e la cucina passo per passo ci stanno nello schermo.

## Novità della versione 17

- **Testo grande:** nella Spesa il prezzo non copre più il nome del prodotto, in Medicine il pulsante non copre più il testo.
- **Prima apertura:** nella guida iniziale si sceglie subito la grandezza delle scritte.
- **Prezzi:** nella Spesa si possono nascondere, in "Che cosa metto nella lista".
- **Lista vuota:** spiega cosa fare e nasconde i pulsanti che non servono.

## Novità della versione 16

- **Corretto:** mentre si cucina e quando suona la sveglia, alcuni pulsanti erano bianchi su chiaro e non si leggevano.
- **Lista della spesa:** la lista è subito in alto. Impostazioni e liste salvate stanno sotto.
- **Oggi:** pranzo e cena vengono prima di "Scrivi qui e ci penso io".
- **Tempi:** oltre un'ora si legge "3 ore e 20 min", non più "200 min".
- **Avvisi in basso:** si chiudono toccandoli.
- **Aggiungi un piatto:** ogni piatto ha la sua icona e il tempo.

## Novità della versione 15

Grafica rifatta, contenuti e dati uguali a prima.

- **Intestazione:** piastrelle di maiolica più grandi, e il titolo della pagina scritto una volta sola.
- **Piatti:** ogni tipo (pasta, riso, carne, pesce, uova, verdure…) ha la sua icona, con il colore della portata.
- **Riquadri:** più puliti, senza bordi e ombre. Il pulsante pieno è quello principale, gli altri sono chiari.
- **Settimana:** i pasti da decidere stanno su una riga sola, così si scorre meno.
- **Scrittura dei piatti:** in Personalizza → Aspetto si sceglie tra Pennello, A mano (quella di prima) e Semplice.

## Novità della versione 14

- **Dieta Mozzi completa:** la tabella passa da 200 a 350 alimenti, con erbe, tisane, oli, spezie, bevande, selvaggina e pesci meno comuni.
- **Consigli per ogni gruppo:** colazioni, una settimana di esempio, dimagrire, sport, carattere, punti deboli.
- **26 disturbi:** che cosa evitare, che cosa preferire e quali erbe, secondo Mozzi. Si cercano per nome.
- **Regole complete:** abbinamenti sì e no, giornata tipo, al posto di pane e pasta, salse, come si comincia, a che cosa servono 30 erbe.
- **15 idee nuove di piatti** senza glutine: pane di quinoa e di piselli, polenta di miglio, castagnaccio e altre.

## Novità della versione 13

- **Dieta Mozzi e gruppi (pagina nuova):** scrivi ogni persona con il suo gruppo sanguigno (0, A, B, AB). La pagina mostra i piatti del ricettario adatti a tutti o a una persona sola, quelli che vanno bene cambiando un ingrediente, e idee nuove da aggiungere.
- **Tabella degli alimenti:** per ogni gruppo dice Consigliato, Va bene, Evita, Dipende o Non so. Se nel libro è diverso, tocca l'alimento e correggilo. Ogni persona può avere le sue eccezioni.
- **Quanto deve contare:** "Solo le scritte", "Un po'" o "Molto". Vale per Oggi, Settimana, Idee nuove e Menù delle feste. Le allergie contano sempre di più.
- **In ogni ricetta:** per chi va bene, per chi no e perché, come cambiarla, e gli abbinamenti che la dieta sconsiglia.
- **17 idee nuove** senza grano, latticini e pomodoro.
- **Non è un consiglio medico:** gli studi non hanno trovato prove che questa dieta funzioni. Le tabelle vengono da un sito che riassume il libro, non dal libro.
- **Non la volete?** In Personalizza togli la spunta alla pagina: spariscono anche tutte le scritte sui piatti.

## Novità della versione 12

- **Oggi più corta:** medicine e promemoria sono in cima, compare un solo suggerimento alla volta, e un pasto già passato o già segnato occupa poche righe ("Vedi o cambia" lo riapre).
- **Settimana:** i giorni si vedono prima. "Altre azioni" e i giorni passati si aprono con un tocco.
- **Personalizza:** divisa in capitoli da aprire.
- **"Scrivi qui e ci penso io" cerca anche:** ricette, medicine, visite, numeri, dispensa e pagine.
- **Leggi ad alta voce** nella modalità cucina: legge ogni passo da sola. Serve la voce italiana sul telefono; nell'app c'è dalla versione 1.5.

---

## Novità della versione 11

- **Scrivi qui e ci penso io** (in Oggi): si scrive una frase, per esempio "domani alle 10 dottore" o "latte, uova", e il sito propone promemoria, spesa o cose da fare.
- **Dispensa e freezer** (pagina nuova): cosa c'è in casa, entro quando usarlo, cosa cucinare con quello che c'è. Nella spesa compare "Ne hai in freezer".
- **Visite e numeri utili** (pagina nuova): appuntamenti con avvisi, cosa portare e chiedere, chiamata con un tocco, scheda per il medico.
- **Solo nell'app Android 1.4:** tre widget per la schermata Home (giornata, menù, spesa), scorciatoie tenendo premuta l'icona, copia automatica ogni settimana in Download.

---

## Novità della versione 10

- **Menù delle feste** (pagina nuova, in Altro): si sceglie l'occasione, quanti siete e cosa evitare. Il sito propone i piatti, avvisa se uno contiene un allergene segnato, calcola dosi e spesa per gli invitati e fa la tabella "Cosa fare e quando", con gli avvisi.
- La festa prende il posto del pranzo o della cena di quel giorno in Oggi, Settimana, spesa e calendario.
- Le feste passate si possono rifare l'anno dopo con "Rifallo".

---

## Novità della versione 9

- **La tua giornata** in Oggi: medicine da prendere, promemoria di oggi e di domani, con "Presa" e "Fatto" a portata di dito. Sotto ogni pasto c'è l'ora in cui iniziare a cucinare.
- **Quanti siete a tavola** (Famiglia): ricette e spesa usano le dosi giuste.
- **Ho finito la spesa**: toglie le cose prese e tiene il conto di quanto si spende. La settimana dopo gli ingredienti tornano in lista da soli.
- **Cose che hai sempre in casa** (Spesa): olio, sale e simili non finiscono in lista.
- **Medicine "Solo quando serve"**: si segna l'ora in cui sono state prese, senza sveglia.
- **Promemoria** ogni mese e ogni anno, anche con avviso il giorno prima, e si possono modificare.
- **Settimana**: copia la settimana prima, manda il menù, tocca un piatto per aprire la ricetta.
- **Ricettario**: filtri "Veloci", "Non le fai da tanto", "Da provare"; la ricerca non guarda gli accenti; "Mettila in un giorno" dalla ricetta.
- **Modalità cucina**: ingredienti da spuntare e timer a scelta in ogni passo.
- **Personalizza → Pagina Oggi**: si scelgono i riquadri da vedere.

---

## Novità della versione 8

- **Scorte delle medicine** (facoltativo): Medicine → Modifica → *Conta quante ne restano*. Ogni "presa" le scala e un avviso compare prima che finiscano. I giorni di anticipo si scelgono per ogni medicina.
- **Riepilogo per il medico**: Medicine → *Manda il riepilogo*. È un testo con orari e prese segnate negli ultimi 30 giorni.
- **Note sulle ricette**: per esempio "la prossima volta meno sale". Si rivedono aprendo la ricetta e al primo passo della modalità cucina.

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
// file del sito: subito la copia salvata, e intanto si scarica quella nuova per la volta dopo
cache.match(chiave).then((salvata) => salvata || rete)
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

---

## Novità della versione 2 (dicembre 2026)

**Aggiungere le ricette vere della mamma senza metterle nel codice pubblico**

1. Scrivi le ricette in un messaggio (WhatsApp, email, un file `.txt`) in questo modo:
   ```
   Nome: Lasagne della nonna
   Portata: primo
   Minuti: 120
   Persone: 6
   Allergeni: glutine, latte, uova
   Ingredienti:
   - Sfoglia: 500 g
   - Ragù: 1 kg
   Procedimento:
   1. Prepara il ragù.
   2. Alterna sfoglia, ragù e besciamella.
   ---
   Nome: La ricetta dopo
   ```
   Serve solo `Nome`. Tra una ricetta e l'altra una riga con `---`. Se mancano tipo o allergeni, l'app li indovina dagli ingredienti (e lo dice, così si controllano).
2. Sul telefono: **Ricettario → "Hai ricevuto delle ricette? Aggiungile tutte insieme"**, incolla il testo (o scegli il file).
3. L'app mostra cosa ha capito prima di aggiungere. Le ricette si **sommano**: non cancella niente e salta quelle con lo stesso nome.

Il contrario funziona uguale: **Backup → Solo le ricette → Scarica / Copia** produce lo stesso formato, e in ogni ricetta c'è **Manda la ricetta** per condividerla.

**Calendario senza doppioni (Samsung Calendario)**

- La prima volta: **Altro → Calendario → Metti tutto nel calendario**, apri il file, scegli **Calendario → Salva**.
- Le volte dopo il pulsante diventa **Metti le novità nel calendario (N)**: nel file c'è solo quello che non è ancora stato messo, quindi niente doppioni.
- Se la mamma cancella gli eventi dal telefono: **Ho cancellato tutto dal calendario**, e la volta dopo si rimette tutto.
- Con le caselle in alto si può mettere anche **solo il menù**.

**Correzioni**

- Se il sito resta aperto dopo mezzanotte, la pagina passa da sola al giorno nuovo.
- Se il telefono non riesce più a salvare (memoria piena) compare un avviso; l'app chiede anche al telefono di non cancellare i suoi dati per fare spazio.
- Le medicine a cicli senza data di inizio non mostrano più "giorno NaN".
- Un backup con impostazioni rovinate (pasti o portate vuoti) non blocca più la pagina Oggi.
- Il passaggio animato tra Cucina / Salute / Agenda non può più restare bloccato sulla pagina vecchia.
- Il file del calendario spezza le righe lunghe contando le lettere accentate (prima alcuni calendari potevano rifiutarlo).
- Nella pagina Calendario il file viene prima e Google Calendar è in fondo, facoltativo.

## Novità della versione 3 (dicembre 2026)

- **Timer nella modalità cucina.** Se un passo dice "cuoci 10 minuti", "per tre ore" o "riposare mezz'ora", sotto compare il pulsante "Timer 10 minuti". Quando il tempo finisce il telefono suona e vibra. Si possono tenere più timer insieme, e restano visibili in alto anche fuori dalla ricetta, con "+1" e "Ferma". Nell'app Android arriva anche l'avviso del telefono, pure a schermo spento.
- **Cerca con quello che hai in casa.** Nel Ricettario scrivi "uova zucchine" e vedi solo i piatti che hanno tutti e due gli ingredienti.
- **Manda la lista della spesa** con WhatsApp, email o messaggi, dal menu Condividi del telefono.
- Nella modalità cucina lo schermo resta acceso anche dopo che sei passata a un'altra app e sei tornata.

## Novità della versione 4 (dicembre 2026)

- **Annulla.** Dopo aver eliminato una ricetta, una medicina, un promemoria, una lista o svuotato la settimana, per 9 secondi compare "Annulla" e torna tutto com'era.
- **Testo "Grande" e "Molto grande".** Le finestre e la pagina Settimana non escono più dallo schermo (prima sparivano le quantità degli ingredienti e parte del pulsante Chiudi).
- **Si legge meglio.** Colori con più contrasto, scritte piccole ingrandite, caselle del menu più facili da toccare.
- **Timer.** Riconosce anche "un quarto d'ora", "tre quarti d'ora", "due ore e mezza". Se chiudi la pagina e la riapri, il timer c'è ancora. Nell'app chiede da solo il permesso per gli avvisi.
- **Internet lento.** Dopo 4 secondi il sito apre la copia salvata invece di restare in attesa.

## Novità dell'app Android (dicembre 2026)

- **Sveglia delle medicine**, solo nell'app Android: suona finché non si risponde. Nel sito aperto dal browser non cambia niente.
