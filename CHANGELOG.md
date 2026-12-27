# Changelog

Il registro delle modifiche segue il formato [Keep a Changelog](https://keepachangelog.com/it/1.1.0/). Per i numeri di versione il progetto usa il [versionamento semantico](https://semver.org/lang/it/).

> [English version](CHANGELOG.en.md)

## [Unreleased]

## [3.12.24] - 2026-12-27

### Changed
- I README in italiano e inglese ora spiegano con esempi come calcolare il fabbisogno di viti, scegliere i nastri e dimensionare una centrale a carbone. Le istruzioni per Linux includono anche il pacchetto `.deb`.
- Riviste le note di rilascio in entrambe le lingue. Negli esempi numerici del changelog inglese è stato corretto l’uso del separatore decimale.

## [3.12.23] - 2026-12-27

### Changed
- I README in italiano e inglese ora spiegano come usare i pozzi di risorse, raggruppare le fasi, collegare gli schemi e pianificare il trasporto ferroviario.

## [3.12.22] - 2026-12-26

### Fixed
- Il catalogo mostra le descrizioni degli oggetti e i nomi delle ricette nella lingua scelta anche nei casi in cui prima comparivano in italiano.
- La schermata di avvio, le finestre di selezione dei file, gli errori di avvio e i suggerimenti della calcolatrice seguono la lingua dell’interfaccia.
- L’app traduce i messaggi di errore del database e mostra i nomi dei veicoli nella lingua scelta quando la traduzione è disponibile.

## [3.12.21] - 2026-12-26

### Changed
- Aggiornato Electron alla versione 45.8.2.
- L’esportazione dei grafi in PNG usa ora `html-to-image` 2.3.15.

### Security
- Aggiornate le dipendenze di compilazione, inclusa la correzione di `semver` per GHSA-rfgr-cjwv-66j6.

## [3.12.20] - 2026-12-06

### Changed
- Aggiornato Electron dalla versione 35.7 alla 45.6, con una versione più recente di Chromium e correzioni di sicurezza.
- Il progetto usa ora `electron-builder` 26.18.1 e versioni aggiornate di `tar`, `glob` e `minimatch`. Al momento del rilascio, `npm audit` non segnalava vulnerabilità.

## [3.12.19] - 2026-12-06

### Changed
- L’app usa ora `sql.js` 1.17.0 per eseguire SQLite.
- L’aggiornamento di Font Awesome dalla versione 6.7 alla 7.3 include i relativi fogli di stile e caratteri.
- Per creare il programma di installazione e la versione portatile per Windows, il progetto usa ora `electron-builder` 26.18.0.

## [3.12.18] - 2026-09-09

### Fixed
- I generatori collegati alla stessa estrazione ora si dividono la quantità residua. Prima il calcolo assegnava l’intera quantità a ciascun generatore.
- Negli schemi di energia e produzione, ogni collegamento usa solo la quota di eccedenza assegnata. Quando non resta nulla, il produttore risulta «usato completamente».
- L’etichetta «Elettricità» all’uscita dei generatori segue la lingua dell’interfaccia.
- Quando cambi lingua, si aggiornano sia l’elenco dei piani di trasporto sia il piano aperto. Per le merci sconosciute l’app segnala che manca il numero di unità per pila e non le classifica più come fluidi.
- La dashboard mostra il numero totale di vagoni della flotta, calcolato moltiplicando il numero di treni per i vagoni di ciascun treno.

## [3.12.17] - 2026-09-05

### Added
- Usa il pulsante con la matita per rinominare una fase di produzione, ad esempio «Uranio non fissile #1».

### Fixed
- Completate le traduzioni mancanti dell’interfaccia, compresi i termini relativi al pressurizzatore, alle trivelle e alle estrazioni rimasti in inglese.

## [3.12.16] - 2026-08-30

### Fixed
- Le fasi che producono lo stesso oggetto seguono un’unica numerazione (`#1`, `#2`, …), anche se usano ricette diverse.
- Nei piani di trasporto il pulsante per rimuovere una merce è sempre visibile sulla relativa scheda.

## [3.12.15] - 2026-08-20

### Changed
- Quando crei o modifichi un piano di trasporto puoi selezionare solo il **vagone merci**. Camion, droni e altri mezzi restano visibili ma disabilitati in attesa di ulteriori ottimizzazioni.

## [3.12.14] - 2026-08-20

### Added
- Nell’albero di produzione, **(non collegato)** identifica gli ingredienti senza una fonte, ad esempio un cubo convertitore di pressione.

## [3.12.13] - 2026-08-20

### Added
- Nell’albero di produzione, **(esterno)** identifica le risorse che arrivano da un altro schema, ad esempio le scorie di uranio.

## [3.12.12] - 2026-08-20

### Fixed
- L’albero mostra solo le estrazioni collegate esplicitamente a una fase. Prima bastava che il tipo di risorsa coincidesse.

## [3.12.11] - 2026-08-20

### Fixed
- Quando modifichi la produzione di una fase, l’app aggiorna anche l’estrazione condivisa e le altre fasi collegate. Se la risorsa scarseggia, il fabbisogno non risulta più coperto per intero.

## [3.12.10] - 2026-08-20

### Changed
- Nella finestra di selezione delle estrazioni, le etichette che distinguono liquidi e pozzi compaiono solo nella cronologia. Nelle altre sezioni la distinzione è già nel titolo.

## [3.12.9] - 2026-08-20

### Fixed
- Selezionando acqua o greggio in **Liquidi**, l’app usa di nuovo la pompa corrispondente. I pozzi restano disponibili nella sezione dedicata.
- Per l’acqua e il greggio, la cronologia indica tra parentesi se hai scelto un liquido o un pozzo di risorse.

## [3.12.8] - 2026-08-19

### Fixed
- L’avviso di aggiornamento, l’etichetta della categoria e il nome predefinito «Acqua» sono disponibili in italiano e in inglese.
- Il conteggio delle risorse nella finestra di selezione segue la lingua dell’interfaccia.
- Completate le traduzioni nelle altre lingue per i pozzi, il bilancio energetico, la calcolatrice, lo zoom dell’albero, l’allineamento delle linee e le impostazioni. Tradotti anche i testi rimasti in inglese.

## [3.12.7] - 2026-08-19

### Fixed
- Nei pozzi di risorse funzionano di nuovo i pulsanti per aggiungere e rimuovere i sottonodi. I calcoli riconoscono correttamente le estrazioni da pozzo.

### Changed
- Nei pozzi, il numero di estrattori è allineato a sinistra come gli altri valori.

## [3.12.6] - 2026-08-19

### Changed
- Per ogni nodo del pozzo, la produzione è di sola lettura. Puoi regolare il numero di estrattori con il cursore, ora allineato agli altri campi.

## [3.12.5] - 2026-08-19

### Changed
- Nei pozzi, il cursore e il numero di estrattori sono sulla stessa riga. Puoi modificare la produzione nel campo giallo, con l’unità di misura a lato, come negli schemi di produzione.

## [3.12.4] - 2026-08-19

### Changed
- Ogni nodo del pozzo ha una scheda con intestazioni di colonna e un campo di sola lettura per la produzione. I campi sono allineati come nelle altre estrazioni.

## [3.12.3] - 2026-08-19

### Changed
- La prima riga del pozzo mostra solo la produzione e l’overclock del pressurizzatore. Sotto trovi purezza, numero di estrattori, produzione e pulsanti +/× per ciascun sottonodo. I cursori non coprono più le etichette.

## [3.12.2] - 2026-08-19

### Changed
- I pozzi usano la stessa disposizione delle altre estrazioni per produzione, overclock del pressurizzatore e numero di estrattori. È di nuovo disponibile il cursore per gli estrattori. Ogni sottonodo mostra la purezza e il pulsante per eliminarlo.

## [3.12.1] - 2026-08-19

### Changed
- Nei pozzi regoli l’overclock del pressurizzatore per tutti gli estrattori insieme. L’app aggiorna il consumo e il numero di frammenti energetici necessari.

## [3.12.0] - 2026-08-19

### Added
- Puoi impostare la purezza di ciascun sottonodo di un pozzo, aggiungere o rimuovere estrattori con i pulsanti +/× e collegare agli schemi anche i pozzi di azoto gassoso.

### Changed
- Al 100% il pressurizzatore consuma 150 MW per pozzo, indipendentemente dal numero di estrattori.

## [3.11.0] - 2026-08-19

### Added
- Nella finestra di selezione delle estrazioni puoi scegliere tra **Minerali**, **Liquidi** e **Pozzi di risorse**. Puoi estrarre acqua e greggio con una pompa o da un pozzo e ottenere azoto gassoso dai pozzi.

## [3.10.1] - 2026-08-19

### Changed
- Schemi risorse: ampliata del 20% la colonna del riepilogo (resoconto)

## [3.10.0] - 2026-08-19

### Changed
- Layout produzione: colonna estrazioni risorse al 45%, schemi risorse al 55%
- Estrazioni risorse: rimossi i campi «Frammento energetico» e «Consumo (MW)» dalla card, già visibili nel riepilogo sottostante
- Schemi risorse: rimossi i campi «Frammento energetico» e «Consumo (MW)» dagli step di produzione, già visibili nel riepilogo sottostante

## [3.9.7] - 2026-08-18

### Changed
- Produzione: i pulsanti sono «Schema Produzione Risorsa» e «Schema Consumo Risorsa»; il popup apre con «Seleziona risorsa di OUTPUT/INPUT» e i relativi sottotitoli

## [3.9.6] - 2026-08-18

### Changed
- Produzione: i pulsanti «Schema Risorsa Input/Output» sono rinominati «Produrre risorsa» e «Consumare risorsa»; aggiornati anche i tooltip su ingredienti e prodotti

## [3.9.5] - 2026-08-17

### Changed
- Produzione: tra piani produzione «Collega da produzione» è esclusivo — se l’output è già usato da un altro schema produzione (anche nello stesso piano), non viene più proposto; il collegamento con Energia resta indipendente

## [3.9.4] - 2026-08-15

### Fixed
- Produzione: «Collega da produzione» resta disponibile anche se quello schema è già collegato a Energia (i due collegamenti non sono esclusivi)

## [3.9.3] - 2026-08-15

### Fixed
- Energia: il testo di «Crea produzione combustibile collegata» resta su una riga
- Energia: «Collega da produzione» resta disponibile anche se quello schema è già collegato a un altro piano di produzione
- Energia: la spunta verde sotto l’input mostra di nuovo «Coperto dalle estrazioni» invece della chiave di traduzione

## [3.9.2] - 2026-08-15

### Changed
- Produzione ed Energia: la lista schemi compare subito (nomi e card) e i riepiloghi si riempiono dopo, senza restare su «Caricamento schemi…»

## [3.9.1] - 2026-08-15

### Fixed
- Produzione ed Energia: il caricamento della lista schemi è di nuovo immediato (i collegamenti tra piani non ricalcolano più tutti gli schemi a ogni apertura)

## [3.9.0] - 2026-08-15

### Added
- Produzione: puoi collegare l’input di uno schema a un surplus di un altro piano («Collega da produzione»), senza escludere i collegamenti verso Energia

### Fixed
- Energia: il flag «Collega da produzione» sui generatori si salva correttamente anche quando ci sono estrazioni collegate

## [3.8.0] - 2026-08-15

### Added
- Pannello macchina (Produzione ed Energia): sezione «Output / macchina» con rate per macchina (e byproduct/scorie), allineata a «Input / macchina»

## [3.7.1] - 2026-08-15

### Fixed
- Estrazioni (Produzione ed Energia): se digiti un output oltre il massimo a 250% OC, aumentano automaticamente estrattori/nodi (numero pari) e l’overclock, come per le macchine in Produzione

## [3.7.0] - 2026-08-15

### Added
- Energia: sulle estrazioni puoi collegare generatori («Collega a generatore»), e sui generatori collegare estrazioni («Collega da estrazione»), come in Produzione

## [3.6.1] - 2026-08-15

### Changed
- Energia: l’opzione «Crea produzione combustibile collegata» sta sotto i controlli obiettivo, a tutta larghezza

## [3.6.0] - 2026-08-15

### Added
- Quando crei o ricalcoli uno schema energetico, puoi attivare «Crea produzione combustibile collegata» per aggiungere uno schema di produzione per i combustibili che richiedono una ricetta.

### Changed
- Se lasci disattivata l’opzione, l’app crea solo i generatori e le estrazioni di acqua e carbone necessarie.

## [3.5.0] - 2026-08-15

### Added
- Come negli schemi di produzione, puoi modificare i consumi di combustibile e acqua, la potenza in MW e la quantità di scorie. L’app ricalcola il numero di generatori e la loro velocità.
- Se il consumo di combustibile o una delle quantità collegate supera il massimo al 250%, l’app aggiunge altri generatori.

## [3.4.1] - 2026-08-15

### Fixed
- Energia: le estrazioni segnalano eccedenza o carenza rispetto al fabbisogno dei generatori (bordo e messaggio, come in Produzione)
- Energia: con collegamenti da produzione, l’input del generatore mostra l’eccedenza in catena invece di «Coperto completamente» se le estrazioni producono troppo

## [3.4.0] - 2026-08-15

### Added
- Per pianificare la produzione di energia puoi indicare la potenza desiderata in MW o il consumo di combustibile al minuto, ad esempio 200 unità di carbone compattato.

## [3.3.0] - 2026-08-15

### Added
- Produzione: click sull’output di uno schema apre «Schema Risorsa Output» (ricette che consumano quel prodotto), come il click sull’input per produrlo

## [3.2.0] - 2026-08-15

### Added
- Produzione: nel selettore risorse, sezione «Cronologia» con le ultime 4 risorse selezionate (sopra le categorie)

## [3.1.1] - 2026-08-15

### Fixed
- Produzione: «Schema Risorsa Output» non elenca più ricette duplicate (copie assegnate a sottoprodotti, es. acqua)

## [3.1.0] - 2026-08-15

### Added
- Produzione: pulsante «Schema Risorsa Output» — scegli una risorsa da usare o smaltire e aggiungi uno schema che la consuma come input (es. scorie di uranio)

### Changed
- Produzione: etichette più corte — «Albero», «Albero a Gruppi», «Estrazione», «Schema Risorsa Input» (in tutte le lingue)

## [3.0.0] - 2026-08-10

Major: sezione Trasporti — versione treni definitiva (unità di tempo, tempo totale di viaggio, numero di convogli, elenco e form percorso).

### Added
- Trasporti: selettore unità di tempo minuti/secondi in creazione e dettaglio (persistenza sempre in secondi)
- Trasporti: campo tempo totale di viaggio (andata + ritorno); valorizzazione manuale → andata e ritorno impostati a metà ciascuno
- Per ogni tratta ferroviaria puoi indicare il numero di treni. L’app ripartisce il carico tra i convogli. Con due treni, ad esempio, ciascun convoglio richiede circa la metà dei vagoni.

### Changed
- Trasporti: elenco piani su layout a riga singola con riepilogo compatto; avviso limite porte piattaforma di nuovo visibile
- Trasporti: form percorso più compatto (input numerici ridotti; selettore min/s accanto al titolo sezione)
- Trasporti: stringhe UI complete in tutte le lingue supportate (unità di tempo, totale, numero treni, placeholder)

### Fixed
- Migrazione piani esistenti: conversione automatica dei tempi da minuti a secondi
- Elenco Trasporti: rinomina piano tramite modal (come in Produzione); `window.prompt` non era utilizzabile in Electron

## [2.6.3] - 2026-08-09

### Changed
- Trasporti: più spazio tra locomotiva, vagoni e select Mk nella composizione

## [2.6.2] - 2026-08-09

### Changed
- Popup contenuto mezzo: in evidenza la quantità di questo vagone; sotto il totale del viaggio completo

## [2.6.1] - 2026-08-09

### Fixed
- Trasporti: il carico è ripartito in modo uniforme sui vagoni (es. 12000 Filorapido → 6000+6000), non più tutto sul primo

### Changed
- Trasporti: Mk nastro/tubo sceglibile **per ogni stazione** (sotto ciascun vagone); una stazione = un mezzo

## [2.6.0] - 2026-08-09

### Added
- Trasporti: scelta Mk nastro/tubo stazione (come in Produzione); i mezzi necessari considerano anche il tetto di 2 porte per piattaforma (`max(capienza, stazioni)`)
- Risultato: riepilogo stazioni/nastri e avviso se il limite è dalle porte, non dalla capienza del mezzo

## [2.5.4] - 2026-08-09

### Fixed
- Nomi mezzi di trasporto localizzati: in inglese si vede «Freight Car», «Tractor», ecc. (non più «Vagone merci» / «Trattore»)

## [2.5.3] - 2026-08-09

### Fixed
- Traduzioni Trasporti complete in tutte le lingue UI (66 chiavi per lingua: lista, dettaglio, cargo, composizione, modal slot, errori) — non più fallback inglese sulle frasi
- Controllo generale: nav, dashboard flotta, modal e confirm allineati; «tempo totale viaggio» contestuale ovunque

## [2.5.2] - 2026-08-09

### Fixed
- Trasporti: etichetta «Round-trip» sostituita con «Tempo totale viaggio» (e equivalenti contestuali in tutte le lingue UI)
- Pacchetti lingua: stringhe trasporto/dashboard/nav allineate; le chiavi mancanti usano l’inglese come fallback

## [2.5.1] - 2026-08-09

### Added
- Dashboard: panoramica trasporti con KPI, flotta a card (icona mezzo + cargo), grafico mezzi per piano, progetti/avvisi e shortcut Trasporti

## [2.5.0] - 2026-08-09

### Changed
- Percorso trasporto: tempi di **andata** e **ritorno** separati (round-trip = somma); in dettaglio andata/ritorno a due colonne e tipo mezzo sotto
- I piani esistenti migrano con ritorno = andata precedente

## [2.4.9] - 2026-08-09

### Added
- Dettaglio trasporto: sotto la composizione, totali da trasportare (round-trip) per ogni cargo con icona

## [2.4.8] - 2026-08-09

### Fixed
- Dialog contenuto mezzo: margini del pulsante Chiudi allineati al resto del modal

## [2.4.7] - 2026-08-09

### Changed
- Lista Trasporti: icona mezzo grande come nel popup, con statistiche (mezzi, andata, round-trip) e anteprima cargo

## [2.4.6] - 2026-08-09

### Changed
- Dialog contenuto mezzo: icone slot più grandi e riepilogo totali da trasportare per ogni item (round-trip)

## [2.4.5] - 2026-08-09

### Added
- Icona locomotiva elettrica nella composizione treno
- Clic su un mezzo/vagone nella composizione: dialog con griglia slot (stack size) o serbatoio fluido

## [2.4.4] - 2026-08-09

### Added
- Per ogni cargo solido: scelta tra trasporto separato (vagoni dedicati) o mischiare con altri solidi
- Anteprima composizione treno (locomotiva + vagoni dedicati/misti) nel risultato del piano

### Changed
- I fluidi restano sempre in vagoni dedicati; il default per i solidi è il carico separato

## [2.4.3] - 2026-08-09

### Changed
- Dettaglio trasporto: layout a due colonne come Produzione (sinistra impostazioni/percorso, destra un box per ogni cargo)

## [2.4.2] - 2026-08-09

### Changed
- Vagone merci unico (solidi + fluidi): sullo stesso treno si sommano i vagoni per ogni cargo

## [2.4.1] - 2026-08-09

### Changed
- Dialog Nuovo trasporto: griglia tipi 2×4 più larga, icone più grandi; rimosso cargo in creazione e il default di 3 minuti

## [2.4.0] - 2026-08-08

### Added
- Nuova sezione Trasporti: piani salvati con tipo mezzo (treno, drone, camion, …), cargo e tempo di andata; calcolo automatico dei mezzi/vagoni necessari

## [2.3.6] - 2026-08-08

### Fixed
- `stack_size` degli item riallineato ai dati SCIM (es. Filorapido 500); i fluidi non hanno più uno stack fittizio

## [2.3.5] - 2026-08-08

### Added
- Gli item nel database locale includono di nuovo lo `stack_size` (dimensione stack in inventario), popolato dal seed

## [2.3.4] - 2026-08-08

### Fixed
- Albero per gruppi: rimosso il toggle Semplice/Complesso (non applicabile a questa vista; era un refuso degli alberi normali)

## [2.3.3] - 2026-08-08

### Fixed
- Convertitore: il consumo mostra il picco (400 MW) invece di 0; etichetta «Consumo (massimo)» con il fulmine

## [2.3.2] - 2026-08-03

### Fixed
- Collegamenti da estrazione: con più trivelle sullo stesso schema (es. 1200+960 → 1800) riparte il residuo agli altri schemi collegati (es. 360 alla silice) invece di assegnare tutto il fabbisogno a una sola linea

## [2.3.1] - 2026-08-02

### Fixed
- Popup trascinabili: restano dove li lasci (non tornano più al centro) e lo sfondo scuro non scompare durante il drag

## [2.3.0] - 2026-08-02

### Changed
- Tutti i popup sono flottanti e trascinabili dall’intestazione (come la calcolatrice): puoi spostarli per leggere ciò che c’è sotto; lo sfondo non blocca più i click

## [2.2.6] - 2026-08-02

### Changed
- Schema linee: fino a 24 macchine per fila mostra tutte le icone (niente più «+4» su banchetti da 12 che andavano già a capo)

## [2.2.5] - 2026-08-02

### Changed
- Robottino «allinea macchine»: sempre cliccabile — apre sempre il popup (già allineato / una sola linea / alternative), niente più icona disabilitata con «nessun allineamento»

## [2.2.4] - 2026-08-02

### Changed
- Allinea macchine (robottino) e schema linee: rispettano il Mk nastro/tubo selezionato — se le sorgenti (es. 1200+600) non ci stanno sul nastro (es. Mk.5 a 780), le linee diventano quelle del nastro (es. 600+600+600) e il robottino propone conteggi compatibili

## [2.2.3] - 2026-08-02

### Fixed
- Schema linee: con molte macchine il nastro di uscita non si impila più sotto quello di ingresso (restano a sinistra e a destra della fila)

## [2.2.2] - 2026-08-02

### Fixed
- Allinea macchine: con più sorgenti la quota per nastro non viene più “schiacciata” in proporzione (es. 1200+960 → 1000+800). Si riempie prima il nastro più grande (1200+600), così tornano suggerimenti come 15 macchine (10+5)

## [2.2.1] - 2026-08-02

### Fixed
- Allinea macchine (robottino): usa le quote live delle sorgenti collegate (come nei badge input), non i rate stagnanti nei link — così con 1200+600 propone anche 15 macchine (10+5), non solo opzioni basate su valori vecchi

## [2.2.0] - 2026-08-02

### Added
- Produzione: icona robottino accanto allo schema linee — apre un popup per allineare il numero di macchine alle quote reali dei nastri/sorgenti collegate (es. 1200+600 → 15 macchine 10+5 oppure 18 macchine 12+6), tenendo fermo l’output

### Changed
- Box linee nastro/tubo: con più sorgenti collegate sulla stessa input, la distribuzione macchine segue le quote reali invece dello split equo (8+8)

### Fixed
- Box linee nastro/tubo: si aggiorna subito quando cambi output, overclock o numero macchine (prima restava “congelato”)
- Overclock con decimali periodici (es. 83,333%): niente più output spurio tipo 1800,015/min

## [2.1.1] - 2026-08-02

### Changed
- Collegamenti input da più estrazioni: rate parziali più leggibili (`600/min di 1.800/min` invece di `600/min/1.800/min`) e più spazio tra i badge delle fonti

## [2.1.0] - 2026-08-02

### Added
- Produzione ed energia: esporta la vista ad albero come immagine PNG (pulsante nella toolbar zoom; Salva come…)
- Produzione ed energia: opzione «Nastri/tubi» sulla toolbar dell’albero per mostrare o nascondere i suggerimenti Mk sui collegamenti (disattivata di default)

### Changed
- Vista ad albero: collegamenti più contrastati; in export PNG tratti ancora più spessi e opachi
- Vista ad albero: puoi trascinare i nodi oltre il bordo alto/sinistro — lo stage si espande (prima un clamp a y=0 bloccava lo spostamento verso l’alto)

### Fixed
- Vista ad albero: il toggle «Nastri/tubi» (e i ri-render) non riallinea più i nodi che avevi spostato con drag & drop
- Export PNG: i collegamenti SVG restano visibili (stroke inline; html-to-image ignorava spesso il CSS)
- Vista ad albero: Semplice ↔ Complesso conserva il layout drag (storage separato per modalità + mapping id bank)
- Vista ad albero: con «Nastri/tubi» attivo i nomi sulle etichette vanno a capo invece di tagliarsi con «…»

## [2.0.1] - 2026-08-02

### Added
- Suite di test automatici (`npm test`) su auto-plan, scelta ricette, scale produzione e nastri/tubi — protegge i casi noti (cicli Packager, self-link, conteggi macchine)

## [2.0.0] - 2026-08-02

Major release: auto-plan da obiettivi (produzione ed energia), albero navigabile, vincoli nastro/tubo e power shard — base del contributo di [@loafdaddy](https://github.com/loafdaddy) ([PR #3](https://github.com/raffaelemaiorino/factory-manager/pull/3)), poi integrato, corretto e rifinito in questa versione.

### Added
- Produzione: crea uno schema da uno o più prodotti obiettivo + rate/min; aggiunge automaticamente passi (ricetta default), estrazioni e collegamenti (intermedi condivisi uniti).
- Produzione: gestisci gli obiettivi nell’editor (aggiungi / rimuovi / modifica rate) — le modifiche ricostruiscono l’albero di produzione.
- Produzione: vincoli power shard (default 0, oppure illimitati) e nastro/tubo Mk massimi; sugli archi dell’albero compare il fabbisogno.
- Produzione: conteggio macchine + clock speed evidenziati su nodi albero e passi piano; riepilogo costruzione per edificio; split in linee quando un nastro/tubo non regge tutto il flusso.
- Produzione: toggle albero Semplice / Complesso; in Complesso l’albero divide gli step/estrazioni in nodi per linea.
- Produzione: opzione «Sink sottoprodotti» — linee Calcestruzzo umido / packaging / AWESOME Sink per i sottoprodotti non usati.
- Produzione: su ogni step/estrazione, icona «i» per il box linee, selettore «Cambia nastro/tubo» locale, e schema grafico delle file macchine/nastri.
- Energia: crea/riplanifica da target MW + generatore + combustibile; dimensiona generatori e fornisce carbone/acqua o un piano produzione combustibile collegato.
- Energia: budget power shard; vista ad albero Semplice/Complesso.
- Vista ad albero: pan, zoom, Adatta, schermo intero; header compatto.
- Catalogo: ricetta Convertitore per Materia fotonica eccitata; auto-plan tratta gli item senza ricetta come domanda esterna.
- Dashboard: elimina progetto al passaggio del mouse in I tuoi progetti.

### Changed
- Risorse: i conteggi per categoria usano la lingua UI attiva.
- Vista ad albero: zoom più nitido (`zoom` CSS); più spazio tra i nodi; hint localizzati.
- UI obiettivi e badge linee: testi più chiari; select a tema; traduzioni nastro/tubo/linee in tutte le lingue UI (terminologia Satisfactory / SCIM).
- Default: UI inglese e formato numeri en-US per nuove installazioni; con budget shard limitato l’auto-plan resta al 100% OC.
- I nomi degli step auto-generati usano il nome localizzato dell’oggetto nella lingua attiva.
- README: sezione Funzionalità aggiornata (auto-plan, vincoli, albero).

### Fixed
- Freeze / lentezza su Create con piani grandi (link e dettaglio catena).
- Cicli ricetta errati (es. alluminio Packager) e self-link su sottoprodotti / azoto.
- Box risorse che spariva al cambio lingua IT→EN; altri aggiustamenti UI auto-plan.

### Credits
- Calcolatore automatico (auto-plan produzione/energia) e vista ad albero: [@loafdaddy](https://github.com/loafdaddy) — [PR #3](https://github.com/raffaelemaiorino/factory-manager/pull/3)

## [1.58.20] - 2026-08-02

### Changed
- Produzione: icone macchine più grandi nello schema linee; testi nastro/tubo/linee tradotti in tutte le lingue UI (terminologia Satisfactory / SCIM)

## [1.58.19] - 2026-08-02

### Added
- Produzione: icona schema di fianco a «Cambia nastro» apre un popup con le file macchine/nastri calcolate

## [1.58.18] - 2026-08-02

### Changed
- Produzione: il selettore «Cambia nastro» / «Cambia tubo» è dentro il box linee, a destra

## [1.58.17] - 2026-08-02

### Changed
- Produzione: «Cambia nastro» / «Cambia tubo» usano la stessa select a tema delle altre tendine dell’app

## [1.58.16] - 2026-08-02

### Added
- Produzione: icona «i» su step/estrazione per mostrare o nascondere il box linee nastro/tubo (chiuso di default)

## [1.58.15] - 2026-08-02

### Added
- Produzione: su ogni step/estrazione puoi scegliere «Cambia nastro» / «Cambia tubo» (Mk) solo per quel box; le linee si ricalcolano lì senza cambiare il massimo dello schema

## [1.58.14] - 2026-08-02

### Changed
- Produzione: il badge linee/file spiega perché serve lo split (risorsa, portata, limite nastro/tubo Mk) e come distribuire le macchine

## [1.58.13] - 2026-08-02

### Changed
- Produzione: riepilogo «Elenco macchine» / «Buildings» comprimibile (chiuso di default) al posto di «Costruzione» / «Build»

### Fixed
- Produzione: il box risorse (richiesta/prodotta/mancante) non scompare più passando da italiano a inglese

## [1.58.12] - 2026-08-02

### Changed
- Produzione/Energia: gli obiettivi dello schema sono in un box separato da estrazioni e schemi (stesso distacco del box header sopra)

## [1.58.11] - 2026-08-02

### Changed
- UI italiana: opzione frammenti energetici «Limite» rinominata in «Definiti» (con «Illimitati» invariato)

## [1.58.10] - 2026-08-02

### Changed
- UI italiana: termini auto-plan allineati al gioco/SCIM — frammenti energetici, limite, portata, linee/file, tubo, smaltisci sottoprodotti, obiettivo MW

## [1.58.9] - 2026-08-02

### Fixed
- Produzione: l’auto-plan preferisce ricette in cui l’oggetto è l’output primario (non un sottoprodotto) e salta i self-link — evita errori su carbone compattato («Non puoi collegare uno schema risorsa a sé stesso») e catene sbagliate via carburanti

## [1.58.8] - 2026-08-02

### Fixed
- Produzione: l’auto-plan non sceglie più ricette Packager (pack/unpack) come default — evita cicli (es. lingotto di alluminio → allumina ↔ imballata ↔ taniche) e l’errore «possibile ciclo nelle ricette»

## [1.58.7] - 2026-08-02

### Fixed
- Produzione: crea schema con auto-plan su piani grandi non blocca più l’app (niente ricostruzione completa dello schema a ogni collegamento; sink sottoprodotti senza N+1 sul dettaglio)

## [1.58.6] - 2026-08-01

### Fixed
- Produzione: il campo Output non diventa più nero/vuoto quando modifichi le Macchine con overclock decimale (es. 62,5%)
- Produzione: con tutti i raggruppamenti compressi torna la maniglia di trascinamento a sinistra per riordinarli (non serve comprimere anche gli schemi interni)

## [1.58.5] - 2026-08-01

### Fixed
- Produzione: sulle estrazioni, «Mancano … per gli schemi collegati» considera la copertura totale di tutte le fonti collegate (non più solo l’output di quella trivella)

## [1.58.4] - 2026-08-01

### Changed
- Produzione: le estrazioni minerali/liquidi a sinistra sono ordinate in ordine alfabetico (anche dopo l’aggiunta di una nuova estrazione)

## [1.58.3] - 2026-07-29

### Changed
- Produzione: il pulsante «Visualizzazione ad albero Gruppi» non compare quando sei già nell’albero di un singolo gruppo

## [1.58.2] - 2026-07-29

### Changed
- Produzione: icone Comprimi/Espandi (schema e raggruppamento) passano da chevron a caret (caret-up / caret-down)

## [1.58.1] - 2026-07-29

### Changed
- Icona Somersloop ufficiale nel riepilogo macchina e nel box Info della catena

## [1.58.0] - 2026-07-29

### Added
- Produzione: nel riepilogo macchina (e nel box Info della catena) compaiono anche i Somersloop necessari, oltre ai Frammenti Energetici

## [1.57.0] - 2026-07-29

### Added
- Visualizzazione ad albero: gli schemi con Somersloop attivo hanno un bordo di 5px con sfumatura animata dal rosso al viola

## [1.56.3] - 2026-07-29

### Fixed
- Produzione: attivando/disattivando il Somersloop l’output scala per rapporto pulito (es. 400→800) senza residui tipo 800,002 / 200,001

## [1.56.2] - 2026-07-29

### Fixed
- Produzione: inserendo un rate input/output intero (es. plastica 200/min) non compare più un residuo tipo 200,01 per arrotondamento per eccesso su decimali periodici

## [1.56.1] - 2026-07-29

### Changed
- Produzione: campi rate input/output più visibili (bordo giallo) e box IO un po’ più alti

## [1.56.0] - 2026-07-29

### Added
- Produzione: i rate di input e output (anche secondari, es. resina / greggio) sono campi editabili: inserendo un valore si ricalcolano output primario, macchine e overclock

## [1.55.0] - 2026-07-29

### Changed
- Produzione: se l’output richiesto supera il massimo delle macchine attuali (×250% OC), vengono calcolate automaticamente le macchine necessarie (numero pari) e l’overclock
- Campo Output allineato in larghezza allo slider sottostante

## [1.54.2] - 2026-07-29

### Fixed
- Estrazione greggio: nodo puro a 100% produce 240 m³/min (non 250), allineato al wiki; a 250% → 600 m³/min per estrattore

## [1.54.1] - 2026-07-28

### Fixed
- Schemi risorsa: se un input è già «Coperto completamente», non vengono più proposte altre estrazioni o schemi da collegare

## [1.54.0] - 2026-07-28

### Added
- Impostazioni → Configurazione: preferenza formato numeri indipendente dalla lingua UI — Italiano (`1.234,56`) o Inglese USA (`1,234.56`), usata in dashboard, produzione, energia e calcolatrice

## [1.53.5] - 2026-07-28

### Fixed
- Avvio app: errore `setupCalculator is not defined` causato da un typo nella regex di Incolla in `calculator.js`

## [1.53.4] - 2026-07-28

### Changed
- Calcolatrice → Incolla: estrae e pulisce solo il numero (ignora testo/unità; rifiuta appunti senza cifre)

## [1.53.3] - 2026-07-28

### Changed
- Calcolatrice: bordo giallo (`--warning`) per distinguerla meglio dal resto dell’interfaccia

## [1.53.2] - 2026-07-28

### Added
- Calcolatrice: tasti Copia e Incolla (formato italiano; anche Ctrl+C / Ctrl+V con la calc aperta)

## [1.53.1] - 2026-07-28

### Changed
- Calcolatrice: pannello più grande (+50%) e apertura in alto a destra sotto la topbar

## [1.53.0] - 2026-07-28

### Added
- Calcolatrice flottante dalla topbar: operazioni base (+ − × ÷), percentuale, memoria (MC/MR/M+/M−/MS), pannello trascinabile che resta aperto cambiando vista
- Formato numerico italiano in calcolatrice: virgola per i decimali, punto come separatore delle migliaia (es. `1.234,56`)

## [1.52.0] - 2026-07-28

### Added
- Target di build Linux (`npm run build:linux`, produce un AppImage e un `.deb`) accanto alle build Windows e macOS già esistenti
- `TODO.md`: follow-up noti (build macOS non testata, build `.deb` non testata, nessuna matrice CI, nessun test automatico)
- README: sezione Architettura che descrive la separazione processo principale/renderer/livello dati e la struttura file attuale, con nota sull'assenza di una suite di test automatica

### Changed
- Corretti gli asset icona e logo (`app-icon.png`, `logo.png`): erano in realtà dati JPEG etichettati con estensione `.png`, il che rompeva la generazione dell'icona su Linux. Risalvati come PNG genuini, nessuna differenza visiva
- L'icona della finestra principale ora usa il formato corretto in base alla piattaforma (`icon.ico` su Windows, `app-icon.png` altrove)
- README: le istruzioni di build ora coprono tutte e tre le piattaforme, più una sezione "Avvio da sorgente" e note su notarizzazione macOS / FUSE su Linux
- Interno: `src/renderer/scripts/app.js` suddiviso in 11 file per area di responsabilità (nessun cambio di comportamento previsto)
- Metadati pacchetto `.deb`: maintainer impostato su `Raffaele Maiorino <raffaelemaiorino@gmail.com>`

### Removed
- Tabelle database inutilizzate `recipes` / `recipe_ingredients` (i nuovi database non le creano più; i database esistenti restano invariati)

### Fixed
- Avvio app (`boot()`): un errore durante l'inizializzazione viene ora mostrato invece di lasciare l'app a metà avvio senza feedback
- Processo principale Electron: errori dopo l'init del database segnalati con dialog e chiusura pulita
- Riordino catene di produzione: un secondo fallimento nel refresh di recupero non diventa più un rifiuto non gestito
- Modale modifica risorsa: apertura dall'elenco senza rischio di rejection non gestita
- Content Security Policy: consentite immagini `data:` per le frecce dei menu `<select>`
- Impostazioni → Configurazione (IT/EN): titoli, etichette e messaggi usano il testo tradotto invece delle chiavi i18n

## [1.51.0] - 2026-07-27

### Changed
- Import schema: in caso di file Energia nella sezione Produzione (o viceversa) compare un popup dell’app al posto dell’avviso di sistema, con spiegazione chiara

## [1.50.1] - 2026-07-26

### Changed
- Dashboard: i box KPI sono disposti su 4 colonne

## [1.50.0] - 2026-07-26

### Changed
- Barra di menu sticky in cima: resta visibile durante lo scroll (anche laterale della pagina)

## [1.44.1] - 2026-07-26

### Added
- Dashboard: stato copertura energia esplicito (Coperta / Deficit / Non coperta) con confronto produzione vs consumo e margine o MW mancanti

## [1.44.0] - 2026-07-26

### Added
- Dashboard: KPI consumo e bilancio energia, grafico Produzione vs Consumo con top catene e avviso se il consumo supera la produzione

## [1.43.1] - 2026-07-26

### Changed
- Box Info: icona fulmine accanto al consumo totale (allineata ai Frammenti Energetici)

## [1.43.0] - 2026-07-26

### Added
- Consumo elettrico calcolato (MW) su schemi ed estrazioni in base a overclock e Somersloop; totale nel box Info (non sui generatori)

## [1.42.0] - 2026-07-26

### Added
- Consumo elettrico base (MW) nel catalogo edifici di default per estrattori e macchine di produzione (esclusi generatori e edifici a potenza variabile)

## [1.41.1] - 2026-07-26

### Changed
- Produzione: il box Info (Frammenti Energetici) è sotto il box Obiettivo

## [1.41.0] - 2026-07-26

### Added
- Box Info in riepilogo schema: tabella con Totale Frammenti Energetici (estrazioni + macchine/generatori)

## [1.40.1] - 2026-07-26

### Changed
- Riepilogo frammenti energetici: icona allineata nelle estrazioni; solo il numero in arancione bold, testo in grigio

## [1.40.0] - 2026-07-26

### Added
- Nel riepilogo laterale di schemi, estrazioni e generatori: frammenti energetici necessari (icona + totale da overclock × macchine)

## [1.39.0] - 2026-07-26

### Added
- All’avvio l’app controlla su GitHub se esiste una release più recente e mostra un banner con link al download (chiudibile; non scarica in automatico)

## [1.38.2] - 2026-07-25

### Fixed
- Impostazioni → Ambiente: il percorso DB mostra «database locale» invece di «—» (il path assoluto resta nascosto)

## [1.38.1] - 2026-07-25

### Fixed
- Rilascio stabile dell’hardening sicurezza al posto della 1.38.0 (che risultava inutilizzabile)

### Security
- Import schemi: validazione e limiti (max 5 MB, max 2000 elementi), clamp numerici e rifiuto slug generatori non validi (incluso `__proto__`)
- Lettura pacchetti UI: solo codici lingua `a-z` (2–3 lettere), niente path traversal via `getUiMessages`
- Finestra principale: blocco `window.open` e navigazione non-`file://`
- Stato UI produzione e impostazioni: payload sanitizzato e tetti massimi (macchine 10.000, generatori 50.000)
- `escapeHtml` allineato (anche apostrofo); CSP rafforzata (`object-src` / `base-uri` / `frame-src`)

## [1.38.0] - 2026-07-25

### Added
- Import schema: verifica che il JSON sia un export Factory Manager (format + versione), del tipo corretto (produzione vs energia) e realmente importabile (risorse, ricette, generatori, combustibili e collegamenti) prima di scrivere nel database

### Security
- Import rifiuta file sconosciuti o cross-tipo con messaggio chiaro; controlli catalogo eseguiti in preflight senza lasciar dati parziali

## [1.37.1] - 2026-07-25

### Security
- `escapeHtml` escapa anche l’apostrofo (attributi HTML tra virgolette singole)
- CSP rafforzata: `base-uri`, `object-src`, `frame-src` e `frame-ancestors`
- Nome file export: blocco dei nomi dispositivo riservati Windows (CON, PRN, AUX, …)

## [1.37.0] - 2026-07-25

### Security
- Hardening Electron: sandbox abilitato, navigazione e finestre popup bloccate fuori dall’app
- Caricamento pacchetti UI: solo codici lingua a 2 lettere e file confinati nella cartella locale (niente path arbitrari)
- Import schema produzione/energia: limite 2 MB, tetti su elementi/stringhe/numeri e sanitizzazione prima del salvataggio
- IPC: richieste accettate solo dalla finestra principale; stato UI con limite dimensione
- Impostazioni: tetto assoluto 10.000 per macchine e generatori
- Path assoluto del database non più esposto all’interfaccia (etichetta generica «database locale»)
- Build Windows predisposta alla firma Authenticode via variabili d’ambiente (`CSC_LINK` / `CSC_KEY_PASSWORD`)

## [1.36.0] - 2026-07-25

### Added
- Impostazioni → Configurazione: limiti personalizzabili per numero massimo macchine (default 100) e generatori energia (default 600), salvati nel database locale

## [1.35.1] - 2026-07-25

### Fixed
- Avvio su PC lenti: le traduzioni del catalogo non vengono più ricalcolate a ogni apertura (poteva lasciare il processo in Gestione attività senza finestra)
- Se l’inizializzazione fallisce, compare un messaggio di errore invece di un processo “fantasma”
- Splash “Preparazione dati…” durante il primo seed; fallback se la finestra principale non appare
- Caricamento di sql.js più affidabile nelle build packaggiate (file WASM unpack)

## [1.35.0] - 2026-07-20

### Added
- Catalogo di gioco in tutte le 25 lingue SCIM (nomi, descrizioni e ricette) importato da satisfactory-calculator.com
- Pacchetti UI completi per tutte le lingue SCIM in `src/locales/ui/` (oltre IT/EN), con traduzione orientata al senso e parità chiavi
- Selettore lingua in topbar con tutte le lingue del catalogo; per arabo, ebraico e persiano attiva layout RTL di base
- Script batch `import:locale:all` (con ripresa) e inventario lingue in `scripts/scim-locales.js`

### Changed
- Se manca il pack UI di una lingua, i testi dell’interfaccia usano l’inglese come fallback
- Stringhe residue hardcoded (energia, combustibili, purezza, trivelle, etichette Base) collegate a `t()` / catalogo localizzato

### Fixed
- Categorie catalogo nelle lingue non-EN risolte dallo slug canonico via `game_id`, non dai breadcrumb localizzati

## [1.34.0] - 2026-07-20

### Added
- Pacchetti UI completi in tedesco, francese, spagnolo, polacco, portoghese e olandese (`src/locales/ui/de.json`, `fr.json`, `es.json`, `pl.json`, `pt.json`, `nl.json`) con parità di 414 chiavi rispetto a `it.json`, traduzione orientata al senso per il planner Satisfactory

### Changed
- Script `scripts/build-six-ui-locales.js` e `scripts/apply-ui-flats.js` per rigenerare i JSON da overlay e testi legali localizzati

## [1.33.0] - 2026-07-20

### Added
- Traduzione completa dell’interfaccia (non solo catalogo): nav, dashboard, risorse, produzione, energia, impostazioni, modali, disclaimer e testi legali

### Changed
- Selettore lingua IT/EN aggiorna sia i nomi di gioco dal database sia tutti i testi UI, con traduzione inglese orientata al senso (termini di dominio Satisfactory)
- Testi generati a runtime collegati al catalogo `src/locales/ui` tramite `t()`

## [1.32.1] - 2026-07-20

### Changed
- Testi statici dell’interfaccia in `index.html` collegati alle chiavi `data-i18n` del catalogo UI (nav, dashboard, risorse, produzione, energia, impostazioni, footer, modali e legale)

## [1.32.0] - 2026-07-20

### Added
- File UI completi `src/locales/ui/it.json` e `en.json` (413 chiavi ciascuno): testi statici da interfaccia, modale legale, dashboard, produzione, energia, impostazioni e stringhe runtime previste per `app.js` / `energy-ui.js`
- Helper `src/locales/ui/format.js` con interpolazione `{placeholder}` e utilità per elencare le chiavi; `t()` in `index.js` accetta variabili opzionali
- Script `scripts/generate-ui-locales.js` per rigenerare i JSON mantenendo parità IT/EN

## [1.31.0] - 2026-07-20

### Added
- Selettore lingua in topbar (IT/EN), nello stile dei controlli esistenti
- Catalogo risorse, edifici e ricette localizzato in base alla lingua attiva

### Changed
- Preferenza lingua salvata in locale e applicata al riavvio

## [1.30.0] - 2026-07-20

### Added
- Traduzioni inglesi del catalogo (151 item, 50 edifici, categorie e nomi ricette) da Satisfactory Calculator
- Script `npm run import:locale:en` per rigenerare il pack EN
- File UI `src/locales/ui/en.json` (base per i testi dell’interfaccia)

## [1.29.0] - 2026-07-20

### Added
- Fondamenta multilingua nel database: tabelle di traduzione per item, edifici, categorie e ricette, con italiano come lingua di base
- Preferenza lingua dell’app (`locale`) e API per leggere/impostare le lingue supportate
- Struttura separata per i testi UI (`src/locales/ui`), distinta dal catalogo di gioco

## [1.28.1] - 2026-07-20

### Changed
- `start.bat` escluso dal repository (resta solo in locale)

## [1.28.0] - 2026-07-20

### Added
- Build desktop con electron-builder: installer NSIS e versione portable Windows (`npm run build`)

## [1.27.0] - 2026-07-20

### Changed
- Dati locali in cartella `factory-manager` (AppData) e database rinominato in `factory-manager.db`, con migrazione automatica dal percorso precedente

## [1.26.5] - 2026-07-19

### Changed
- Albero: maggiore spaziatura tra etichette sui collegamenti paralleli tra gli stessi nodi

## [1.26.4] - 2026-07-19

### Fixed
- Albero (anche gruppi): etichette e curve dei collegamenti tra gli stessi nodi non si sovrappongono più

## [1.26.3] - 2026-07-19

### Removed
- Barra menu nativa (File, Edit, View, ecc.) nascosta all’avvio

## [1.26.2] - 2026-07-19

### Changed
- Logo FACTORY MANAGER aggiornato (dashboard e header)

## [1.26.1] - 2026-07-19

### Changed
- Import schema (produzione ed energia): al nome viene aggiunto « (import)»

## [1.26.0] - 2026-07-19

### Added
- Produzione: pulsante «Importa schema» accanto a «Nuovo schema» — carica uno schema da file JSON
- Energia: export e import schema in JSON (estrazioni, generatori e collegamenti interni), con pulsanti sulla card e in intestazione

## [1.25.2] - 2026-07-19

### Changed
- Popup Info: larghezza raddoppiata per una lettura più comoda del testo legale

## [1.25.1] - 2026-07-19

### Changed
- Footer più compatto: versione e disclaimer sulla stessa riga, senza paragrafi impilati

## [1.25.0] - 2026-07-19

### Added
- Footer: disclaimer breve (fan-made indipendente, non ufficiale, attribuzione Coffee Stain) accanto alla versione

## [1.24.0] - 2026-07-19

### Added
- Pulsante Info nella barra in alto: apre il popup con informazioni legali, attribuzioni e limitazione di responsabilità

## [1.23.0] - 2026-07-19

### Changed
- Nome prodotto rinominato in FACTORY MANAGER (titolo finestra, footer, dashboard, logo e documentazione)

## [1.22.0] - 2026-07-19

### Added
- Produzione: pulsante Esporta schema sulla card — salva uno schema completo in file JSON (estrazioni, schemi risorsa, collegamenti e gruppi)

## [1.21.1] - 2026-07-19

### Fixed
- Produzione: drag&drop dei box nell’albero (anche gruppi) non salta più in basso quando l’area è scrollata

## [1.21.0] - 2026-07-19

### Added
- Produzione: «Visualizzazione ad albero Gruppi» nel dettaglio — disponibile solo se ci sono raggruppamenti; mostra ogni gruppo come nodo con soli input/output principali (senza lavorazioni interne)

## [1.20.0] - 2026-07-19

### Added
- Produzione: pulsante Duplica sulla card dello schema — crea una copia completa (schemi risorsa, estrazioni, collegamenti e raggruppamenti) con nome «… (copia)»

## [1.19.10] - 2026-07-07

### Fixed
- Produzione: stato comprimi/espandi di schemi e raggruppamenti salvato su file in AppData e ripristinato dopo chiusura e riapertura dell’app

## [1.19.9] - 2026-07-07

### Fixed
- Produzione: stato comprimi/espandi dei singoli schemi risorsa memorizzato correttamente e ripristinato dopo la vista ad albero

## [1.19.8] - 2026-07-06

### Fixed
- Produzione: pulsante freccia comprimi/espandi schema sempre neutro (non più arancione quando compresso)

## [1.19.7] - 2026-07-06

### Fixed
- Collegamento estrazione→schema: puoi collegare nodi con output parziale (es. due carbone da 600/min per coprire 1.200/min), come già tra schemi risorsa

## [1.19.6] - 2026-07-05

### Changed
- Dashboard: descrizione estesa di cosa fa FACTORY MANAGER (catalogo, produzione, energia e panoramica progetti)

## [1.19.5] - 2026-07-05

### Fixed
- Logo «FACTORY MANAGER»: sfondo trasparente al posto del rettangolo nero visibile sulla dashboard e nell’header

## [1.19.4] - 2026-07-05

### Fixed
- Pulsante evidenzia schema/raggruppamento: quando attivo mantiene lo stile scuro standard, cambia solo l’icona in X

## [1.19.3] - 2026-07-05

### Changed
- Evidenzia schema e raggruppamento: icona check quando non attivo, X quando attivo; l’icona attiva non è più verde

## [1.19.2] - 2026-07-05

### Fixed
- Evidenzia schema e raggruppamento: verde unificato su card, gruppo, checkbox attive, input/output collegati e testi di stato

## [1.19.1] - 2026-07-05

### Added
- Visualizzazione ad albero: checkbox evidenzia schema in alto a destra su ogni nodo schema, sincronizzato con l’editor

## [1.19.0] - 2026-07-05

### Added
- Checkbox «Evidenzia raggruppamento» accanto alla matita di rinomina: sfondo verde sul gruppo, tutti gli schemi interni evidenziati e stato salvato nel database

## [1.18.0] - 2026-07-05

### Added
- Sezione energia: sotto ogni generatore, nel pannello edificio, compaiono gli input per macchina (combustibile e acqua) con rate attuale e base, come in produzione

## [1.17.0] - 2026-07-05

### Added
- Dashboard KPI: produzione energia totale (MW), generatori separati dalle macchine, conteggio deficit attivi

### Changed
- KPI «Macchine» conta solo gli step di produzione, non i generatori

## [1.16.2] - 2026-07-05

### Changed
- Grafico «Mix generatori»: icone Font Awesome per tipo (fuoco carbone, radiazione nucleare, fulmine carburante), senza sfondo

## [1.16.1] - 2026-07-05

### Fixed
- Unità MW sempre separata dal valore con uno spazio (es. `200.000 MW` invece di `200.000MW`)

## [1.16.0] - 2026-07-05

### Changed
- Numeri in tutta l’app formattati con punto come separatore delle migliaia (es. 200.000 MW, 19.200 m³/min, 5.000 MW)

## [1.15.1] - 2026-07-05

### Fixed
- Grafico «Mix generatori»: icona ⚡ al posto del placeholder vuoto, senza sfondo

## [1.15.0] - 2026-07-05

### Added
- Dashboard: grafici a barre per top 5 deficit risorse, obiettivi di produzione per catena e mix MW generatori (carbone, carburante, nucleare)

## [1.14.0] - 2026-07-05

### Added
- Dashboard operativa: KPI su catene, macchine, nodi e power shard; elenco progetti recenti con stato salute; pannello avvisi per deficit risorse

### Changed
- Stato ambiente e statistiche catalogo spostati da Dashboard a Impostazioni

## [1.13.3] - 2026-07-05

### Changed
- Pulsante evidenzia schema: icona check; il colore dell’icona resta invariato quando attivo (solo lo sfondo del contenitore diventa verde)

## [1.13.2] - 2026-07-05

### Changed
- Checkbox evidenzia schema spostato in alto nell’header: icona check senza etichetta, stesso stile dei pulsanti comprimi/reimposta/elimina

## [1.13.1] - 2026-07-05

### Changed
- Nella visualizzazione ad albero (globale o per raggruppamento) gli schema evidenziati hanno sfondo verde come in lista

## [1.13.0] - 2026-07-05

### Added
- Checkbox «Evidenzia schema» su ogni schema risorsa: sfondo verde e stato salvato nel database

## [1.12.2] - 2026-07-05

### Fixed
- Select gruppo nello schema: si chiude cliccando fuori dal menu a tendina
- Pulsanti comprimi/reimposta/elimina allineati in altezza con la select del raggruppamento

## [1.12.1] - 2026-07-05

### Fixed
- In visualizzazione ad albero i pulsanti «Aggiungi estrazione» e «Aggiungi schema risorsa» restano nascosti (prima `.btn` annullava l’attributo `hidden`)

## [1.12.0] - 2026-07-05

### Added
- Riordino raggruppamenti trascinando l’icona a sinistra nell’header: disponibile solo quando tutti i raggruppamenti sono compressi (con suggerimento visibile finché uno resta aperto)

## [1.11.0] - 2026-07-05

### Added
- Rinomina raggruppamento: icona matita nell’header del gruppo; aggiorna tutti gli schemi del raggruppamento e mantiene stato compresso e layout dell’albero

## [1.10.0] - 2026-07-05

### Added
- Stato comprimi/espandi di raggruppamenti e schemi risorsa memorizzato per progetto: al riavvio dell’app restano come li avevi lasciati

## [1.9.2] - 2026-07-05

### Changed
- In visualizzazione ad albero (intera catena o singolo raggruppamento) i pulsanti «Aggiungi estrazione» e «Aggiungi schema risorsa» sono nascosti; resta solo «Torna all'editor»

## [1.9.1] - 2026-07-05

### Changed
- Pulsante «Visualizzazione ad albero» nel raggruppamento: stesso font, padding e bordi arrotondati del pulsante principale

## [1.9.0] - 2026-07-05

### Added
- Pulsante «Visualizzazione ad albero» nell’header di ogni raggruppamento: mostra il grafico solo degli schemi di quel gruppo (con estrazioni e obiettivi collegati)

## [1.8.3] - 2026-07-05

### Changed
- Output delle estrazioni risorse: inserimento manuale con virgola decimale (es. 120,5/min) per minerali, liquidi e acqua

## [1.8.2] - 2026-07-05

### Changed
- Select gruppo negli header degli schemi di produzione occupa lo spazio orizzontale disponibile accanto al titolo

## [1.8.1] - 2026-07-05

### Changed
- Estrazioni collegate a più schemi: stato rosso «Mancano X/min per gli schemi collegati» quando il fabbisogno totale supera l'output; badge con quota parziale (es. 160/480/min)
- Collegamento estrazione→schema proposto solo se i minuti liberi coprono interamente il fabbisogno dello schema

### Fixed
- «Usato completamente» sull'estrazione non compare più quando gli schemi collegati richiedono più risorsa di quanta ne produce il nodo

## [1.8.0] - 2026-07-05

### Added
- Estrazioni risorse: sezione sinistra divisa in gruppi **Minerali** e **Liquidi** (greggio, acqua)

## [1.7.4] - 2026-07-05

### Fixed
- Input negli schemi risorsa: «Eccedenza collegata» e badge estrazione/schema usano la quota effettivamente allocata al consumatore, non l'output totale del produttore (allineato al calcolo delle estrazioni a sinistra)

## [1.7.3] - 2026-07-05

### Fixed
- Estrazioni a sinistra: colore ed etichetta eccedenza si aggiornano subito quando modifichi output, overclock o nodi (non serve più interagire con gli schemi a destra)

## [1.7.2] - 2026-07-05

### Changed
- Input negli schemi risorsa: verde e «Coperto completamente» solo con collegamenti espliciti a schema o estrazione; rimosso «Coperto dalla catena» e la copertura automatica dal bilancio globale

## [1.7.1] - 2026-07-05

### Changed
- Estrazioni a sinistra: bordo giallo ed etichetta «Eccedenza» anche quando l'output supera quanto collegato agli schemi, incluso se non c'è ancora nessun collegamento esplicito

## [1.7.0] - 2026-07-05

### Added
- Estrazioni a sinistra: bordo verde/giallo/rosso quando collegate agli schemi (bilanciato, eccedenza, insufficiente), badge verso i consumatori e sezione «Collega a schema» con quota disponibile
- Una estrazione può alimentare più schemi: negli elenco compaiono solo schemi compatibili o con capacità libera, come tra schemi risorsa

## [1.6.1] - 2026-07-05

### Fixed
- Collegamento manuale da estrazione: corretta migrazione del database locale che bloccava il salvataggio con errore «NOT NULL constraint failed» su `producer_step_id`

## [1.6.0] - 2026-07-05

### Added
- Input minerali/liquidi negli schemi risorsa: sezione «Collega da estrazione» con checkbox, come «Collega da schema»; senza collegamenti manuali resta attivo il bilancio automatico della catena

## [1.5.4] - 2026-07-05

### Changed
- Nuovo schema risorsa da input: se lo schema di partenza appartiene a un gruppo, anche il nuovo schema viene aggiunto allo stesso gruppo

## [1.5.3] - 2026-07-05

### Changed
- Raggruppamenti schema risorsa: il nome del gruppo è sempre mostrato in maiuscolo, anche se digitato in minuscolo

## [1.5.2] - 2026-07-05

### Fixed
- Nuovo raggruppamento schema risorsa: «+ Nuovo gruppo…» apre il modale di inserimento nome (in Electron `prompt` non è disponibile)

## [1.5.1] - 2026-07-05

### Fixed
- Input e output negli schemi risorsa: spaziatura uniforme tra le righe risorsa, indipendentemente da collegamenti o sezione «Collega da schema»

## [1.5.0] - 2026-07-05

### Added
- Schemi risorsa: raggruppamenti visivi con menu a tendina accanto al nome; ogni gruppo si può espandere o comprimere; il trascinamento riordina gli schemi solo all'interno dello stesso gruppo

## [1.4.3] - 2026-07-05

### Fixed
- Collegamento schemi risorsa: gli schemi già collegati altrove ma con eccedenza (es. 12/min liberi su un tubo da 300/min) compaiono di nuovo nelle opzioni «Collega da schema»; la quota disponibile è indicata nel rate

## [1.4.2] - 2026-07-05

### Fixed
- Collegamento schemi risorsa: nella lista «Collega da schema» compaiono solo produttori non ancora collegati a quell’input, oppure già collegati lì o con eccedenza disponibile; schemi già usati al 100% da altri collegamenti non sono più selezionabili

## [1.4.1] - 2026-07-05

### Fixed
- Comprimi schema risorsa: un solo click nasconde subito tutto (slider, input/output e pannello macchina), senza lo stato intermedio con la macchina ancora visibile a destra

## [1.4.0] - 2026-07-05

### Added
- Schema produzione risorse: pulsante freccia nell’header per comprimere (solo pannello macchina), collassare (solo titolo) o tornare alla vista completa; lo stato resta memorizzato finché non esci dallo schema

## [1.3.3] - 2026-07-05

### Fixed
- Quando il numero di macchine e l’overclock danno un totale esatto, gli arrotondamenti non alterano più le quantità in ingresso e in uscita. Ad esempio, lo schema mostra 288/min anziché 288,015/min.

## [1.3.2] - 2026-07-05

### Changed
- Produzione: aggiungendo uno schema risorsa da un input, il nuovo step compare subito sotto quello corrente; con «Aggiungi schema risorsa» resta in fondo all'elenco

## [1.3.1] - 2026-07-05

### Fixed
- Pannello macchina: icone risorse visibili negli input per singola macchina

### Changed
- Pannello macchina: etichette base semplificate (es. «Base: 20/min») senza «per macchina @ 100%»

## [1.3.0] - 2026-07-05

### Added
- Schema produzione risorse: nel pannello macchina a destra compaiono gli input per singola macchina (valore attuale con overclock e base @ 100%), con icona risorsa

## [1.2.5] - 2026-07-05

### Fixed
- Il ripristino di una ricetta con produzione frazionaria riporta la macchina al 100%. Per la silice, ad esempio, si torna a 37,5 unità al minuto. Prima il calcolo arrotondava a 38 e impostava la velocità al 101,334%.

## [1.2.4] - 2026-07-05

### Fixed
- Underclock (overclock sotto il 100%): l'output minimo era calcolato alla base @ 100%, quindi valori come 25% venivano ignorati e la produzione restava invariata; ora il minimo è alla base @ 1% (come nel gioco) in schema produzione risorse ed estrazioni

## [1.2.3] - 2026-07-05

### Fixed
- Le ricette lente partono al 100% della velocità di base, anche per le barre di uranio (0,4/min) e di plutonio (0,25/min). Prima l’app imponeva 1 unità al minuto e il 250% di velocità. Il cursore e il campo di produzione accettano decimali anche se il massimo è inferiore a 1/min.

## [1.2.2] - 2026-07-05

### Changed
- Estrazioni risorse: campi Output, Overclock e Nodi più stretti (−25%); riepilogo macchina (parte destra) leggermente più largo

## [1.2.1] - 2026-07-05

### Added
- Centrale nucleare: output scorie in base al combustibile (scorie di plutonio 1/min, scorie di uranio 10/min; nessuna scoria con barra di ficsonio), visibile nel box Output e nel riepilogo

## [1.2.0] - 2026-07-05

### Added
- Schema energia: centrale nucleare (2500 MW al 100%, overclock, 3 barre combustibile — plutonio, uranio, ficsonio — e acqua 240 m³/min)

## [1.1.2] - 2026-07-05

### Changed
- Energia, slider «Generatori»: massimo portato a 600 (prima 100)

## [1.1.1] - 2026-07-05

### Fixed
- Logo «M» industriale solo come icona finestra/taskbar; nell'app resta il logo «FACTORY MANAGER» (dashboard e header compatto)

## [1.1.0] - 2026-07-05

### Added
- Schema energia: generatore a carburante (250 MW al 100%, overclock, 5 combustibili liquidi — carburante ionizzato, carburante per razzi, turbocarburante, biocarburante liquido, carburante — senza input acqua)

## [1.0.1] - 2026-07-05

### Changed
- Pulsante «Aggiungi schema energia»: icona `industry` al posto di `braille`

## [1.0.0] - 2026-07-05

### Changed
- Pulsanti produzione ed energia con icone Font Awesome: albero (`code-fork`), editor (`align-right`), estrazione (`hammer`), schema (`braille`)
- Nuova icona applicazione (logo «M» industriale) in barra titolo, header e barra delle applicazioni Windows

## [0.3.100] - 2026-07-05

### Fixed
- Energia, riepilogo in alto: la potenza MW compare nella colonna «Prodotta» (non più allineata a «Mancante»); riga verde quando anche gli input sono coperti

## [0.3.99] - 2026-07-05

### Changed
- Rate fluidi senza spazio prima dell'unità: `1200m³/min` (come `1200/min` per i solidi)

## [0.3.98] - 2026-07-05

### Fixed
- Formato rate uniforme ovunque: `1200/min` (niente spazio prima della barra); i fluidi restano `1200 m³/min`

## [0.3.97] - 2026-07-05

### Changed
- Energia, collegamenti da produzione: mostrato solo il nome dello schema (es. «Fabbrica») con la quantità, senza il nome dello schema risorsa

## [0.3.96] - 2026-07-05

### Added
- Energia: su ogni input del generatore (combustibile, acqua) puoi collegare gli obiettivi di produzione con checkbox, come tra schemi risorsa in Produzione
- Il riepilogo energia include nel «Prodotta» anche le risorse collegate dagli schemi di produzione

## [0.3.95] - 2026-07-05

### Added
- Pulsante matita sulle card Produzione ed Energia per rinominare uno schema

### Removed
- Campo stack dalle risorse: rimosso da elenco, modifica, dettaglio e database

## [0.3.94] - 2026-07-04

### Changed
- Come in Pianificazione risorse, la tabella in alto nella sezione Energia indica le quantità richieste, prodotte e mancanti per ogni risorsa, tra cui carbone, carbone compattato, coke e acqua.

## [0.3.93] - 2026-07-04

### Changed
- Energia: acqua e carbone si collegano automaticamente alle estrazioni (come in Pianificazione risorse), senza checkbox manuali

## [0.3.92] - 2026-07-04

### Fixed
- Energia, estrazioni (acqua/carbone): slider output, overclock ed estrattori/nodi funzionano di nuovo come in Pianificazione risorse
- Energia: modificando un'estrazione si aggiornano subito bilancio acqua/carbone e input dei generatori collegati

## [0.3.91] - 2026-07-04

### Fixed
- Campo Macchine negli schemi risorsa: frecce ↑↓ della tastiera incrementano/decrementano di ±1 come Output e Overclock; il massimo si adatta quando superi il limite dello slider

## [0.3.90] - 2026-07-04

### Changed
- Estrattore d'acqua: campo Output accetta digitazione manuale con virgola decimale (es. 120,5 m³/min) in Pianificazione risorse e Energia

## [0.3.89] - 2026-07-04

### Fixed
- Energia, estrattori d'acqua/carbone: stessa logica di Pianificazione risorse — cambiando estrattori, output o overclock i valori restano coerenti (niente reset overclock al 100%)
- Aggiornamento parziale estrazioni: overclock e output esistenti non vengono più sovrascritti quando si modifica un solo campo

## [0.3.88] - 2026-07-04

### Changed
- Estrattori d'acqua: numero massimo di estrattori portato da 25 a 500 (Pianificazione risorse e sezione Energia)

## [0.3.87] - 2026-07-04

### Changed
- Generatori energia: logica allineata a Produzione — più generatori scalano il combustibile totale mantenendo l'overclock; il combustibile regola solo l'overclock; massimo = default × generatori @ 250%

## [0.3.86] - 2026-07-04

### Fixed
- Per un generatore al 100%, il calcolo usa il consumo di carbone compattato senza arrotondarlo a 7,144 unità al minuto. Il valore a sei decimali è **7,142857**.

## [0.3.85] - 2026-07-04

### Fixed
- Quando cambi combustibile, ad esempio passando dal carbone compattato al carbone, il calcolo riparte dal consumo di base del nuovo combustibile al 100%.

## [0.3.84] - 2026-07-04

### Fixed
- Quando ripristini i valori predefiniti del generatore, il campo del combustibile mostra tutti i decimali, ad esempio 7,144 unità di carbone compattato al minuto.

## [0.3.83] - 2026-07-04

### Fixed
- Generatori energia: digitando combustibile, overclock o numero generatori si aggiornano subito potenza, input/output, bilanciamento e riepilogo (come con lo slider)

## [0.3.82] - 2026-07-04

### Changed
- Elenco Produzione: tabelle riepilogo allineate a destra nella card; titolo resta a sinistra su una riga

## [0.3.81] - 2026-07-04

### Fixed
- Negli schemi di produzione le frecce del campo Output aumentano o riducono il valore di 1 unità intera anche dopo il ricalcolo dell’overclock. Prima il passo poteva scendere a 0,001.

## [0.3.80] - 2026-07-04

### Fixed
- Energia: i campi numerici (output, combustibile, overclock, macchine) si possono digitare come in Produzione
- Pannello edificio a destra: immagine del generatore non più tagliata in altezza

## [0.3.79] - 2026-07-04

### Changed
- Select tipo combustibile (Energia): etichette senza valori tra parentesi

## [0.3.78] - 2026-07-04

### Fixed
- Avvio app: risolto errore che bloccava l'interfaccia (`LINK_BALANCE_TOLERANCE` non inizializzato)

## [0.3.77] - 2026-07-04

### Changed
- Generatori energia: imposti il combustibile in input (/min) e la potenza MW viene calcolata automaticamente
- Input acqua/carbone con collegamento alle estrazioni e indicatore verde quando la catena è coperta (come in Produzione)
- Layout sezione Energia allineato a Produzione; icona ⚡ sull'output elettricità

## [0.3.76] - 2026-07-04

### Changed
- Sezione Energia: layout allineato a Produzione (picker, estrazioni, generatori con schema craft, slider e riepilogo)

## [0.3.75] - 2026-07-04

### Removed
- Dashboard: rimossa la card «Pianificatore produzione» (non ancora disponibile)

## [0.3.74] - 2026-07-04

### Fixed
- Energia: il pulsante «Nuovo schema» apre di nuovo il modale di creazione

## [0.3.73] - 2026-07-04

### Fixed
- Avvio app: le tabelle energia vengono create automaticamente al primo avvio dopo l'aggiornamento

## [0.3.72] - 2026-07-04

### Added
- Nuova sezione **Energia**: crea schemi con estrazioni (acqua e carbone) e generatori
- Il generatore a carbone produce 75 MW al 100% e consuma 45 m³ d’acqua al minuto. Puoi regolare l’overclock e scegliere tra carbone, carbone compattato e coke petrolifero.

## [0.3.71] - 2026-07-04

### Fixed
- Elenco Produzione: il titolo dello schema resta su una riga e le tabelle riepilogo partono subito dopo, senza spazio vuoto al centro

## [0.3.70] - 2026-07-04

### Fixed
- Elenco Produzione: tabelle riepilogo corrette già al primo accesso (prima serviva aprire il dettaglio per allineare i dati)

## [0.3.69] - 2026-07-04

### Added
- Elenco Produzione: ogni schema mostra le tabelle riepilogo (Obiettivi, Nodi, Risorse) come nel dettaglio

## [0.3.68] - 2026-07-04

### Changed
- Visualizzazione ad albero: box più larghi per testi completi; etichette sulle linee con icona e nome materiale, centrate sul collegamento

## [0.3.67] - 2026-07-04

### Changed
- Visualizzazione ad albero: diagramma adattato alla larghezza pagina (niente scorrimento orizzontale), etichette sulle linee solo con icona materiale, box schemi con valori input e output

## [0.3.66] - 2026-07-04

### Changed
- Visualizzazione ad albero: layout libero con più spazio tra i box, niente etichette di colonna, drag & drop su ogni nodo e posizioni salvate per progetto

## [0.3.65] - 2026-07-04

### Added
- Pulsante verde «Visualizzazione ad albero» nel dettaglio produzione: diagramma sinistra→destra con estrazioni, schemi, obiettivi e collegamenti con icone materiali e macchine

## [0.3.64] - 2026-07-04

### Changed
- Box Input/Output: testi di stato collegamenti («Coperto completamente», «Usato completamente», ecc.) sempre allineati a destra

## [0.3.63] - 2026-07-04

### Changed
- Slider produzione/estrazione: si disattivano anche quando il mouse esce dal campo (non solo con Tab o clic altrove)

## [0.3.62] - 2026-07-04

### Changed
- Slider di produzione ed estrazione: disattivati finché non ci clicchi; la rotella del mouse li modifica solo quando hanno il focus (come gli input numerici)

## [0.3.61] - 2026-07-04

### Fixed
- Collegamenti parziali + estrazione: se il bilancio globale è coperto (es. 600 da schema + 4800 da estrazione), input e output mostrano verde invece di «Esterno»/«Insufficiente» azzurri
- Output schema linkato: la domanda attribuita al produttore è al massimo la sua produzione, non l'intero fabbisogno del consumatore

## [0.3.60] - 2026-07-04

### Changed
- Box Input/Output negli schemi risorsa: interlinea ridotta tra risorse, collegamenti e sotto-testi

## [0.3.59] - 2026-07-04

### Fixed
- Il cursore che regola la produzione degli estrattori ora seleziona valori interi (67, 68, …). Il ricalcolo dell’overclock non introduce più decimali come 67,001.

## [0.3.58] - 2026-07-04

### Fixed
- Pannello edificio negli schemi risorsa: il totale di produzione resta in alto; icona macchina e dettagli restano centrati sotto

## [0.3.57] - 2026-07-04

### Fixed
- Aggiornando le estrazioni risorse, gli input degli schemi (es. «Mancante in catena» sul minerale di ferro) si aggiornano subito in base al nuovo bilancio
- Slider e frecce di output e overclock nelle estrazioni risorse avanzano sempre di ±1 (niente passi decimali)

## [0.3.56] - 2026-07-04

### Changed
- L’app arrotonda per eccesso alla terza cifra decimale la produzione, l’overclock e le quantità al minuto. Ad esempio, 83,333… diventa 83,334.

## [0.3.55] - 2026-07-04

### Changed
- Pannello edificio (macchine ed estrattori): contenuto sempre allineato in alto, non più centrato verticalmente

## [0.3.54] - 2026-07-04

### Changed
- Deficit e mancanze in catena: box e testo azzurri invece che rossi, più distinguibili dal verde (copertura ok)

## [0.3.53] - 2026-07-04

### Added
- Pannello edificio negli step produzione: totale output sopra l'icona della macchina, stesso stile del titolo schema

## [0.3.52] - 2026-07-04

### Fixed
- Estrattori/miniere: frecce, spinner e rotellina sui campi numerici avanzano di una sola unità (±1), come negli step produzione; overclock usa step interi via slider

## [0.3.51] - 2026-07-04

### Added
- Estrattori e miniere: campo Output con slider, collegato a overclock e nodi come per le macchine di produzione

## [0.3.50] - 2026-07-04

### Changed
- Campi numerici produzione/estrazione (output, overclock, macchine, nodi): readonly finché non ci clicchi; si disattivano uscendo dal campo

## [0.3.49] - 2026-07-04

### Changed
- Mancanza in catena e deficit collegamenti: box e testo in rosso acceso; l'eccedenza resta gialla

## [0.3.48] - 2026-07-04

### Fixed
- Nei collegamenti tra schemi l’app nasconde eccedenze e carenze inferiori a 0,05 unità al minuto o allo 0,1% del flusso. In questo modo gli arrotondamenti dell’overclock non generano più falsi avvisi di eccedenza, ad esempio di 0,01 unità al minuto.

## [0.3.47] - 2026-07-04

### Changed
- Riepilogo in alto a destra: tabelle Obiettivi, Nodi e Risorse affiancate orizzontalmente (pulsanti invariati)
- Estrazioni risorse: sotto l'edificio, output per singolo nodo/estrattore in grassetto, moltiplicatore e overclock, poi output totale sotto

## [0.3.46] - 2026-07-04

### Changed
- Nuovi schemi risorsa aggiunti sempre in fondo alla lista, indipendentemente dal metodo usato (pulsante, click su input, ecc.)

## [0.3.45] - 2026-07-04

### Added
- Click su un input negli schemi risorsa: apre l'aggiunta schema per quella risorsa (1 schema → aggiunta automatica, più schemi → scelta nel popup)

### Changed
- Selezione risorsa da «Aggiungi schema risorsa»: popup schema anche con più schemi principali, non solo con alternative

## [0.3.44] - 2026-07-04

### Fixed
- Campo Macchine (e altri numerici): digitazione e frecce tornano a funzionare; lo spinner ±1 interviene solo sui click delle freccette interne, la digitazione si conferma uscendo dal campo o con Invio

## [0.3.43] - 2026-07-04

### Changed
- Frecce (tastiera e spinner) nei campi numerici produzione/estrazione: incremento sempre di ±1 su valori interi, come gli slider

## [0.3.42] - 2026-07-04

### Added
- Tabella «Obiettivi» nel dettaglio produzione: elenca gli output degli schemi risorsa senza collegamento verso altri schemi, con quantità e schema di origine

## [0.3.41] - 2026-07-04

### Changed
- Slider overclock: passi sempre di 1 (valori interi); il campo numerico overclock resta con decimali quando calcolato dall'output
- Se la velocità ha decimali, la produzione totale mostra fino a 3 cifre decimali. Ad esempio, al 63,333% la macchina produce 19 unità al minuto.

## [0.3.40] - 2026-07-04

### Changed
- La riga arancione del pannello dell’edificio mostra la produzione per macchina, ad esempio **19 unità al minuto** per 1 macchina al 63,333%. Rimosso il campo separato sotto i comandi dell’overclock e del numero di macchine.

## [0.3.39] - 2026-07-04

### Added
- Campo in sola lettura «Output / macchina» accanto a overclock e macchine nello step di produzione

### Changed
- Overclock, macchine e output non sono più collegati da un toggle: modificando l'output si ricalcola l'overclock (fino a 3 decimali) senza cambiare le macchine; modificando le macchine si aggiorna solo l'output totale
- Massimo output (campo e slider): valore base × macchine × 250% overclock, con moltiplicatore Somersloop se attivo

### Removed
- Icona e modalità collegamento overclock/macchine

## [0.3.38] - 2026-07-04

### Fixed
- Icona collegamento overclock/macchine centrata orizzontalmente e verticalmente tra i due campi numerici

## [0.3.37] - 2026-07-04

### Changed
- Toggle collegamento overclock/macchine: icone Font Awesome `fa-link` e `fa-link-slash`, centrate tra i campi di testo

## [0.3.36] - 2026-07-04

### Changed
- Header schema produzione: pulsanti «Aggiungi estrazione» e «Aggiungi schema risorsa» spostati in basso a sinistra; tabelle riepilogo risorse allineate in alto a destra per recuperare spazio verticale

## [0.3.35] - 2026-07-04

### Changed
- Estrazioni risorse: overclock, nodi/estrattori, purezza e frammento energetico allineati su un'unica riga

## [0.3.34] - 2026-07-04

### Changed
- Titoli sezione produzione uniformati: **ESTRAZIONI RISORSE** e **SCHEMI RISORSE** con stesso font, colore e dimensione

## [0.3.33] - 2026-07-04

### Changed
- Dettaglio schema produzione: estrazioni a sinistra e schemi risorsa a destra in layout a due colonne

## [0.3.32] - 2026-07-04

### Changed
- All'avvio l'applicazione si apre massimizzata a tutto schermo (finestra non più ridimensionata)

## [0.3.31] - 2026-07-04

### Changed
- Layout principale: larghezza massima del contenuto raddoppiata (1200px → 2400px)

## [0.3.30] - 2026-07-04

### Changed
- Tabella risorse: colonna **Mancante** valorizzata solo se Richiesta > Prodotta

## [0.3.29] - 2026-07-04

### Changed
- Tabella nodi: purezza con iniziale maiuscola (**Impuro**, **Normale**, **Puro**)

## [0.3.28] - 2026-07-04

### Changed
- Tabella riepilogo risorse: colonne **Richiesta**, **Prodotta** e **Mancante** (al posto di una sola quantità)

## [0.3.27] - 2026-07-04

### Changed
- Tabella riepilogo risorse: visibile anche per **Greggio** e **Acqua** richiesti, non solo minerali

## [0.3.26] - 2026-07-04

### Fixed
- Dettaglio risorsa: card schema non più compresse nel modal (input/output e icone edificio visibili per intero)
- Card schema con padding inferiore corretto sulle liste input/output

## [0.3.25] - 2026-07-04

### Fixed
- Dettaglio risorsa e schemi produzione: input/output non più tagliati in basso; padding interno corretto nelle card schema

## [0.3.24] - 2026-07-04

### Changed
- Tabella minerali nascosta se non ci sono minerali richiesti (niente messaggio vuoto)

## [0.3.23] - 2026-07-04

### Changed
- Tabelle **Nodi** e **Minerali** affiancate nel riepilogo in alto, non impilate

## [0.3.22] - 2026-07-04

### Changed
- Somersloop: aumenta solo l'output; gli input restano alla stessa quantità (macchine × overclock)
- Nuovo schema risorsa inserito in cima alla lista, non in fondo

## [0.3.21] - 2026-07-04

### Added
- Tabella **Nodi** sopra i minerali nel riepilogo: elenca minerale + purezza e numero nodi totali dalle estrazioni configurate

## [0.3.20] - 2026-07-04

### Fixed
- Tabella minerali in alto: separatori tra righe uniformi e continui (niente linee spezzate o mancanti con righe verdi/gialle)

## [0.3.19] - 2026-07-04

### Fixed
- Estrazioni minerali: frecce +/- su Overclock incrementano/decrementano di 1 (come Macchine negli schemi risorsa)

## [0.3.18] - 2026-07-04

### Fixed
- Select Trivella/Purezza: selezione voce ora salva correttamente (attributo `data-extraction-id` e aggiornamento etichetta)

## [0.3.17] - 2026-07-04

### Fixed
- Menu Trivella e Purezza nodo: apertura/selezione funzionante (conflitto click globale e menu tagliato dalla griglia)

## [0.3.16] - 2026-07-04

### Added
- Estrazioni minerali: pulsante **+** su ogni riga per aggiungere un'altra estrazione dello stesso minerale; titoli numerati (es. Calcare #2) se ce n'è più di una

## [0.3.15] - 2026-07-04

### Changed
- Tabella minerali in alto: verde se le estrazioni coprono esattamente il fabbisogno, giallo se c'è eccedenza (come i collegamenti input/output)

## [0.3.14] - 2026-07-04

### Changed
- Slider **Nodi** nelle estrazioni minerali: intervallo 1–25 (prima 1–100)

## [0.3.13] - 2026-07-04

### Changed
- Menu Trivella e Purezza nodo: dropdown custom con testo bianco al passaggio del mouse, senza evidenziazione azzurra di sistema

## [0.3.12] - 2026-07-04

### Fixed
- Negli schemi di produzione, le frecce dei campi Output e Overclock modificano il valore di 1 a ogni clic. Prima il passo era di 0,001.

## [0.3.11] - 2026-07-04

### Changed
- Pulsante «Aggiungi estrazione» con lo stesso stile arancione di «Aggiungi schema risorsa»

## [0.3.10] - 2026-07-04

### Added
- Campo **Nodi** nelle estrazioni minerali (numero di trivelle/nodi, con slider): moltiplica output e frammenti energetici

### Fixed
- Pulsanti reset/elimina estrazione allineati agli schemi risorsa (prima apparivano come due lineette senza stile)
- Griglia configurazione estrazione: eliminata colonna vuota causata da layout a 5 colonne con solo 4 campi

## [0.3.9] - 2026-07-04

### Changed
- Tabella minerali in alto: mostra sempre il fabbisogno reale; riga in verde quando le estrazioni configurate coprono interamente la quantità richiesta

## [0.3.8] - 2026-07-04

### Changed
- Menu a tendina (trivella, purezza nodo, categorie): tema scuro coerente con l'app, testo più leggibile e accento arancione al posto del blu di sistema

## [0.3.7] - 2026-07-04

### Added
- Sezione **Estrazioni minerali** negli schemi di produzione: scegli minerale, trivella (Mk.1–3), purezza del nodo e overclock
- Pulsante «Aggiungi estrazione» con picker dedicato ai soli minerali

### Changed
- Tabella riassuntiva in alto mostra solo i **minerali** ancora da coprire, al netto delle estrazioni configurate

## [0.3.6] - 2026-07-04

### Added
- Pulsante reset su ogni schema risorsa: 1 macchina, 100%, niente Somersloop, output predefinito, collegamenti rimossi

## [0.3.5] - 2026-07-04

### Fixed
- Quando attivi o disattivi un Somersloop, l’app applica il moltiplicatore previsto (ad esempio ×1,5 o ×1,25) senza accumulare errori di arrotondamento nel calcolo delle macchine.

## [0.3.4] - 2026-07-04

### Changed
- Collegamenti input/output: verde se bilanciati, giallo se in eccesso, nessun colore se insufficienti

## [0.3.3] - 2026-07-04

### Fixed
- Preload script: lettura versione app spostata nel processo main (errore `module not found: fs`)

## [0.3.2] - 2026-07-04

### Changed
- Slot Somersloop edifici salvati in `buildings.json` e visibili nelle statistiche di Impostazioni al ripristino dati

## [0.3.1] - 2026-07-04

### Added
- Output collegati colorati in verde (usati del tutto) o giallo (eccedenza) negli schemi di produzione

## [0.3.0] - 2026-07-04

### Added
- Checkbox Somersloop negli schemi risorsa con boost produzione per slot (100% / 50% / 25%)
- Campo `somersloop_slots` nel database edifici per Smelter, Constructor, Assembler, Foundry, Refinery, Converter, Manufacturer, Blender, Particle Accelerator e Quantum Encoder

## [0.2.1] - 2026-07-04

### Changed
- Ridotto lo spazio verticale tra gli schemi risorsa nella vista produzione

## [0.2.0] - 2026-07-04

### Added
- Gestione risorse con categorie, ricerca e dettaglio schemi di crafting
- Catene di produzione con schemi risorsa, collegamenti input/output e ricalcolo live
- Tabella risorse esterne nell'intestazione dello schema di produzione
- Campo «Frammento energetico» calcolato in base a overclock e macchine
- Impostazioni con ripristino dati predefiniti e statistiche database
- Database edifici importato da SCIM
- Versione app nel footer letta automaticamente da `package.json`
- Regola Cursor per bump versione e changelog ad ogni implementazione

### Changed
- Layout schema produzione: info macchina sotto l'immagine, pulsante aggiungi in alto
- Box input collegati: verde se coperti, giallo se parziali
- Slider output, overclock e macchine con step di 1

### Fixed
- Aggiornamento live di copertura input quando cambia uno schema produttore collegato

## [0.1.0] - 2026-07-04

### Added
- Progetto base Electron con SQLite (sql.js) e interfaccia stile SCIM
- Tabelle iniziali per oggetti, schemi e metadati
