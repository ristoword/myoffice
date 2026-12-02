# MyOffice – gestione semplificata dell'ufficio

App web (IT / NL / EN) per la gestione dell'ufficio. I dati restano nel browser dell'utente
(localStorage + IndexedDB per foto/PDF); backup JSON dalle Impostazioni.

**Cassetti:** acquisti, bolle ricevute, prezzi di acquisto/listino, spese generiche, spese varie ed eventuali,
spese personali, guadagno personale a giornata, bolla di accompagnamento, preventivi (dal listino, campi opzionali),
fatture con numerazione progressiva per anno, liquidazione IVA, IVA in ingresso, IVA da pagare, dipendenti, giornate,
buste paga IT/NL (detrazioni familiari, bonus, conguaglio, tabelle bianca/verde NL, parametri 2026 modificabili).

I calcoli di busta paga e IVA sono stime: non sostituiscono consulente del lavoro / commercialista.
Le fatture sono PDF stampabili, non XML per lo SDI.

## Avvio

```
npm start      # http://localhost:3000  (nessuna dipendenza, Node >= 20)
```

Su Railway basta collegare il repository: usa `npm start` e la variabile `PORT`.
