# MyOffice – gestione semplificata dell'ufficio

App web (IT / NL / EN) per la gestione dell'ufficio. I dati restano nel browser dell'utente
(localStorage + IndexedDB per foto/PDF); backup JSON dalle Impostazioni.

**Cassetti:** acquisti, bolle ricevute, prezzi di acquisto/listino, spese generiche, spese varie ed eventuali,
spese personali, guadagno personale a giornata, bolla di accompagnamento, preventivi (dal listino, campi opzionali),
fatture con numerazione progressiva per anno, liquidazione IVA, IVA in ingresso, IVA da pagare, dipendenti, giornate,
buste paga IT/NL (detrazioni familiari, bonus, conguaglio, tabelle bianca/verde NL, parametri 2026 modificabili).

I calcoli di busta paga e IVA sono stime: non sostituiscono consulente del lavoro / commercialista.
Le fatture sono PDF stampabili, non XML per lo SDI.

## Installazione come app (PWA)

- **Computer (Chrome/Edge):** icona *Installa* nella barra degli indirizzi oppure il pulsante *Installa app* in alto.
- **Android:** menu del browser → *Installa app*.
- **iPhone/iPad:** Safari → Condividi → *Aggiungi alla schermata Home*.

Dopo la prima apertura funziona anche **senza connessione**. Layout adattivo per telefono, tablet e computer.

## Avvio

```
npm start      # http://localhost:3000  (nessuna dipendenza, Node >= 20)
```

Su Railway basta collegare il repository: usa `npm start` e la variabile `PORT`.


## Account e database (server)
- Registrazione/accesso con email + password (scrypt, sessione in cookie HttpOnly). I dati di ogni utente (JSON + allegati) sono salvati su disco in `DATA_DIR`.
- Su Railway: crea un **Volume** sul servizio e montalo su `/data` (la variabile `RAILWAY_VOLUME_MOUNT_PATH` viene letta in automatico; in alternativa imposta `DATA_DIR`).
- `ALLOW_REGISTRATION=0` chiude le nuove registrazioni.
- `ADMIN_EMAILS` (separate da virgola): chi ha quell'email vede il pannello 🛠 Admin (elenco utenti, ripristino password con password temporanea, eliminazione account). `ADMIN_RESET_PASSWORD`: reimposta la password dell'admin all'avvio (poi rimuovila).
