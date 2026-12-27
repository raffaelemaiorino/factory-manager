# Factory Manager

<p align="center">
  <img src="src/renderer/assets/logo.png" alt="Logo Factory Manager" width="620" />
</p>

> English: [`README.md`](README.md)

Factory Manager è un’app desktop per progettare le tue fabbriche in **Satisfactory**. Indica cosa vuoi produrre e in quale quantità al minuto. L’app calcola quante macchine servono, quante risorse devi estrarre e quanta energia consumerà la fabbrica.

Ho creato Factory Manager perché mi ritrovavo a rifare i conti a mano per tutta la catena ogni volta che cambiavo un obiettivo. L’app salva i progetti sul tuo computer e funziona anche offline, senza bisogno di un account.

[Scarica Factory Manager da GitHub](https://github.com/raffaelemaiorino/factory-manager/releases) · [Novità in italiano](CHANGELOG.md) · [Changelog in English](CHANGELOG.en.md)

## Pianificare la produzione

Per produrre 8 rotori e 10 piastre di ferro rinforzate al minuto con le ricette predefinite, servono 200 viti per i rotori e 120 per le piastre. Factory Manager somma le due quantità e inserisce nello schema un’unica fase da **320 viti al minuto**.

L’app risale dai prodotti finiti alle materie prime e collega ogni fase alla precedente o a un’estrazione. Se modifichi gli obiettivi, l’app ricostruisce la catena.

Puoi anche costruire lo schema una ricetta alla volta. Seleziona un ingrediente per scoprire come produrlo. Se invece vuoi riutilizzare le scorie di uranio, per esempio, selezionale tra i prodotti per vedere quali ricette le consumano.

Nel catalogo trovi le descrizioni degli oggetti e le relative ricette. La **Cronologia** mostra le ultime risorse consultate.

### Frammenti energetici e capacità di nastri e tubi

Puoi indicare quanti frammenti energetici hai a disposizione oppure scegliere **Illimitati**. Il limite predefinito è zero. Quando il limite è attivo, l’app privilegia le configurazioni in cui le macchine lavorano al 100%.

Scegli il livello massimo (Mk) dei nastri e dei tubi che hai sbloccato. Per le 120 viti al minuto destinate alle piastre rinforzate servono due nastri Mk.1 da 60 viti al minuto ciascuno oppure un solo nastro Mk.2.

Lo **Schema linee** mostra come distribuire le macchine tra le linee. Puoi ricalcolare il numero di macchine e la loro velocità mantenendo invariata la produzione totale.

### Smaltimento dei sottoprodotti

Con **Smaltisci sottoprodotti**, l’app aggiunge allo schema una linea per inviare i solidi inutilizzati all’AWESOME Sink. Per i fluidi, aggiunge una fase di confezionamento se trova una ricetta adatta.

### Risorse e collegamenti tra schemi

- Per l’estrazione puoi scegliere tra **Minerali**, **Liquidi** e **Pozzi di risorse**. Per l’acqua e il greggio puoi usare una pompa o un pozzo. I pozzi permettono anche di estrarre azoto gassoso. Imposta la purezza di ciascun sottonodo e regola l’overclock del pressurizzatore per tutto il pozzo.
- Puoi ripartire il fabbisogno tra più fonti. Se un altro schema produce più di quanto utilizza, seleziona **Collega da produzione** per usarne l’eccedenza.
- Per ogni macchina puoi vedere quanto consuma e quanto produce. Se modifichi una quantità al minuto, anche per un sottoprodotto, l’app ricalcola il numero di macchine e la loro velocità. Se gli estrattori non bastano nemmeno al 250%, l’app aumenta il numero di estrattori o di nodi.

Puoi rinominare, duplicare o evidenziare uno schema. Per organizzare una catena lunga, dai un nome alle singole fasi e raggruppale. Puoi riordinare i gruppi e comprimerli. L’app ricorda quali hai lasciato aperti.

### Vista ad albero

Leggi la catena da sinistra a destra, dalle estrazioni ai prodotti finiti. Negli schemi energetici puoi seguire il percorso del combustibile fino ai generatori e vedere la potenza prodotta in MW.

- **Semplice** mostra il numero di macchine e la loro velocità. **Complesso** distribuisce le macchine su più linee quando la portata di un solo nastro o tubo non basta.
- **Nastri/tubi** mostra quanti nastri o tubi servono per ciascun collegamento e di quale livello. L’opzione è disattivata all’inizio.
- **Albero a Gruppi** riunisce le fasi di ciascun gruppo in un solo nodo e mostra soltanto gli ingressi e le uscite principali.
- Un ingrediente contrassegnato con **(non collegato)** non ha ancora una fonte. Se leggi **(esterno)**, la risorsa arriva da un altro schema.

Trascina lo sfondo per spostarti e usa la rotellina per ingrandire o ridurre la vista. Con **Adatta** inquadri l’intero albero. Puoi spostare i nodi, passare a schermo intero ed esportare l’albero in PNG. L’app conserva la posizione dei nodi quando cambi modalità.

## Produzione e consumo di energia

Scegli il tipo di generatore e il combustibile. Come obiettivo puoi indicare la potenza da produrre in MW oppure la quantità di combustibile da consumare al minuto.

Con 200 unità di carbone compattato al minuto puoi alimentare 28 generatori a carbone al 100%. In questo caso lo schema indica una potenza di **2.100 MW** e un consumo d’acqua di **1.260 m³/min**.

Per i combustibili che richiedono una ricetta, attiva **Crea produzione combustibile collegata** quando crei o ricalcoli lo schema. L’app prepara anche la catena di produzione del combustibile e la collega ai generatori.

Puoi modificare il consumo di acqua e combustibile, la potenza e la quantità di scorie. L’app ricalcola il numero di generatori e la loro velocità. Per ogni estrazione collegata vedi se la quantità disponibile copre il fabbisogno dei generatori.

### Bilancio energetico

Nel riepilogo trovi il numero di edifici per tipo, i frammenti energetici e i Somersloop necessari. Per calcolare il consumo effettivo, l’app parte dai valori di base indicati nel catalogo per macchine ed estrattori e tiene conto dell’overclock e dei Somersloop.

La dashboard confronta la potenza prodotta dai generatori con quella assorbita dalla fabbrica e indica quanti MW restano o mancano. I grafici mostrano il contributo di ciascun tipo di generatore, gli obiettivi delle catene e le risorse che scarseggiano.

## Trasporto ferroviario

Al momento puoi pianificare solo il trasporto in treno. Camion, droni e altri mezzi compaiono nell’elenco, ma non sono selezionabili.

1. Indica le merci da trasportare e i tempi di andata e ritorno in minuti o secondi.
2. Scegli quanti treni percorrono la tratta e quali nastri o tubi usi in stazione. L’app divide il carico tra i treni e calcola quanti vagoni servono per ciascuno, tenendo conto delle due porte di ogni piattaforma.
3. Decidi se riservare un vagone a ciascun materiale solido o caricare più materiali insieme. Ogni fluido richiede vagoni dedicati.

Seleziona un vagone nell’anteprima del treno per vedere come sono occupati gli scomparti o quanto è pieno il serbatoio. La dashboard mostra quanti vagoni servono in totale per le tratte salvate e permette di aprire direttamente la sezione Trasporti.

## Salvare e condividere gli schemi

Al primo avvio, Factory Manager prepara il catalogo sul tuo computer. Su Windows salva il database in `%APPDATA%\factory-manager\data\factory-manager.db`. Se il database non esiste ancora, l’app cerca i dati delle versioni precedenti e copia il database più recente che trova.

Puoi esportare uno schema di produzione o di energia in JSON per conservarne una copia o condividerlo. Il file include le estrazioni e i relativi collegamenti alle macchine o ai generatori. Quando importi uno schema, l’app verifica il formato del file e aggiunge `(import)` al nome della copia.

## Lingua e impostazioni

L’interfaccia e il catalogo sono disponibili in 25 lingue. Al primo avvio trovi l’interfaccia in inglese e i numeri nel formato statunitense (1,234.56). Puoi scegliere la lingua e il formato dei numeri separatamente. L’app ricorda le preferenze e mostra in inglese i testi dell’interfaccia per cui manca una traduzione. Per arabo, ebraico e persiano è disponibile un supporto di base per la scrittura da destra a sinistra.

Nelle impostazioni puoi modificare i limiti per macchine e generatori. Il menu resta visibile mentre scorri la pagina e puoi spostare la calcolatrice e le finestre di dialogo per tenere in vista lo schema.

## Aggiornamenti

All’avvio l’app controlla su GitHub se è disponibile una nuova versione. Se la trova, mostra un avviso con il link per scaricarla. Puoi chiudere l’avviso e continuare a lavorare.

Dopo un aggiornamento di Satisfactory, i dati del catalogo potrebbero essere superati. Verifica nel gioco i valori più importanti.

## Scaricare l’app

Nella pagina [Releases](https://github.com/raffaelemaiorino/factory-manager/releases) trovi il programma di installazione per Windows e la versione portatile, che puoi avviare direttamente dal file `.exe`. I pacchetti per macOS e Linux compaiono nella stessa pagina quando disponibili.

I file distribuiti sono generati con electron-builder a partire da questo repository. Non hanno una firma digitale, quindi Windows SmartScreen potrebbe mostrare un avviso. Se preferisci creare il pacchetto sul tuo computer, segui le istruzioni qui sotto.

## Avviare l’app dal codice sorgente

Per usare Factory Manager dal sorgente bastano i primi quattro passaggi. Il quinto serve solo a creare un pacchetto da distribuire.

### 1. Installa Node.js

Scarica [Node.js 26 LTS](https://nodejs.org) per il tuo sistema e installalo con le opzioni predefinite. Apri PowerShell su Windows o il terminale su macOS e Linux. Verifica che Node.js e npm siano disponibili.

```bash
node -v
npm -v
```

Entrambi i comandi dovrebbero mostrare un numero di versione. Se il terminale non li riconosce, chiudilo e riaprilo prima di riprovare.

### 2. Scarica il codice

Se usi Git, esegui questi comandi.

```bash
git clone https://github.com/raffaelemaiorino/factory-manager.git
cd factory-manager
```

In alternativa, nella [pagina del progetto](https://github.com/raffaelemaiorino/factory-manager) scegli **Code → Download ZIP**. Estrai l’archivio e usa `cd` per entrare nella cartella che contiene `package.json`.

### 3. Installa le dipendenze

Esegui questo comando nella cartella del progetto.

```bash
npm ci
```

Il comando installa le versioni indicate in `package-lock.json`. Al primo avvio potrebbe essere necessario scaricare Electron. Con `npm test` puoi verificare la pianificazione automatica, il ricalcolo delle quantità, i trasporti e i file inclusi nel pacchetto.

### 4. Avvia Factory Manager

Su Windows, macOS e Linux puoi avviare l’app senza creare un pacchetto di installazione.

```bash
npm start
```

Per mostrare più dettagli nella console, avvia l’app in modalità sviluppo.

```bash
npm run dev
```

### 5. Crea un pacchetto per il tuo sistema

Se hai già eseguito `npm ci` al passaggio 3, scegli solo il comando di compilazione per il tuo sistema.

```bash
npm ci
npm run build:win     # Windows: installer NSIS + portable exe
npm run build:mac     # macOS: .dmg
npm run build:linux   # Linux: AppImage
```

Trovi i pacchetti in `dist/`. Il comando `npm run build` equivale a `npm run build:win`. Su Linux, oltre all’AppImage, la compilazione genera un pacchetto `.deb`.

#### Firma digitale su Windows

Per firmare i file con Authenticode, imposta le variabili d’ambiente prima di eseguire `npm run build:win`. Indica il percorso del certificato `.pfx` o `.p12` in `CSC_LINK` (o `WIN_CSC_LINK`) e la password in `CSC_KEY_PASSWORD`. electron-builder legge questi valori durante la compilazione.

#### Gatekeeper su macOS

Su macOS, `hardenedRuntime` è attivo. Il pacchetto non è autenticato da Apple, quindi Gatekeeper potrebbe impedirne l’apertura. Per richiedere l’autenticazione serve un account Apple Developer.

#### AppImage su Linux

Rendi eseguibile il file `AppImage` con `chmod +x` seguito dal nome del file, oppure usa un programma di avvio per AppImage. Se la tua distribuzione richiede `libfuse2` e la libreria non è installata, puoi estrarre l’app ed eseguirla dalla cartella estratta.

```bash
./Factory*.AppImage --appimage-extract
./squashfs-root/factory-manager
```

## Architettura

Factory Manager usa un database SQLite locale tramite [sql.js](https://sql.js.org/), una versione di SQLite compilata in WebAssembly. Il database si trova nella cartella dei dati utente di Electron.

- `electron/` contiene il processo principale. `main.js` gestisce la finestra e il ciclo di vita dell’app. `preload.js` espone le funzioni IPC tramite `window.satisfactory`. Le finestre usano l’isolamento del contesto e non hanno accesso diretto a Node.js. Il controllo degli aggiornamenti è in `update-check.js`. Il modulo `production-ui-state-store.js` salva in JSON lo stato della vista di produzione.
- `src/database/` contiene lo schema, le migrazioni e la logica di calcolo. I moduli `items.js`, `buildings.js`, `production-chains.js`, `auto-plan.js` e `auto-plan-energy.js` girano nel processo principale. L’interfaccia li usa tramite IPC. I dati iniziali si trovano in `seeds/`.
- `src/renderer/` contiene l’interfaccia. `index.html` carica direttamente i file con i tag `<script>`, senza bundler. Gli script condividono lo stesso ambito globale, quindi l’ordine di caricamento è importante.
- `src/locales/ui/` contiene le traduzioni dell’interfaccia. Le traduzioni del catalogo sono in `src/database/seeds/translations/`.
- `scripts/` contiene gli strumenti di importazione manuale (`npm run import:*`). Per i generatori archiviati, consulta [`scripts/archive/README.md`](scripts/archive/README.md).

Per le modifiche all’interfaccia, avvia l’app e prova le operazioni interessate.

## Community

Puoi partecipare al [gruppo Facebook di Factory Manager](https://www.facebook.com/groups/factorymanager).

## Crediti

[@loafdaddy](https://github.com/loafdaddy) ha contribuito alla pianificazione automatica della produzione e dell’energia e alla vista ad albero interattiva. La versione **2.0.0** ha integrato queste funzioni con la [PR #3](https://github.com/raffaelemaiorino/factory-manager/pull/3).

## Note legali

Factory Manager è un progetto indipendente e non ufficiale creato da appassionati. Non è affiliato a Coffee Stain Studios AB, Coffee Stain Publishing AB o ad altre società del gruppo Coffee Stain. Nessuna di queste società approva o sponsorizza il progetto, né è coinvolta nel suo sviluppo.

Satisfactory e i relativi nomi, marchi, loghi, immagini, icone, dati e contenuti appartengono a Coffee Stain Studios AB e/o ai rispettivi titolari. Factory Manager non rivendica alcun diritto su questi contenuti. I riferimenti servono esclusivamente a identificare il gioco e a pianificare le fabbriche.

Factory Manager non sostituisce Satisfactory, non consente di giocare e non distribuisce file o eseguibili del gioco. L’app è fornita così com’è, senza garanzie.
