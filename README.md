# MyOffice – gestione semplificata dell'ufficio

App web (IT / NL / EN) per la gestione dell'ufficio. Dati per utente sul server (database su volume) con copia locale
nel browser per l'uso offline; backup JSON dalle Impostazioni.

**Cassetti:** acquisti, bolle ricevute, prezzi di acquisto/listino, spese generiche, spese varie ed eventuali,
spese personali, guadagno personale a giornata, bolla di accompagnamento, preventivi (dal listino, campi opzionali),
fatture con numerazione progressiva per anno, liquidazione IVA, IVA in ingresso, IVA da pagare, dipendenti, giornate,
buste paga IT/NL (detrazioni familiari, bonus, conguaglio, tabelle bianca/verde NL, parametri 2026 modificabili).

**Gestione clienti e documenti:** rubrica clienti/fornitori con storico e autocompilazione nei documenti; catena
preventivo → bolla → fattura con collegamenti in entrambe le direzioni; note di credito; ritenuta d'acconto, cassa
previdenziale, bollo e split payment; fattura elettronica in **XML FatturaPA** (scaricabile); fatture ricorrenti;
scadenzario con incassi (anche parziali) e pagamenti ai fornitori; promemoria (IVA, F24, contratti, scadenze personali);
magazzino con giacenze e scarico da bolla; ferie/permessi con saldo; logo (caricabile al primo avvio o in Impostazioni) e colore aziendale su tutti i documenti stampati;
esportazione CSV/Excel (acquisti, fatture, registri IVA, rubrica…); ricerca globale nei dati; annulla/ripeti
(ultime 30 operazioni); **accessi condivisi** (collaboratore o commercialista in sola lettura o con modifica) e
**registro delle modifiche** (chi, cosa, quando).

**Contratti di settore (buste paga):** ogni dipendente si collega a un settore – 🇮🇹 Commercio (CCNL Terziario),
Horeca (CCNL Pubblici esercizi FIPE), Edilizia operai / impiegati (CCNL Edilizia industria); 🇳🇱 Bouw & Infra (bpfBOUW),
Horeca (PH&C), Detailhandel. Il settore imposta mensilità, divisore orario, maggiorazione straordinari, minimi per
livello con avviso se la paga è sotto il minimo, accantonamento Cassa Edile 18,5% (operai edili), fondo pensione
olandese (quota dipendente e datore, franchise) e controllo del minimumloon (anche giovanile, con la data di nascita).
Valori 2026 da fonti pubbliche, modificabili in Impostazioni → Contratti di settore; INPS datore e INAIL dipendono
dalla posizione dell'azienda e vanno inseriti a mano. Minimi edili senza indennità territoriale della provincia.

I calcoli di busta paga e IVA sono stime: non sostituiscono consulente del lavoro / commercialista.
Il file XML della fattura elettronica **non viene trasmesso allo SDI** dall'app: va caricato sul portale
«Fatture e Corrispettivi» dell'Agenzia delle Entrate o inviato tramite intermediario/provider; natura IVA, regime
fiscale, tipo ritenuta (causale A) e cassa (TC22) vanno verificati con il commercialista. Le scadenze fiscali sono indicative.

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
- Accessi condivisi: dalle Impostazioni il titolare dà accesso (sola lettura o modifica) a un altro account MyOffice; l'altro utente passa ai dati condivisi dal selettore account in alto. Le modifiche salvate sono registrate in `log.json` (ultime 800).
- Limiti noti: dati su file JSON (un solo processo); in caso di modifiche simultanee vince l'ultimo salvataggio (con avviso); «annulla» non ripristina gli allegati eliminati.

## App Android (Google Play)
- Pagine pubbliche richieste da Google: `/privacy` e `/elimina-account`; l'utente può cancellare l'account da Impostazioni.
- `ANDROID_CERT_SHA256` (impronte SHA-256 separate da virgola) pubblica `/.well-known/assetlinks.json`; `ANDROID_PACKAGE` (predefinito `com.gestionesemplificata.myoffice`).
