/* MyOffice – traduzioni IT / NL / EN.
   L'app genera i testi in italiano; questo modulo li traduce nel DOM (e nei documenti stampati). */
(function(){
const RAW=`
Home|Home|Home
Archivi|Archieven|Archives
Documenti emessi|Uitgegeven documenten|Issued documents
IVA|BTW|VAT
Personale|Personeel|Staff
Sistema|Systeem|System
Acquisti|Inkopen|Purchases
Acquisto|Inkoop|Purchase
Bolle ricevute|Ontvangen leveringsbonnen|Received delivery notes
Prezzi acquisto / Listino|Inkoopprijzen / Prijslijst|Purchase prices / Price list
Spese generiche|Algemene kosten|General expenses
Spesa generica|Algemene kosten|General expense
Spese varie ed eventuali|Diverse en onvoorziene kosten|Miscellaneous expenses
Spese personali|Persoonlijke uitgaven|Personal expenses
Guadagno personale a giornata|Persoonlijke dagverdienste|Personal daily earnings
Bolla di accompagnamento|Vrachtbrief|Delivery note
Preventivi|Offertes|Quotes
Fatture|Facturen|Invoices
Liquidazione IVA|BTW-afrekening|VAT settlement
IVA pagata in ingresso|Betaalde voorbelasting|Input VAT paid
IVA da pagare (emesse)|Af te dragen BTW (uitgegeven)|VAT payable (issued)
Dipendenti e contratti|Werknemers en contracten|Employees and contracts
Giornate dipendenti|Werkdagen werknemers|Employee days
Buste paga|Loonstroken|Payslips
Impostazioni / Backup|Instellingen / Back-up|Settings / Backup
Impostazioni|Instellingen|Settings
Archivio acquisti|Inkoopadministratie|Purchase archive
Archivio bolle (ricevute)|Archief leveringsbonnen (ontvangen)|Delivery notes archive (received)
Prezzi di acquisto e listino|Inkoopprijzen en prijslijst|Purchase prices and price list
Emissione bolla di accompagnamento|Vrachtbrief opstellen|Issue delivery note
Emissione preventivi|Offertes opstellen|Issue quotes
Emissione fatture|Facturen opstellen|Issue invoices
Emissione busta paga|Loonstrook opstellen|Issue payslip
Data|Datum|Date
Fornitore|Leverancier|Supplier
N° documento|Documentnr.|Document no.
N° doc|Doc.nr.|Doc. no.
Descrizione|Omschrijving|Description
Categoria|Categorie|Category
Imponibile €|Netto bedrag €|Taxable amount €
Imponibile|Netto|Taxable
Aliquota IVA|BTW-tarief|VAT rate
Pagamento|Betaling|Payment
Da pagare|Te betalen|To pay
Pagato|Betaald|Paid
N° bolla / DDT|Bonnummer / DDT|Delivery note no.
Note / merce|Opmerkingen / goederen|Notes / goods
Articolo|Artikel|Item
Codice|Code|Code
Unità|Eenheid|Unit
Da bolla|Van bon|From delivery note
Data prezzo|Prijsdatum|Price date
Prezzo acquisto €|Inkoopprijs €|Purchase price €
Ricarico %|Opslag %|Markup %
Prezzo vendita € (vuoto=calcolato)|Verkoopprijs € (leeg = berekend)|Sale price € (empty = calculated)
IVA vendita|BTW verkoop|Sales VAT
0% / esente|0% / vrijgesteld|0% / exempt
Categoria (affitto, utenze…)|Categorie (huur, nutsvoorzieningen…)|Category (rent, utilities…)
IVA detraibile %|Aftrekbare BTW %|Deductible VAT %
Importo €|Bedrag €|Amount €
Importo|Bedrag|Amount
Note|Opmerkingen|Notes
Giorno|Dag|Day
Lavoro / cliente|Werk / klant|Job / customer
Incasso del giorno €|Dagopbrengst €|Daily takings €
Costi del giorno €|Dagkosten €|Daily costs €
Incasso|Opbrengst|Takings
Costi|Kosten|Costs
Acquisto|Inkoop|Purchase
Vendita|Verkoop|Sale
Totale|Totaal|Total
File|Bestand|File
+ Nuovo|+ Nieuw|+ New
Cerca…|Zoeken…|Search…
voci|items|items
totale|totaal|total
Cassetto vuoto.|Deze lade is leeg.|This drawer is empty.
Modifica|Bewerken|Edit
apri|openen|open
Eliminare la voce?|Dit item verwijderen?|Delete this item?
Salva|Opslaan|Save
Annulla|Annuleren|Cancel
Chiudi|Sluiten|Close
nuovo|nieuw|new
nuova|nieuw|new
modifica|bewerken|edit
Allega foto o file (PDF/immagine) – da fotocamera o archivio|Bijlage: foto of bestand (PDF/afbeelding) – camera of archief|Attach photo or file (PDF/image) – from camera or archive
già presente un allegato (caricane un altro per sostituirlo)|er is al een bijlage (upload een andere om te vervangen)|an attachment already exists (upload another to replace it)
Incolla più righe da bolla|Meerdere regels van een bon plakken|Paste several lines from a delivery note
Più righe da bolla|Meerdere regels van een bon|Several lines from a delivery note
Una riga per articolo:|Eén regel per artikel:|One line per item:
articolo ; prezzo acquisto ; ricarico % (facoltativo)|artikel ; inkoopprijs ; opslag % (optioneel)|item ; purchase price ; markup % (optional)
Es.|Bijv.|E.g.
Ricarico % predefinito|Standaard opslag %|Default markup %
Aggiungi al listino|Toevoegen aan prijslijst|Add to price list
Destinatario|Geadresseerde|Recipient
Indirizzo destinatario|Adres geadresseerde|Recipient address
Luogo di destinazione|Bestemming|Destination
Causale trasporto|Reden van transport|Transport reason
Vendita|Verkoop|Sale
Conto lavorazione|Loonwerk|Processing
Reso|Retour|Return
Conto visione|Ter inzage|On approval
Omaggio|Cadeau|Gift
Trasferimento|Verplaatsing|Transfer
Trasporto a cura|Vervoer door|Transport by
Mittente|Afzender|Sender
Vettore|Vervoerder|Carrier
N° colli|Aantal colli|No. of packages
Peso kg|Gewicht kg|Weight kg
Aspetto esteriore|Uiterlijk|Appearance
Cliente|Klant|Customer
Indirizzo / P.IVA|Adres / BTW-nr.|Address / VAT no.
Valido fino al|Geldig tot|Valid until
Condizioni pagamento|Betalingsvoorwaarden|Payment terms
Oggetto|Onderwerp|Subject
Oggetto:|Onderwerp:|Subject:
Indirizzo|Adres|Address
P.IVA / Cod. fiscale|BTW-nr. / Fiscaal nr.|VAT no. / Tax code
Codice SDI / PEC|SDI-code / PEC|SDI code / PEC
Scadenza|Vervaldatum|Due date
Modalità pagamento|Betaalwijze|Payment method
Stato|Status|Status
Emessa|Uitgegeven|Issued
Pagata|Betaald|Paid
Annullata|Geannuleerd|Cancelled
ANNULLATA|GEANNULEERD|CANCELLED
Righe|Regels|Lines
Q.tà|Aantal|Qty
UM|Eenh.|Unit
Prezzo|Prijs|Price
Prezzo €|Prijs €|Price €
Sc.%|Kort.%|Disc.%
Bollo|Zegel|Stamp duty
Marca da bollo|Zegel (bollo)|Stamp duty
operazioni esenti >|vrijgestelde handelingen >|exempt transactions >
TOTALE|TOTAAL|TOTAL
+ Riga|+ Regel|+ Line
Stampa|Afdrukken|Print
Apri|Openen|Open
→ Fattura|→ Factuur|→ Invoice
Nuova fattura|Nieuwe factuur|New invoice
Nuovo preventivo|Nieuwe offerte|New quote
Nuova bolla|Nieuwe vrachtbrief|New delivery note
Nessun documento emesso.|Geen documenten uitgegeven.|No documents issued.
Eliminare?|Verwijderen?|Delete?
Note:|Opmerkingen:|Notes:
Numerazione progressiva anno per anno|Doorlopende nummering per jaar|Sequential numbering year by year
Le fatture non si cancellano: si annullano.|Facturen worden niet verwijderd: ze worden geannuleerd.|Invoices are not deleted: they are cancelled.
– scrivi o scegli un articolo del listino prezzi caricato; non è obbligatorio|– typ of kies een artikel uit de prijslijst; niet verplicht|– type or pick an item from the loaded price list; optional
descrizione (o scegli dal listino)|omschrijving (of kies uit prijslijst)|description (or pick from price list)
Margine su costi noti|Marge op bekende kosten|Margin on known costs
Operazioni a IVA 0% / esenti: indicare il riferimento normativo (natura IVA) nelle note.|Handelingen met 0% BTW / vrijgesteld: vermeld de wettelijke grondslag in de opmerkingen.|0% VAT / exempt transactions: state the legal reference (VAT nature) in the notes.
Firma mittente|Handtekening afzender|Sender signature
Firma vettore|Handtekening vervoerder|Carrier signature
Firma destinatario|Handtekening geadresseerde|Recipient signature
FATTURA|FACTUUR|INVOICE
PREVENTIVO|OFFERTE|QUOTE
BOLLA DI ACCOMPAGNAMENTO|VRACHTBRIEF|DELIVERY NOTE
Fattura|Factuur|Invoice
Preventivo|Offerte|Quote
La tua azienda|Uw bedrijf|Your company
Accredito su IBAN|Overboeking naar IBAN|Credit to IBAN
N°|Nr.|No.
IVA – liquidazione|BTW – afrekening|VAT – settlement
IVA da pagare (fatture emesse)|Af te dragen BTW (uitgegeven facturen)|VAT payable (issued invoices)
IVA a debito (fatture emesse)|Verschuldigde BTW (uitgegeven facturen)|Output VAT (issued invoices)
IVA a credito (acquisti e spese)|Voorbelasting (inkopen en kosten)|Input VAT (purchases and expenses)
IVA da versare|Af te dragen BTW|VAT to pay
IVA a credito|BTW-tegoed|VAT credit
IVA a debito|Verschuldigde BTW|Output VAT
Già versata nel periodo|Reeds betaald in de periode|Already paid in the period
Residuo da versare|Nog te betalen|Remaining to pay
Versamenti registrati|Geregistreerde betalingen|Recorded payments
Nessun versamento.|Geen betalingen.|No payments.
Nota (F24, codice tributo 6001…)|Notitie (F24, belastingcode 6001…)|Note (F24, tax code 6001…)
Registra versamento|Betaling registreren|Record payment
Liquidazione indicativa su base data documento.|Indicatieve afrekening op basis van documentdatum.|Indicative settlement based on document date.
Scadenze IT: mensile entro il 16 del mese successivo; trimestrale entro il 16 del secondo mese dopo il trimestre (IV trim. entro il 16 marzo con dichiarazione annuale); contribuenti trimestrali: maggiorazione 1% (art. 7 DPR 542/1999).|Italiaanse termijnen: maandelijks vóór de 16e van de volgende maand; per kwartaal vóór de 16e van de tweede maand na het kwartaal (4e kwartaal vóór 16 maart met jaaraangifte); kwartaalbetalers: toeslag 1% (art. 7 DPR 542/1999).|Italian deadlines: monthly by the 16th of the following month; quarterly by the 16th of the second month after the quarter (Q4 by 16 March with the annual return); quarterly payers: 1% surcharge (art. 7 DPR 542/1999).
Verifica sempre con il commercialista.|Controleer altijd met uw boekhouder.|Always check with your accountant.
anno intero|heel jaar|full year
Totale IVA in ingresso (detraibile)|Totaal voorbelasting (aftrekbaar)|Total input VAT (deductible)
Origine|Herkomst|Source
Detraibile|Aftrekbaar|Deductible
Nessun acquisto nel periodo.|Geen inkopen in deze periode.|No purchases in this period.
Si alimenta da “Archivio acquisti” e “Spese generiche” (IVA detraibile % modificabile per ogni spesa).|Wordt gevoed door “Inkoopadministratie” en “Algemene kosten” (aftrekbare BTW % per uitgave aanpasbaar).|Fed by “Purchase archive” and “General expenses” (deductible VAT % editable per expense).
Le spese personali sono escluse.|Persoonlijke uitgaven zijn uitgesloten.|Personal expenses are excluded.
IVA sulle fatture emesse|BTW op uitgegeven facturen|VAT on issued invoices
Nessuna fattura nel periodo.|Geen facturen in deze periode.|No invoices in this period.
+ Nuovo dipendente|+ Nieuwe werknemer|+ New employee
Nome|Naam|Name
Paese|Land|Country
Contratto|Contract|Contract
Livello|Niveau|Level
Lordo|Bruto|Gross
/anno|/jaar|/year
/mese|/maand|/month
Nessun dipendente.|Geen werknemers.|No employees.
Eliminare il dipendente?|Werknemer verwijderen?|Delete this employee?
Dipendente|Werknemer|Employee
Nome e cognome|Voor- en achternaam|Full name
Cod. fiscale (IT) / BSN (NL)|Fiscaal nr. (IT) / BSN (NL)|Tax code (IT) / BSN (NL)
Paese contratto|Land van het contract|Contract country
Italia|Italië|Italy
Paesi Bassi|Nederland|Netherlands
CCNL / CAO applicato|Toegepaste CCNL / CAO|Applied CCNL / CAO
Livello / qualifica / functieschaal|Niveau / kwalificatie / functieschaal|Level / grade / function scale
Tipo contratto|Contractsoort|Contract type
Tempo indeterminato|Onbepaalde tijd|Permanent
Tempo determinato|Bepaalde tijd|Fixed-term
Apprendistato|Leerovereenkomst|Apprenticeship
Oproepkracht / a chiamata|Oproepkracht|On-call
Data assunzione|Datum indiensttreding|Hire date
Ore settimanali contratto|Contracturen per week|Contract hours per week
Lordo: annuo (IT) / mensile (NL) €|Bruto: per jaar (IT) / per maand (NL) €|Gross: annual (IT) / monthly (NL) €
Mensilità (IT: 12/13/14)|Maandsalarissen (IT: 12/13/14)|Monthly payments (IT: 12/13/14)
Giorni ferie annui|Vakantiedagen per jaar|Annual leave days
Addizionale comunale % (IT) – vuoto=standard|Gemeentelijke toeslag % (IT) – leeg = standaard|Municipal surcharge % (IT) – empty = standard
Contributo pensione dip. % (NL / previdenza compl. IT)|Pensioenbijdrage werknemer % (NL / aanvullend IT)|Employee pension % (NL / IT supplementary)
Coniuge a carico (IT)|Partner ten laste (IT)|Dependent spouse (IT)
Figli a carico ≥21 anni (IT)|Kinderen ≥21 jaar ten laste (IT)|Dependent children ≥21 (IT)
Altri familiari a carico (IT)|Andere gezinsleden ten laste (IT)|Other dependent relatives (IT)
Tabella loonheffing (NL)|Loonheffingstabel (NL)|Loonheffing table (NL)
Witte tabel (con heffingskortingen)|Witte tabel (met heffingskortingen)|White table (with tax credits)
Groene tabel (senza kortingen)|Groene tabel (zonder kortingen)|Green table (no tax credits)
Figlio <12 anni – IACK (NL)|Kind <12 jaar – IACK (NL)|Child <12 – IACK (NL)
Sì|Ja|Yes
No|Nee|No
Email|E-mail|Email
Compila feriali 8h|Werkdagen invullen (8u)|Fill weekdays (8h)
Inserisci prima un dipendente nel cassetto “Dipendenti e contratti”.|Voeg eerst een werknemer toe in de lade “Werknemers en contracten”.|First add an employee in the “Employees and contracts” drawer.
Dom|Zo|Sun
Lun|Ma|Mon
Mar|Di|Tue
Mer|Wo|Wed
Gio|Do|Thu
Ven|Vr|Fri
Sab|Za|Sat
Tipo|Soort|Type
Ore|Uren|Hours
Lavoro|Werk|Work
Straordinario|Overwerk|Overtime
Ferie|Vakantie|Holiday
Malattia|Ziekte|Sick leave
Permesso retribuito|Betaald verlof|Paid leave
Permesso non retribuito|Onbetaald verlof|Unpaid leave
Assente/festivo|Afwezig/feestdag|Absent/holiday
Ore lavorate|Gewerkte uren|Hours worked
Straordinari|Overuren|Overtime
Ferie (gg)|Vakantie (dagen)|Holiday (days)
Malattia (gg)|Ziekte (dagen)|Sick (days)
Permessi retr./non retr. (ore)|Verlof betaald/onbetaald (uren)|Leave paid/unpaid (hours)
Voce|Post|Item
Totale lordo|Totaal bruto|Total gross
NETTO|NETTO|NET
NETTO DA CORRISPONDERE|NETTO UIT TE BETALEN|NET PAYABLE
Netto in busta|Netto op loonstrook|Net on payslip
Opzioni del cedolino|Opties loonstrook|Payslip options
Mensilità aggiuntiva (13ª/14ª)|Extra maandsalaris (13e/14e)|Additional monthly pay (13th/14th)
Paga vakantiegeld maturato|Vakantiegeld uitbetalen|Pay accrued holiday allowance
Bonus / una tantum lordo €|Bonus / eenmalig bruto €|Bonus / one-off gross €
Conguaglio fiscale di fine anno|Fiscale jaarcorrectie|Year-end tax adjustment
Herrekening loonheffing jaar|Herrekening loonheffing jaar|Annual payroll tax recalculation
Emetti e archivia|Opstellen en archiveren|Issue and archive
Stampa anteprima|Voorbeeld afdrukken|Print preview
Informazioni azienda|Bedrijfsinformatie|Company information
Riferimenti contrattuali e normativi|Contractuele en wettelijke verwijzingen|Contractual and legal references
Buste emesse|Uitgegeven loonstroken|Issued payslips
Nessuna busta archiviata.|Geen loonstroken gearchiveerd.|No payslips archived.
Importante:|Belangrijk:|Important:
calcolo con le formule 2026|berekening met de formules van 2026|calculation using the 2026 formulas
IRPEF, detrazioni, cuneo fiscale, trattamento integrativo, conguaglio|IRPEF, aftrekposten, belastingwig, aanvullende vergoeding, jaarcorrectie|IRPEF, deductions, tax wedge, integration payment, year-end adjustment
tarieven, heffingskortingen, witte/groene tabel, bijzonder tarief, herrekening|tarieven, heffingskortingen, witte/groene tabel, bijzonder tarief, herrekening|rates, tax credits, white/green table, special rate, recalculation
I parametri sono modificabili in “Impostazioni”.|De parameters zijn aanpasbaar in “Instellingen”.|Parameters can be edited in “Settings”.
Il risultato è una stima professionale ma non sostituisce il cedolino ufficiale:|Het resultaat is een professionele schatting maar vervangt de officiële loonstrook niet:|The result is a professional estimate but does not replace the official payslip:
non sono gestiti addizionali per scaglioni comunali/regionali, detrazioni particolari, assegni al nucleo e più rapporti di lavoro.|gemeentelijke/regionale toeslagen per schijf, bijzondere aftrekposten, gezinstoelagen en meerdere dienstverbanden worden niet verwerkt.|municipal/regional surcharges by bracket, special deductions, family allowances and multiple jobs are not handled.
le tabelle ufficiali del Belastingdienst arrotondano a gradini e non gestiscono casi particolari (AOW, loonheffingskorting per più datori).|de officiële tabellen van de Belastingdienst ronden in stappen af en regelen bijzondere gevallen niet (AOW, loonheffingskorting bij meerdere werkgevers).|the official Belastingdienst tables round in steps and do not cover special cases (AOW, loonheffingskorting with several employers).
CEDOLINO PAGA|LOONSTROOK|PAYSLIP
LOONSTROOK|LOONSTROOK|PAYSLIP
Dati informativi|Informatieve gegevens|Informational data
Riferimenti|Verwijzingen|References
Assunzione:|Indiensttreding:|Hired:
h/sett.|u/week|h/week
livello|niveau|level
Documento generato da MyOffice con calcoli indicativi: verificare con consulente del lavoro / loonadministratie.|Document gegenereerd door MyOffice met indicatieve berekeningen: controleer met uw loonadministratie / arbeidsconsulent.|Document generated by MyOffice with indicative calculations: verify with your payroll consultant / loonadministratie.
Contratto:|Contract:|Contract:
Retribuzione ordinaria|Gewoon loon|Regular pay
Permesso non retribuito|Onbetaald verlof|Unpaid leave
Mensilità aggiuntiva|Extra maandsalaris|Additional monthly pay
Bonus / una tantum|Bonus / eenmalig|Bonus / one-off
Contributi INPS dipendente|INPS-bijdragen werknemer|Employee INPS contributions
Previdenza complementare|Aanvullend pensioen|Supplementary pension
IRPEF netta (stima annualizzata)|Netto IRPEF (geannualiseerde schatting)|Net IRPEF (annualised estimate)
Addizionali regionale+comunale (stima)|Regionale + gemeentelijke toeslagen (schatting)|Regional + municipal surcharges (estimate)
Trattamento integrativo / riduzione cuneo fiscale (non imponibile)|Aanvullende vergoeding / verlaging belastingwig (belastingvrij)|Integration payment / tax wedge reduction (non-taxable)
Conguaglio IRPEF anno|Jaarcorrectie IRPEF|Annual IRPEF adjustment
su|op|on
cedolini|loonstroken|payslips
Conguaglio addizionali|Correctie toeslagen|Surcharge adjustment
Conguaglio bonus / detrazioni cuneo fiscale|Correctie bonus / aftrek belastingwig|Adjustment bonus / tax wedge deductions
Imponibile fiscale del cedolino|Belastbaar loon van de loonstrook|Taxable income of the payslip
Detrazioni annue applicate (lavoro dip. + familiari)|Toegepaste jaarlijkse aftrekposten (loondienst + gezin)|Annual deductions applied (employment + family)
di cui detrazioni familiari a carico|waarvan gezinsaftrek|of which family deductions
TFR maturato nel mese|TFR opgebouwd in de maand|TFR accrued in the month
Contributi INPS a carico azienda (stima|INPS-bijdragen werkgever (schatting|Employer INPS contributions (estimate
Costo azienda stimato|Geschatte loonkosten werkgever|Estimated employer cost
Costo azienda stimato (senza pensione datore)|Geschatte loonkosten werkgever (zonder pensioen werkgever)|Estimated employer cost (excluding employer pension)
Bruto maandloon|Bruto maandloon|Gross monthly salary
Overwerk|Overwerk|Overtime
Onbetaald verlof|Onbetaald verlof|Unpaid leave
Uitbetaling vakantiegeld|Uitbetaling vakantiegeld|Holiday allowance payout
Bonus / eenmalig|Bonus / eenmalig|Bonus / one-off
Pensioenpremie werknemer|Pensioenpremie werknemer|Employee pension premium
Loonheffing|Loonheffing|Payroll tax
witte tabel (con heffingskortingen)|witte tabel (met heffingskortingen)|white table (with tax credits)
groene tabel (senza kortingen)|groene tabel (zonder kortingen)|green table (no tax credits)
Loonheffing bijzondere beloning (bijzonder tarief)|Loonheffing bijzondere beloning (bijzonder tarief)|Payroll tax on special remuneration (special rate)
Heffingskortingen applicate|Toegepaste heffingskortingen|Tax credits applied
su base annua|op jaarbasis|on an annual basis
Vakantiegeld maturato nel mese|Vakantiegeld opgebouwd in de maand|Holiday allowance accrued in the month
da pagare a maggio/giugno|uit te betalen in mei/juni|payable in May/June
Werkgeversheffing Zvw (stima|Werkgeversheffing Zvw (schatting|Employer Zvw levy (estimate
Premie WW/WIA datore (stima|Premie WW/WIA werkgever (schatting|Employer WW/WIA premium (estimate
Ragione sociale|Bedrijfsnaam|Company name
Codice fiscale / KvK|Fiscaal nr. / KvK|Tax code / KvK
Telefono|Telefoon|Phone
Impostazioni azienda e parametri|Bedrijfsinstellingen en parameters|Company settings and parameters
Dati azienda (compaiono su fatture, bolle, preventivi, buste)|Bedrijfsgegevens (verschijnen op facturen, vrachtbrieven, offertes, loonstroken)|Company details (appear on invoices, delivery notes, quotes, payslips)
Parametri fiscali e contributivi (aggiornali ogni anno)|Fiscale en premieparameters (jaarlijks bijwerken)|Tax and contribution parameters (update every year)
Salva impostazioni|Instellingen opslaan|Save settings
Backup|Back-up|Backup
Esporta backup (JSON + allegati)|Back-up exporteren (JSON + bijlagen)|Export backup (JSON + attachments)
Importa backup|Back-up importeren|Import backup
I dati sono salvati nel browser di questo computer. Fai un backup regolare.|De gegevens staan in de browser van deze computer. Maak regelmatig een back-up.|Data is stored in this computer's browser. Make regular backups.
Sostituire tutti i dati attuali?|Alle huidige gegevens vervangen?|Replace all current data?
Salvato|Opgeslagen|Saved
INPS dipendente %|INPS werknemer %|INPS employee %
IRPEF 1° scaglione %|IRPEF 1e schijf %|IRPEF 1st bracket %
1° scaglione fino a €|1e schijf tot €|1st bracket up to €
IRPEF 2° scaglione %|IRPEF 2e schijf %|IRPEF 2nd bracket %
2° scaglione fino a €|2e schijf tot €|2nd bracket up to €
IRPEF 3° scaglione %|IRPEF 3e schijf %|IRPEF 3rd bracket %
Addizionale regionale %|Regionale toeslag %|Regional surcharge %
Addizionale comunale % (standard)|Gemeentelijke toeslag % (standaard)|Municipal surcharge % (standard)
TFR %|TFR %|TFR %
INPS datore % (stima)|INPS werkgever % (schatting)|INPS employer % (estimate)
Maggiorazione straordinari %|Toeslag overwerk %|Overtime premium %
NL schijf 1 %|NL schijf 1 %|NL bracket 1 %
NL schijf 1 fino a €|NL schijf 1 tot €|NL bracket 1 up to €
NL schijf 2 %|NL schijf 2 %|NL bracket 2 %
NL schijf 2 fino a €|NL schijf 2 tot €|NL bracket 2 up to €
NL schijf 3 %|NL schijf 3 %|NL bracket 3 %
Algemene heffingskorting max €|Algemene heffingskorting max €|General tax credit max €
AHK inizio riduzione €|AHK begin afbouw €|AHK reduction starts €
AHK riduzione %|AHK afbouw %|AHK reduction %
Arbeidskorting 1ª fascia %|Arbeidskorting 1e deel %|Labour credit 1st band %
Arbeidskorting 1ª fascia fino a €|Arbeidskorting 1e deel tot €|Labour credit 1st band up to €
Arbeidskorting 2ª fascia %|Arbeidskorting 2e deel %|Labour credit 2nd band %
Arbeidskorting 2ª fascia fino a €|Arbeidskorting 2e deel tot €|Labour credit 2nd band up to €
Arbeidskorting base 2ª fascia €|Arbeidskorting basis 2e deel €|Labour credit base 2nd band €
Arbeidskorting max €|Arbeidskorting max €|Labour credit max €
Arbeidskorting inizio riduzione €|Arbeidskorting begin afbouw €|Labour credit reduction starts €
Arbeidskorting riduzione %|Arbeidskorting afbouw %|Labour credit reduction %
IACK max €|IACK max €|IACK max €
IACK soglia €|IACK drempel €|IACK threshold €
IACK %|IACK %|IACK %
Vakantiegeld %|Vakantiegeld %|Holiday allowance %
Zvw datore %|Zvw werkgever %|Zvw employer %
WW/WIA datore % (stima)|WW/WIA werkgever % (schatting)|WW/WIA employer % (estimate)
Marca da bollo €|Zegel (bollo) €|Stamp duty €
Soglia bollo €|Drempel zegel €|Stamp duty threshold €
Panoramica|Overzicht|Overview
Panoramica e andamento|Overzicht en verloop|Overview and trends
Fatturato|Omzet|Revenue
Costi (acquisti e spese)|Kosten (inkopen en uitgaven)|Costs (purchases and expenses)
Margine lordo|Brutomarge|Gross margin
Saldo IVA|BTW-saldo|VAT balance
Da incassare|Te ontvangen|Outstanding
Guadagno personale del mese|Persoonlijke verdienste deze maand|Personal earnings this month
Andamento mensile|Maandelijks verloop|Monthly trend
Azioni rapide|Snelle acties|Quick actions
+ Acquisto|+ Inkoop|+ Purchase
+ Spesa|+ Uitgave|+ Expense
+ Incasso giornata|+ Dagopbrengst|+ Daily takings
Scadenze|Vervaldata|Deadlines
Prossima liquidazione IVA entro il|Volgende BTW-afrekening vóór|Next VAT settlement by
Fatture scadute|Verlopen facturen|Overdue invoices
Fatture da incassare|Openstaande facturen|Unpaid invoices
Nessuna scadenza urgente.|Geen dringende vervaldata.|No urgent deadlines.
Ultime fatture|Laatste facturen|Latest invoices
Nessuna fattura ancora.|Nog geen facturen.|No invoices yet.
I tuoi cassetti|Uw laden|Your drawers
Benvenuto! Inizia dalle Impostazioni: inserisci i dati dell’azienda.|Welkom! Begin bij Instellingen: voer de bedrijfsgegevens in.|Welcome! Start with Settings: enter your company details.
Benvenuto|Welkom|Welcome
Apri il cassetto|Open de lade|Open drawer
Fatturato (imponibile)|Omzet (netto)|Revenue (net)
Oggi|Vandaag|Today
Questo mese|Deze maand|This month
Quest'anno|Dit jaar|This year
Media per giornata lavorata|Gemiddelde per gewerkte dag|Average per working day
Gennaio|Januari|January
Febbraio|Februari|February
Marzo|Maart|March
Aprile|April|April
Maggio|Mei|May
Giugno|Juni|June
Luglio|Juli|July
Agosto|Augustus|August
Settembre|September|September
Ottobre|Oktober|October
Novembre|November|November
Dicembre|December|December
Nessun file|Geen bestand|No file
Lingua|Taal|Language
Cerca nei cassetti…|Zoeken in laden…|Search drawers…
Menu|Menu|Menu
Gestione ufficio|Kantoorbeheer|Office management
Accedi|Inloggen|Sign in
Registrati|Registreren|Sign up
Crea account|Account aanmaken|Create account
Esci|Uitloggen|Sign out
Email del nuovo utente|E-mail van de nieuwe gebruiker|New user's email
➕ Crea utente|➕ Gebruiker aanmaken|➕ Create user
Account creato per|Account aangemaakt voor|Account created for
password temporanea|tijdelijk wachtwoord|temporary password
Comunicala all’utente: viene mostrata solo ora e al primo accesso dovrà sceglierne una nuova.|Geef het aan de gebruiker door: het wordt alleen nu getoond en bij de eerste login moet een nieuw wachtwoord worden gekozen.|Give it to the user: it is shown only now and at first login they must choose a new one.
Cambia password|Wachtwoord wijzigen|Change password
Imposta una nuova password|Stel een nieuw wachtwoord in|Set a new password
La tua password è stata reimpostata dall’amministratore: scegline una nuova.|Je wachtwoord is door de beheerder gereset: kies een nieuw wachtwoord.|Your password was reset by the administrator: choose a new one.
Password attuale|Huidig wachtwoord|Current password
Password attuale (quella temporanea)|Huidig wachtwoord (het tijdelijke)|Current password (the temporary one)
Nuova password (min. 8 caratteri)|Nieuw wachtwoord (min. 8 tekens)|New password (min. 8 characters)
Ripeti nuova password|Herhaal nieuw wachtwoord|Repeat new password
Le due password non coincidono.|De twee wachtwoorden komen niet overeen.|The two passwords do not match.
Password attuale errata.|Huidig wachtwoord onjuist.|Current password is wrong.
Password aggiornata.|Wachtwoord bijgewerkt.|Password updated.
Salva|Opslaan|Save
Annulla|Annuleren|Cancel
Accesso negato.|Toegang geweigerd.|Access denied.
Operazione non riuscita.|Bewerking mislukt.|Operation failed.
🛠 Admin|🛠 Beheer|🛠 Admin
Pannello amministratore – utenti|Beheerderspaneel – gebruikers|Administrator panel – users
Registrato|Geregistreerd|Registered
Ultimo accesso|Laatste login|Last login
Ultimo salvataggio|Laatst opgeslagen|Last saved
Allegati|Bijlagen|Attachments
Ripristina password|Wachtwoord herstellen|Reset password
Elimina|Verwijderen|Delete
(password temporanea)|(tijdelijk wachtwoord)|(temporary password)
“Ripristina password” genera una password temporanea da comunicare all’utente: al primo accesso gli verrà chiesto di sceglierne una nuova.|“Wachtwoord herstellen” maakt een tijdelijk wachtwoord dat je aan de gebruiker doorgeeft: bij de eerste login moet hij/zij een nieuw wachtwoord kiezen.|“Reset password” creates a temporary password to give to the user: at first login they will be asked to choose a new one.
Password temporanea per|Tijdelijk wachtwoord voor|Temporary password for
Comunicala all’utente: viene mostrata solo ora.|Geef het aan de gebruiker door: het wordt alleen nu getoond.|Give it to the user: it is shown only now.
Email o password errate.|E-mail of wachtwoord onjuist.|Wrong email or password.
Email non valida.|Ongeldig e-mailadres.|Invalid email.
La password deve avere almeno 8 caratteri.|Het wachtwoord moet minstens 8 tekens hebben.|The password must be at least 8 characters.
Esiste già un account con questa email.|Er bestaat al een account met dit e-mailadres.|An account with this email already exists.
Troppi tentativi: riprova più tardi.|Te veel pogingen: probeer het later opnieuw.|Too many attempts: try again later.
Le registrazioni sono chiuse.|Registraties zijn gesloten.|Registrations are closed.
Richiesta non valida.|Ongeldig verzoek.|Invalid request.
Errore, riprova.|Fout, probeer opnieuw.|Error, please try again.
Server non raggiungibile.|Server niet bereikbaar.|Server unreachable.
Importazione non riuscita.|Importeren mislukt.|Import failed.
☁ Sincronizzato|☁ Gesynchroniseerd|☁ Synced
⏳ Salvataggio…|⏳ Opslaan…|⏳ Saving…
⚠ Offline – salvato sul dispositivo|⚠ Offline – op het apparaat opgeslagen|⚠ Offline – saved on this device
Su questo dispositivo ci sono già dei dati. Vuoi importarli nel tuo account?|Er staan al gegevens op dit apparaat. Wil je ze in je account importeren?|There is already data on this device. Import it into your account?
Hai modifiche fatte offline che non sono state sincronizzate. Usare i dati del server (le modifiche offline andranno perse)?|Je hebt offline wijzigingen die niet zijn gesynchroniseerd. De servergegevens gebruiken (offline wijzigingen gaan verloren)?|You have offline changes that were not synced. Use the server data (offline changes will be lost)?
I dati sono stati modificati da un altro dispositivo: ricarico la versione aggiornata.|De gegevens zijn op een ander apparaat gewijzigd: de bijgewerkte versie wordt geladen.|The data was changed on another device: reloading the updated version.
File troppo grande o limite raggiunto.|Bestand te groot of limiet bereikt.|File too large or limit reached.
Impossibile salvare il file sul server.|Bestand kon niet op de server worden opgeslagen.|Could not save the file on the server.
I dati sono salvati nel tuo account sul server e sincronizzati su tutti i tuoi dispositivi. Un backup regolare è comunque consigliato.|De gegevens staan in je account op de server en worden op al je apparaten gesynchroniseerd. Een regelmatige back-up blijft aan te raden.|Your data is stored in your account on the server and synced across all your devices. A regular backup is still recommended.
Costi extra (preventivi)|Extra kosten (offertes)|Extra costs (quotes)
Planning preventivo|Planning offerte|Quote planning
PLANNING PREVENTIVO|PLANNING OFFERTE|QUOTE PLANNING
Voce (es. parcheggio)|Post (bijv. parkeren)|Item (e.g. parking)
Unità (forfait, giorno, km…)|Eenheid (vast bedrag, dag, km…)|Unit (flat fee, day, km…)
+ Costo extra…|+ Extra kosten…|+ Extra cost…
+ Costo extra|+ Extra kosten|+ Extra cost
+ Nuovo planning|+ Nieuwe planning|+ New planning
Nome cliente|Klantnaam|Customer name
Tipo di lavoro|Soort werk|Type of work
Dove (luogo / cantiere)|Waar (locatie / werf)|Where (location / site)
Dove (se diverso)|Waar (indien anders)|Where (if different)
Dove|Waar|Where
Dal giorno|Vanaf dag|From day
Numero di settimane|Aantal weken|Number of weeks
Giorni della settimana|Dagen van de week|Days of the week
Giorni|Dagen|Days
Ore per persona|Uren per persoon|Hours per person
Personale e costo orario|Personeel en uurtarief|Staff and hourly cost
Nome / ruolo|Naam / functie|Name / role
N° persone|Aantal personen|No. of people
Costo orario €|Uurtarief €|Hourly cost €
+ Persona|+ Persoon|+ Person
Costi extra|Extra kosten|Extra costs
Voce extra (es. parcheggio)|Extra post (bijv. parkeren)|Extra item (e.g. parking)
Aggiungi dal catalogo…|Toevoegen uit catalogus…|Add from catalogue…
Totale ore (per persona)|Totaal uren (per persoon)|Total hours (per person)
Totale ore uomo|Totaal manuren|Total man-hours
Costo personale|Personeelskosten|Staff cost
Costo totale|Totale kosten|Total cost
Prezzo al cliente (imponibile)|Prijs voor klant (excl. BTW)|Customer price (excl. VAT)
Prezzo al cliente|Prijs voor klant|Customer price
Totale con IVA|Totaal incl. BTW|Total incl. VAT
Settimana tipo – chi lavora dove|Typische week – wie werkt waar|Typical week – who works where
Nessun planning.|Nog geen planning.|No planning yet.
Nessuna attività|Geen activiteit|No activity
→ Preventivo|→ Offerte|→ Quote
Lunedì|Maandag|Monday
Martedì|Dinsdag|Tuesday
Mercoledì|Woensdag|Wednesday
Giovedì|Donderdag|Thursday
Venerdì|Vrijdag|Friday
Sabato|Zaterdag|Saturday
Domenica|Zondag|Sunday
settimane|weken|weeks
pers.|pers.|pers.
Manodopera|Arbeid|Labour
Planning|Planning|Planning
Planning:|Planning:|Planning:
dal|vanaf|from
per|voor|for
Dal|Vanaf|From
⬇ Installa app|⬇ App installeren|⬇ Install app
Installa MyOffice|MyOffice installeren|Install MyOffice
Tocca il pulsante Condividi e poi “Aggiungi alla schermata Home”.|Tik op de knop Delen en kies “Zet op beginscherm”.|Tap the Share button, then “Add to Home Screen”.
Apri il menu del browser e scegli “Installa app” o “Aggiungi alla schermata Home”.|Open het browsermenu en kies “App installeren” of “Toevoegen aan beginscherm”.|Open the browser menu and choose “Install app” or “Add to Home Screen”.
Contratto di lavoro: Burgerlijk Wetboek (BW) Libro 7, titolo 10, art. 7:610 ss.|Arbeidsovereenkomst: Burgerlijk Wetboek (BW) Boek 7, titel 10, art. 7:610 e.v.|Employment contract: Burgerlijk Wetboek (BW) Book 7, title 10, art. 7:610 ff.
Libro unico del lavoro e prospetto paga: art. 39 DL 112/2008 (conv. L. 133/2008); la consegna della copia delle registrazioni adempie alla L. 4/1953 (art. 39, c. 5)|Libro unico del lavoro (Italiaans arbeidsregister) en loonstrook: art. 39 DL 112/2008 (omgezet in L. 133/2008); het verstrekken van een kopie van de registraties voldoet aan L. 4/1953 (art. 39, lid 5)|Libro unico del lavoro (Italian employment register) and payslip: art. 39 DL 112/2008 (converted into L. 133/2008); handing over a copy of the entries satisfies L. 4/1953 (art. 39, para. 5)
Contratto di lavoro subordinato: artt. 2094 ss. c.c.; D.Lgs. 81/2015 (tipologie contrattuali); D.Lgs. 104/2022 (obblighi informativi)|Arbeidsovereenkomst in loondienst: art. 2094 e.v. Codice civile; D.Lgs. 81/2015 (contractvormen); D.Lgs. 104/2022 (informatieplicht)|Subordinate employment contract: art. 2094 ff. Civil Code; D.Lgs. 81/2015 (contract types); D.Lgs. 104/2022 (information duties)
Retribuzione, tredicesima/quattordicesima: art. 36 Cost. e CCNL applicato; ferie: D.Lgs. 66/2003 (minimo 4 settimane)|Loon, 13e/14e maand: art. 36 Grondwet en toegepaste CCNL; vakantie: D.Lgs. 66/2003 (minimaal 4 weken)|Pay, 13th/14th month: art. 36 Constitution and applied CCNL; holidays: D.Lgs. 66/2003 (minimum 4 weeks)
Contributi INPS: L. 335/1995; imposte: DPR 917/1986 (TUIR) artt. 11 (scaglioni), 12 (detrazioni familiari a carico), 13 (detrazioni lavoro dipendente)|INPS-bijdragen: L. 335/1995; belastingen: DPR 917/1986 (TUIR) art. 11 (schijven), 12 (aftrek gezinsleden ten laste), 13 (aftrek loondienst)|INPS contributions: L. 335/1995; taxes: DPR 917/1986 (TUIR) art. 11 (brackets), 12 (dependent family deductions), 13 (employment deductions)
Ritenute e conguaglio di fine anno: art. 23 DPR 600/1973; riduzione del cuneo fiscale e ulteriore detrazione: L. 207/2024 (bilancio 2025) e legge di bilancio 2026; trattamento integrativo: DL 3/2020 (conv. L. 21/2020)|Inhoudingen en jaarcorrectie: art. 23 DPR 600/1973; verlaging belastingwig en extra aftrek: L. 207/2024 (begroting 2025) en begrotingswet 2026; aanvullende vergoeding: DL 3/2020 (omgezet in L. 21/2020)|Withholding and year-end adjustment: art. 23 DPR 600/1973; tax wedge reduction and additional deduction: L. 207/2024 (2025 budget law) and 2026 budget law; integration payment: DL 3/2020 (converted into L. 21/2020)
Figli a carico under 21: Assegno unico, D.Lgs. 230/2021 (non in busta paga); TFR: art. 2120 c.c. e L. 297/1982; malattia e maternità: art. 2110 c.c., D.Lgs. 151/2001; sicurezza sul lavoro: D.Lgs. 81/2008|Kinderen onder 21 ten laste: Assegno unico, D.Lgs. 230/2021 (niet via loonstrook); TFR: art. 2120 Codice civile en L. 297/1982; ziekte en moederschap: art. 2110 Codice civile, D.Lgs. 151/2001; arbeidsveiligheid: D.Lgs. 81/2008|Dependent children under 21: Assegno unico, D.Lgs. 230/2021 (not on the payslip); TFR: art. 2120 Civil Code and L. 297/1982; sickness and maternity: art. 2110 Civil Code, D.Lgs. 151/2001; workplace safety: D.Lgs. 81/2008
Specifica della retribuzione (loonstrook): art. 7:626 BW; salario minimo: Wet minimumloon en minimumvakantiebijslag (WML)|Specificatie van het loon (loonstrook): art. 7:626 BW; minimumloon: Wet minimumloon en minimumvakantiebijslag (WML)|Pay specification (loonstrook): art. 7:626 BW; minimum wage: Wet minimumloon en minimumvakantiebijslag (WML)
Loonheffing, aliquote e heffingskortingen 2026: Wet op de loonbelasting 1964 e Wet inkomstenbelasting 2001 (box 1); tabella bianca e verde: Handboek Loonheffingen (Belastingdienst)|Loonheffing, tarieven en heffingskortingen 2026: Wet op de loonbelasting 1964 en Wet inkomstenbelasting 2001 (box 1); witte en groene tabel: Handboek Loonheffingen (Belastingdienst)|Payroll tax, rates and tax credits 2026: Wet op de loonbelasting 1964 and Wet inkomstenbelasting 2001 (box 1); white and green table: Handboek Loonheffingen (Belastingdienst)
Retribuzioni speciali (vakantiegeld, bonus): bijzonder tarief – Handboek Loonheffingen|Bijzondere beloningen (vakantiegeld, bonus): bijzonder tarief – Handboek Loonheffingen|Special remuneration (holiday allowance, bonus): bijzonder tarief – Handboek Loonheffingen
Vakantiegeld minimo 8% (WML); ferie legali pari a 4 volte le ore settimanali: art. 7:634 BW|Vakantiegeld minimaal 8% (WML); wettelijke vakantie van 4 maal de wekelijkse arbeidsduur: art. 7:634 BW|Holiday allowance minimum 8% (WML); statutory leave of 4 times the weekly hours: art. 7:634 BW
Contributi: Zvw (Zorgverzekeringswet), WW/Awf (Werkloosheidswet), WIA/Aof (Wet werk en inkomen naar arbeidsvermogen), Ziektewet, Whk; Wko (Wet kinderopvang)|Premies: Zvw (Zorgverzekeringswet), WW/Awf (Werkloosheidswet), WIA/Aof (Wet werk en inkomen naar arbeidsvermogen), Ziektewet, Whk; Wko (Wet kinderopvang)|Contributions: Zvw (Zorgverzekeringswet), WW/Awf (Werkloosheidswet), WIA/Aof (Wet werk en inkomen naar arbeidsvermogen), Ziektewet, Whk; Wko (Wet kinderopvang)
Malattia: art. 7:629 BW (70% della retribuzione fino a 104 settimane, minimo WML nel primo anno); Wet verbetering poortwachter; Wet flexibel werken; Wet arbeid en zorg|Ziekte: art. 7:629 BW (70% van het loon tot 104 weken, minimaal WML in het eerste jaar); Wet verbetering poortwachter; Wet flexibel werken; Wet arbeid en zorg|Sickness: art. 7:629 BW (70% of pay up to 104 weeks, at least WML in the first year); Wet verbetering poortwachter; Wet flexibel werken; Wet arbeid en zorg
AWf (WW) premio basso % – contratto a tempo indeterminato|AWf (WW) lage premie % – contract voor onbepaalde tijd|AWf (WW) low premium % – permanent contract
AWf (WW) premio alto % – tempo determinato / a chiamata|AWf (WW) hoge premie % – bepaalde tijd / oproep|AWf (WW) high premium % – fixed-term / on-call
Aof (WIA) premio % – piccolo datore|Aof (WIA) premie % – kleine werkgever|Aof (WIA) premium % – small employer
Wko asilo nido datore %|Wko werkgeversbijdrage kinderopvang %|Wko employer childcare contribution %
Whk media (WGA + Ziektewet) % – stima|Whk gemiddelde (WGA + Ziektewet) % – schatting|Whk average (WGA + Ziektewet) % – estimate
Zvw datore %|Zvw werkgever %|Zvw employer %
`;
const D=new Map();
RAW.split('\n').forEach(l=>{const p=l.split('|');if(p.length>=3){const k=p[0].trim();if(k)D.set(k,{nl:p[1].trim(),en:p.slice(2).join('|').trim()})}});
const RULES=[
 [/Contributo Zvw datore \(werkgeversheffing, (\d+(?:\.\d+)?)%\)/g,{nl:'Werkgeversheffing Zvw ($1%)',en:'Employer Zvw levy ($1%)'}],
 [/Premio AWf \/ WW datore \(basso (\d+(?:\.\d+)?)%\)/g,{nl:'AWf-premie WW werkgever (laag $1%)',en:'Employer AWf / WW premium (low $1%)'}],
 [/Premio AWf \/ WW datore \(alto (\d+(?:\.\d+)?)%\)/g,{nl:'AWf-premie WW werkgever (hoog $1%)',en:'Employer AWf / WW premium (high $1%)'}],
 [/Premio Aof \/ WIA datore \((\d+(?:\.\d+)?)%\)/g,{nl:'Aof-premie WIA werkgever ($1%)',en:'Employer Aof / WIA premium ($1%)'}],
 [/Premio Whk \(media WGA \+ Ziektewet, (\d+(?:\.\d+)?)%\)/g,{nl:'Whk-premie (gemiddelde WGA + Ziektewet, $1%)',en:'Whk premium (average WGA + Ziektewet, $1%)'}],
 [/Wko – contributo asilo nido datore \((\d+(?:\.\d+)?)%\)/g,{nl:'Wko – werkgeversbijdrage kinderopvang ($1%)',en:'Wko – employer childcare contribution ($1%)'}],
 [/(\d+)° trimestre/g,{nl:'$1e kwartaal',en:'Q$1'}],
 [/Conguaglio IRPEF anno \(su (\d+) cedolini\)/g,{nl:'Jaarcorrectie IRPEF (op $1 loonstroken)',en:'Annual IRPEF adjustment (on $1 payslips)'}],
 [/Herrekening loonheffing jaar \(op (\d+) loonstroken\)/g,{nl:'Herrekening loonheffing jaar (op $1 loonstroken)',en:'Annual payroll tax recalculation (on $1 payslips)'}],
 [/Straordinari \((\d+(?:\.\d+)?) h \+(\d+)%\)/g,{nl:'Overwerk ($1 u +$2%)',en:'Overtime ($1 h +$2%)'}],
 [/Overwerk \((\d+(?:\.\d+)?) u \+(\d+)%\)/g,{nl:'Overwerk ($1 u +$2%)',en:'Overtime ($1 h +$2%)'}],
 [/Conguaglio calcolato su (\d+) cedolini archiviati su (\d+) mensilità: archivia tutti i cedolini dell’anno prima del conguaglio\./g,{nl:'Correctie berekend op $1 gearchiveerde loonstroken van $2 betalingen: archiveer alle loonstroken van het jaar vóór de correctie.',en:'Adjustment calculated on $1 archived payslips out of $2 payments: archive all payslips of the year before running the adjustment.'}],
 [/Herrekening gebaseerd op (\d+) gearchiveerde loonstroken van 12: archivia tutte le buste dell’anno prima della ricalcolazione\./g,{nl:'Herrekening gebaseerd op $1 gearchiveerde loonstroken van 12: archiveer alle loonstroken van het jaar vóór de herberekening.',en:'Recalculation based on $1 archived payslips out of 12: archive all payslips of the year before recalculating.'}],
 [/Heffingskortingen applicate \(algemene \+ arbeidskorting( \+ IACK)?\)/g,{nl:'Toegepaste heffingskortingen (algemene + arbeidskorting$1)',en:'Tax credits applied (general + labour credit$1)'}],
 [/Vakantiegeld maturato nel mese \((\d+(?:\.\d+)?)%\) – da pagare a maggio\/giugno/g,{nl:'Vakantiegeld opgebouwd in de maand ($1%) – uit te betalen in mei/juni',en:'Holiday allowance accrued in the month ($1%) – payable in May/June'}],
 [/Uitbetaling vakantiegeld \((\d+(?:\.\d+)?)%\)/g,{nl:'Uitbetaling vakantiegeld ($1%)',en:'Holiday allowance payout ($1%)'}],
 [/Contributi INPS dipendente (\d+(?:\.\d+)?)%/g,{nl:'INPS-bijdragen werknemer $1%',en:'Employee INPS contributions $1%'}],
 [/TFR maturato nel mese \((\d+(?:\.\d+)?)%\)/g,{nl:'TFR opgebouwd in de maand ($1%)',en:'TFR accrued in the month ($1%)'}],
 [/Contributi INPS a carico azienda \(stima (\d+(?:\.\d+)?)%\)/g,{nl:'INPS-bijdragen werkgever (schatting $1%)',en:'Employer INPS contributions (estimate $1%)'}],
 [/Loonheffing – witte tabel \(con heffingskortingen\)/g,{nl:'Loonheffing – witte tabel (met heffingskortingen)',en:'Payroll tax – white table (with tax credits)'}],
 [/Loonheffing – groene tabel \(senza kortingen\)/g,{nl:'Loonheffing – groene tabel (zonder kortingen)',en:'Payroll tax – green table (no tax credits)'}],
 [/Contratto: (.*?) – livello (.*?) – /g,{nl:'Contract: $1 – niveau $2 – ',en:'Contract: $1 – level $2 – '}],
];
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
const keys=[...D.keys()].sort((a,b)=>b.length-a.length);
const BIG=new RegExp('(?<![A-Za-zÀ-ÿ0-9])(?:'+keys.map(esc).join('|')+')(?![A-Za-zÀ-ÿ0-9])','g');
let LANG='it';try{LANG=localStorage.getItem('myoffice-lang')||((navigator.language||'it').slice(0,2))}catch(e){}
if(!['it','nl','en'].includes(LANG))LANG='en';
const LOCS={it:'it-IT',nl:'nl-NL',en:'en-GB'};
window.LANG=LANG;window.LOC=LOCS[LANG];document.documentElement.lang=LANG;
function tx(s){
 if(LANG==='it'||!s||typeof s!=='string')return s;
 const m=s.match(/^([^A-Za-zÀ-ÿ0-9€“"(]*)([\s\S]*?)(\s*)$/);
 const core=m?m[2]:s,e=D.get(core);
 if(e)return m[1]+e[LANG]+m[3];
 let out=s;
 for(const [re,t] of RULES)out=out.replace(re,t[LANG]);
 out=out.replace(BIG,w=>D.get(w)[LANG]);
 return out}
window.tx=tx;
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT']);
function tNode(n){
 if(n.nodeType===3){if(n._o===undefined)n._o=n.nodeValue;const v=tx(n._o);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1||SKIP.has(n.tagName)&&n.tagName!=='INPUT')return;
 if(n.tagName==='INPUT'||n.tagName==='TEXTAREA'){}
 for(const a of ['placeholder','title','aria-label']){if(n.hasAttribute&&n.hasAttribute(a)){if(!n['_o_'+a])n['_o_'+a]=n.getAttribute(a);n.setAttribute(a,tx(n['_o_'+a]))}}
 if(SKIP.has(n.tagName))return;
 for(const c of n.childNodes)tNode(c)}
window.trDoc=function(doc){if(LANG==='it')return;try{doc.documentElement.lang=LANG;tNode(doc.body);doc.title=tx(doc.title)}catch(e){}};
window.trRoot=tNode;
const _alert=window.alert.bind(window),_confirm=window.confirm.bind(window);
window.alert=m=>_alert(tx(m));window.confirm=m=>_confirm(tx(m));
window.setLang=l=>{try{localStorage.setItem('myoffice-lang',l)}catch(e){}location.reload()};
if(LANG!=='it'){
 const start=()=>{tNode(document.body);new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)tNode(n)}).observe(document.body,{childList:true,subtree:true})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()}
})();
