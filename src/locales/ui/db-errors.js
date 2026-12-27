'use strict';

const { t } = require('./index');

const EXACT = {
  'Database not initialized': 'errors.db.notInitialized',
  'Risorsa non trovata': 'errors.db.resourceNotFound',
  'Il nome è obbligatorio': 'errors.nameRequired',
  'Schema energia non trovato': 'errors.db.energyPlanNotFound',
  'Generatore non supportato': 'errors.db.generatorUnsupported',
  'Generatore non trovato': 'errors.db.generatorNotFound',
  'Risorsa non valida': 'errors.db.resourceInvalid',
  'Questo generatore non richiede la risorsa indicata': 'errors.db.generatorResourceMismatch',
  'Estrazione non valida': 'errors.db.extractionInvalid',
  'Schema di produzione non valido': 'errors.db.productionPlanInvalid',
  'File schema non valido': 'errors.db.schemaFileInvalid',
  'Formato file non riconosciuto (atteso schema energia)': 'errors.db.expectedEnergyFile',
  'Formato file non riconosciuto (atteso schema di produzione)': 'errors.db.expectedProductionFile',
  'Combustibile non supportato': 'errors.db.fuelUnsupported',
  'Target combustibile non valido': 'errors.db.fuelTargetInvalid',
  'Target MW non valido': 'errors.db.mwTargetInvalid',
  'Risorsa acqua non trovata': 'errors.db.waterNotFound',
  'Rate non valido': 'errors.db.rateInvalid',
  'Schema di produzione non trovato': 'errors.db.productionPlanNotFound',
  'Seleziona almeno un prodotto obiettivo': 'errors.db.targetRequired',
  'Auto-plan interrotto: possibile ciclo nelle ricette': 'errors.db.autoPlanCycle',
  'Schema non trovato': 'errors.db.planNotFound',
  'Schema risorsa non valido': 'errors.db.resourceStepInvalid',
  'Output non valido': 'errors.db.outputInvalid',
  'Numero macchine non valido': 'errors.db.machineCountInvalid',
  'Schema risorsa non trovato': 'errors.db.resourceStepNotFound',
  'Overclock non valido (1–250%)': 'errors.db.overclockInvalid',
  'Raggruppamento non valido': 'errors.db.groupInvalid',
  'Raggruppamento non trovato': 'errors.db.groupNotFound',
  'Ordine schemi risorsa non valido': 'errors.db.stepOrderInvalid',
  'Ordine raggruppamenti non valido': 'errors.db.groupOrderInvalid',
  'Non puoi rinominare «Senza gruppo»': 'errors.db.cannotRenameUngrouped',
  'Il nome del raggruppamento è obbligatorio': 'errors.groupNameRequired',
  'Questo schema non richiede la risorsa indicata': 'errors.db.stepResourceMismatch',
  'Non puoi collegare uno schema risorsa a sé stesso': 'errors.db.cannotLinkSelf',
  'Schema produttore non valido': 'errors.db.producerInvalid',
  'Seleziona una risorsa estraibile valida': 'errors.db.extractableRequired',
  'Estrazione non trovata': 'errors.db.extractionNotFound',
  'Categoria non valida': 'errors.db.categoryInvalid',
  'Contenuto schema mancante': 'errors.db.schemaContentMissing',
  'Il nome dello schema è obbligatorio': 'errors.db.schemaNameRequired',
  'Tempo di andata non valido': 'errors.db.outboundInvalid',
  'Tempo di ritorno non valido': 'errors.db.returnInvalid',
  'Tipo di trasporto non valido': 'errors.db.transportTypeInvalid',
  'Trasporto non trovato': 'errors.db.transportNotFound',
  'Seleziona acqua o carbone': 'errors.db.waterOrCoal',
  'PNG non valido': 'errors.invalidPng',
  'Immagine troppo grande': 'errors.imageTooLarge',
  'File JSON non valido': 'errors.invalidJson',
};

const PATTERNS = [
  [/^Locale non supportato: (.+)$/, 'errors.db.localeUnsupported', (m) => ({ code: m[1] })],
  [/^L'estrazione selezionata non produce (.+)$/, 'errors.db.extractionDoesNotProduce', (m) => ({ slug: m[1] })],
  [/^«(.+)» non produce (.+)$/, 'errors.db.producerDoesNotProduce', (m) => ({ name: m[1], slug: m[2] })],
  [/^Risorsa estrazione non trovata: (.+)$/, 'errors.db.extractionResourceMissing', (m) => ({ slug: m[1] })],
  [/^Impossibile dimensionare l'estrazione di «(.+)»$/, 'errors.db.cannotScaleExtraction', (m) => ({ name: m[1] })],
  [/^Risorsa combustibile non trovata: (.+)$/, 'errors.db.fuelNotFound', (m) => ({ slug: m[1] })],
  [/^Auto-plan combustibile incompleto per «(.+)»$/, 'errors.db.fuelAutoPlanIncomplete', (m) => ({ name: m[1] })],
  [/^Risorsa sconosciuta: (.+)$/, 'errors.db.unknownResource', (m) => ({ slug: m[1] })],
  [/^Impossibile dimensionare la produzione di «(.+)»$/, 'errors.db.cannotScaleProduction', (m) => ({ name: m[1] })],
  [/^Esiste già un raggruppamento «(.+)»$/, 'errors.db.groupExists', (m) => ({ name: m[1] })],
  [/^Risorsa schema non trovata: (.+)$/, 'errors.db.stepResourceMissing', (m) => ({ slug: m[1] })],
  [/^Nessuna ricetta disponibile per «(.+)»$/, 'errors.db.noRecipe', (m) => ({ name: m[1] })],
  [/^File troppo grande \(max (\d+) MB\)$/, 'errors.db.fileTooLarge', (m) => ({ max: m[1] })],
  [
    /^Schema troppo grande \(max (\d+) elementi tra estrazioni, schemi, generatori e collegamenti\)$/,
    'errors.db.schemaTooLarge',
    (m) => ({ max: m[1] }),
  ],
  [/^Generatore non supportato: (.+)$/, 'errors.db.generatorUnsupportedNamed', (m) => ({ slug: m[1] })],
];

function localizeDbError(message, locale = 'en') {
  const text = String(message || '');
  if (!text || text.startsWith('SCHEMA_TYPE_MISMATCH:')) return text;
  if (EXACT[text]) return t(EXACT[text], locale);
  for (const [pattern, key, vars] of PATTERNS) {
    const match = text.match(pattern);
    if (match) return t(key, locale, vars(match));
  }
  return text;
}

module.exports = { localizeDbError };
