/**
 * Parser pagine dettaglio SCIM
 * https://satisfactory-calculator.com/{locale}/items/detail/id/{gameId}/name/...
 */

const { buildingIdToSlug } = require('../src/database/seeds/building-slugs');

function labels(partial) {
  return {
    stackSize: 'Stack size',
    usedToBuild: 'Used to build',
    usedToCraft: 'Used to craft',
    alternatePrefix: /^(Alternate|Alternativ\w*|Alternative|Alternatif|Alternatywna|Alternativa|Альтернативн\w*|대체|代替|替代|البديل|روش دیگر)\s*:/i,
    ...partial,
  };
}

const LOCALE_LABELS = {
  ar: labels({ recipes: 'وصفات', alternateRecipes: 'الوصفات البديلة', usedToUnlock: 'يستخدم لفتح' }),
  cs: labels({ recipes: 'Recepty', alternateRecipes: 'Alternativní recepty', usedToUnlock: 'Používá se k odemknutí' }),
  da: labels({ recipes: 'Opskrifter', alternateRecipes: 'Alternative opskrifter', usedToUnlock: 'Bruges til at oplåse' }),
  de: labels({
    stackSize: 'Stapelgröße',
    recipes: 'Rezepte',
    alternateRecipes: 'Alternative Rezepte',
    usedToUnlock: 'Dient zum Freischalten von',
    usedToBuild: 'Benutzt zum Bauen',
    usedToCraft: 'Benutzt zur Herstellung',
  }),
  en: labels({ recipes: 'Recipes', alternateRecipes: 'Alternate recipes', usedToUnlock: 'Used to unlock' }),
  es: labels({
    stackSize: 'Tamaño de pila',
    recipes: 'Recetas',
    alternateRecipes: 'Recetas alternativas',
    usedToUnlock: 'Usado para desbloquear',
    usedToBuild: 'Usado para construir',
    usedToCraft: 'Usado para fabricar',
  }),
  fa: labels({ recipes: 'رسید ها', alternateRecipes: 'دستور العمل های جایگزین', usedToUnlock: 'برای باز کردن استفاده می شود' }),
  fi: labels({ recipes: 'Reseptit', alternateRecipes: 'Vaihtoehtoinen resepti', usedToUnlock: 'Käytä avataksesi' }),
  fr: labels({
    stackSize: 'Taille de la pile',
    recipes: 'Formules',
    alternateRecipes: 'Recettes alternatives',
    usedToUnlock: 'Utilisé pour débloquer',
    usedToBuild: 'Utilisé pour construire',
    usedToCraft: 'Utilisé pour la fabrication',
  }),
  he: labels({ recipes: 'מתכונים', alternateRecipes: 'מתכונים חלופיים', usedToUnlock: 'משמש לפתיחת' }),
  hu: labels({ recipes: 'Receptek', alternateRecipes: 'Alternatív receptek', usedToUnlock: 'Feloldja' }),
  it: labels({
    stackSize: 'Dimensione dello stack',
    recipes: 'Schemi',
    alternateRecipes: 'Alternare ricette',
    usedToUnlock: 'Usato per sbloccare',
    usedToBuild: 'Usato per costruire',
    usedToCraft: 'Usato per craftare',
    alternatePrefix: /^(Alternativo|Alternate)\s*:/i,
  }),
  ja: labels({
    stackSize: 'スタックサイズ',
    recipes: 'レシピ',
    alternateRecipes: '代替レシピ',
    usedToUnlock: 'アンロックに使用',
    usedToBuild: '建設に使用',
    usedToCraft: '製作に使用',
  }),
  ko: labels({
    stackSize: '스택 크기',
    recipes: '제작법',
    alternateRecipes: '대체 제작법',
    usedToUnlock: '해제 요구량',
    usedToBuild: '건설에 사용',
    usedToCraft: '제작 비용',
  }),
  nl: labels({
    stackSize: 'Stapelgrootte',
    recipes: 'Productiemethodes',
    alternateRecipes: 'Alternatieve recepten',
    usedToUnlock: 'Gebruikt om te ontgrendelen',
    usedToBuild: 'Gebruikt om te bouwen',
    usedToCraft: 'Gebruikt voor vervaardiging',
  }),
  no: labels({ recipes: 'Oppskrifter', alternateRecipes: 'Alternative oppskrifter', usedToUnlock: 'Brukes for å låse opp' }),
  pl: labels({
    stackSize: 'Rozmiar stosu',
    recipes: 'Receptury',
    alternateRecipes: 'Alternatywne receptury',
    usedToUnlock: 'Używane do odblokowania',
    usedToBuild: 'Używane do budowy',
    usedToCraft: 'Używane do wytwarzania',
  }),
  pt: labels({
    stackSize: 'Tamanho da pilha',
    recipes: 'Receitas',
    alternateRecipes: 'Receitas alternativas',
    usedToUnlock: 'Utilizado para desbloquear',
    usedToBuild: 'Usado para construir',
    usedToCraft: 'Usado para criar',
  }),
  ru: labels({
    stackSize: 'Размер стопки',
    recipes: 'Рецепты',
    alternateRecipes: 'Альтернативные чертежи',
    usedToUnlock: 'Используется для разблокировки',
    usedToBuild: 'Используется для строительства',
    usedToCraft: 'Используется при создании',
  }),
  sk: labels({ recipes: 'Recepty', alternateRecipes: 'Alternatívny recept', usedToUnlock: 'Potrebné na odomknutie' }),
  sv: labels({ recipes: 'Recept', alternateRecipes: 'Alternativa recept', usedToUnlock: 'Används för att låsa upp' }),
  th: labels({ recipes: 'วิธีการ', alternateRecipes: 'สูตรทางเลือก', usedToUnlock: 'ใช้เพื่อปลดล็อก' }),
  tr: labels({ recipes: 'Tarifler', alternateRecipes: 'Alternatif Tarifler', usedToUnlock: 'Kilidini açmak için kullanılır' }),
  uk: labels({ recipes: 'Кресленики', alternateRecipes: 'Альтернативні рецепти', usedToUnlock: 'Використовується для розблокування' }),
  zh: labels({
    stackSize: '堆叠数量',
    recipes: '配方',
    alternateRecipes: '替代配方',
    usedToUnlock: '用来解锁',
    usedToBuild: '用于建造',
    usedToCraft: '用于制作',
  }),
};

const ALTERNATE_NAME_RE =
  /^(Alternativo|Alternate|Alternativ\w*|Alternative|Alternatif|Alternatywna|Alternativa|Альтернативн\w*|代替|대체|替代|البديل|روش دیگر)\s*:/i;

const SCIM_NUMBER = String.raw`\d+(?:[\u00a0\u202f\u066c ]\d{3})*(?:[.,٫]\d+)?`;

function getLocaleLabels(locale = 'it') {
  const code = String(locale || 'it').toLowerCase();
  return LOCALE_LABELS[code] || LOCALE_LABELS.en;
}

function labelCandidates(locale = 'it') {
  const code = String(locale || 'it').toLowerCase();
  const ordered = [code, 'en', 'it'];
  const seen = new Set();
  const list = [];
  for (const key of ordered) {
    if (seen.has(key) || !LOCALE_LABELS[key]) continue;
    seen.add(key);
    list.push(LOCALE_LABELS[key]);
  }
  return list;
}

function decodeHtml(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\\'/g, "'");
}

function stripTags(html) {
  return decodeHtml(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').trim())
    .replace(/\s+/g, ' ')
    .trim();
}

function parseAmount(text) {
  const normalized = String(text)
    .replace(/[\u00a0\u202f\u066c\s]/g, '')
    .replace(/٫/g, '.')
    .replace(',', '.');
  return parseFloat(normalized);
}

function parseDescription(html) {
  const match = html.match(
    /<blockquote class="blockquote[^"]*">[\s\S]*?<em>([\s\S]*?)<\/em>[\s\S]*?<\/blockquote>/
  );
  if (!match) return '';
  return stripTags(match[1]);
}

function parseStackSize(html, locale = 'it') {
  for (const labels of labelCandidates(locale)) {
    const label = labels.stackSize.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = html.match(new RegExp(`${label}[\\s\\S]*?<strong>(\\d+)<\\/strong>`));
    if (match) return parseInt(match[1], 10);
  }
  return null;
}

function getRecipeArea(html, locale = 'it') {
  const endMarkers = ['An AnthorNet platform'];
  for (const labels of labelCandidates(locale)) {
    endMarkers.push(
      `<strong>${labels.usedToUnlock}</strong>`,
      `<strong>${labels.usedToBuild}</strong>`,
      `<strong>${labels.usedToCraft}</strong>`
    );
  }

  let end = html.length;
  for (const marker of endMarkers) {
    const idx = html.indexOf(marker);
    if (idx > 0 && idx < end) end = idx;
  }

  let start = -1;
  for (const labels of labelCandidates(locale)) {
    const schemiIdx = html.indexOf(`<strong>${labels.recipes}</strong>`);
    const altIdx = html.indexOf(`<strong>${labels.alternateRecipes}</strong>`);
    const starts = [schemiIdx, altIdx].filter((i) => i >= 0);
    if (starts.length) {
      start = Math.min(...starts);
      break;
    }
  }
  if (start < 0) return '';

  const areaStart = html.lastIndexOf('<div class="row">', start);
  return html.slice(areaStart >= 0 ? areaStart : start, end);
}

function parseIoColumn(columnHtml, locale = 'it', { fallback = true } = {}) {
  const items = [];
  const lang = String(locale || 'it');
  const regex = new RegExp(
    `<div><span class="ml-3 float-right"><em><small>\\((${SCIM_NUMBER})(m³)?\\s*/\\s*min\\)</small></em></span>(${SCIM_NUMBER})(m³)?x?<img[^>]+>\\s*<a href="/${lang}/items/detail/id/([^"]+)/name/[^"]*">`,
    'gi'
  );

  let match;
  while ((match = regex.exec(columnHtml)) !== null) {
    items.push({
      ratePerMin: parseAmount(match[1]),
      amount: parseAmount(match[3]),
      game_id: match[5],
      is_fluid: match[2] === 'm³' || match[4] === 'm³' ? 1 : 0,
    });
  }

  if (!items.length && fallback) {
    if (lang !== 'en') {
      const fromEn = parseIoColumn(columnHtml, 'en', { fallback: false });
      if (fromEn.length) return fromEn;
    }
    if (lang !== 'it') {
      const fromIt = parseIoColumn(columnHtml, 'it', { fallback: false });
      if (fromIt.length) return fromIt;
    }
  }

  return items;
}

function computeDuration(outputs, targetGameId) {
  const primary =
    outputs.find((o) => o.game_id === targetGameId) ?? outputs[0];
  if (!primary?.ratePerMin || !primary.amount) return 4;
  const duration = (60 * primary.amount) / primary.ratePerMin;
  return Math.round(duration * 100) / 100;
}

function mapIoEntries(entries, gameIdToSlug, isOutput) {
  return entries.map((entry, index) => ({
    slot: index + 1,
    item_slug: gameIdToSlug.get(entry.game_id) ?? entry.game_id,
    amount: entry.amount,
    is_fluid: entry.is_fluid,
    _game_id: entry.game_id,
    _isOutput: isOutput,
  }));
}

function parseIoRow(blockHtml, locale = 'it') {
  const marker = '<div class="row align-items-center">';
  let searchFrom = 0;

  while (true) {
    const start = blockHtml.indexOf(marker, searchFrom);
    if (start < 0) break;

    const nextRow = blockHtml.indexOf(marker, start + marker.length);
    const end = nextRow > 0 ? nextRow : blockHtml.length;
    const rowHtml = blockHtml.slice(start, end);

    if (!/\/[a-z]{2}\/items\/detail\/id\//.test(rowHtml)) {
      searchFrom = start + marker.length;
      continue;
    }

    const colParts = rowHtml.split('<div class="col-6');
    if (colParts.length >= 3) {
      const inputs = parseIoColumn(colParts[1], locale);
      const outputs = parseIoColumn(colParts[2], locale);
      if (inputs.length && outputs.length) {
        return { inputs, outputs };
      }
    }

    searchFrom = start + marker.length;
  }

  return null;
}

function extractRecipeCardHtml(html, cardTitle) {
  const marker = `<strong>${cardTitle}</strong>`;
  const idx = html.indexOf(marker);
  if (idx < 0) return '';

  const cardStart = html.lastIndexOf('<div class="card h-100">', idx);
  if (cardStart < 0) return '';

  const afterCard = html.slice(cardStart);
  const endMarkers = [
    afterCard.indexOf('<div class="card h-100">', 20),
    afterCard.indexOf('<div class="col-lg-6 mb-3">', 20),
    afterCard.indexOf('<strong>Usato per'),
    afterCard.indexOf('<strong>Used to'),
    afterCard.indexOf('<strong>Benutzt'),
    afterCard.indexOf('<strong>Utilisé'),
    afterCard.indexOf('<strong>Usado'),
  ].filter((i) => i > 0);

  const end = endMarkers.length ? Math.min(...endMarkers) : afterCard.length;
  return afterCard.slice(0, end);
}

function parseSchemaBlocks(cardHtml, targetGameId, gameIdToSlug, isAlternative, locale) {
  if (!cardHtml) return [];

  const blocks = cardHtml.split('<div class="card-body border-top">').slice(1);
  const schemas = [];

  blocks.forEach((block) => {
    const schema = parseRecipeBlock(
      block,
      targetGameId,
      gameIdToSlug,
      schemas.length,
      isAlternative,
      locale
    );
    if (schema) schemas.push(schema);
  });

  return schemas;
}

function parseRecipeBlock(
  blockHtml,
  targetGameId,
  gameIdToSlug,
  sortOrder,
  isAlternativeSection,
  locale = 'it'
) {
  const nameMatch = blockHtml.match(
    /<h5 class="card-title">\s*([\s\S]*?)\s*<\/h5>/
  );
  if (!nameMatch) return null;

  const name = stripTags(nameMatch[1]);
  const buildingMatch =
    blockHtml.match(
      new RegExp(`/${locale}/buildings/detail/id/([^"]+)/name/([^"]*)"`)
    ) ||
    blockHtml.match(/\/[a-z]{2}\/buildings\/detail\/id\/([^"]+)\/name\/([^"]*)"/);

  const ioRow = parseIoRow(blockHtml, locale);
  if (!ioRow) return null;

  const { inputs: inputEntries, outputs: outputEntries } = ioRow;

  const inputs = mapIoEntries(inputEntries, gameIdToSlug, false).map(
    ({ slot, item_slug, amount, is_fluid }) => ({
      slot,
      item_slug,
      amount,
      is_fluid,
    })
  );
  const outputs = mapIoEntries(outputEntries, gameIdToSlug, true).map(
    ({ slot, item_slug, amount, is_fluid }) => ({
      slot,
      item_slug,
      amount,
      is_fluid,
    })
  );

  const buildingId = buildingMatch?.[1] ?? '';
  const buildingName = decodeHtml(buildingMatch?.[2] ?? '').replace(/\+/g, ' ');

  return {
    name,
    is_alternative:
      isAlternativeSection || ALTERNATE_NAME_RE.test(name) ? 1 : 0,
    building_name: buildingName,
    building_slug: buildingIdToSlug(buildingId),
    duration: computeDuration(outputEntries, targetGameId),
    sort_order: sortOrder,
    inputs,
    outputs,
  };
}

function parseSchemas(html, targetGameId, gameIdToSlug, locale = 'it') {
  let schemas = [];

  for (const labels of labelCandidates(locale)) {
    const mainCard = extractRecipeCardHtml(html, labels.recipes);
    const altCard = extractRecipeCardHtml(html, labels.alternateRecipes);
    schemas = [
      ...parseSchemaBlocks(mainCard, targetGameId, gameIdToSlug, false, locale),
      ...parseSchemaBlocks(altCard, targetGameId, gameIdToSlug, true, locale),
    ];
    if (schemas.length) break;
  }

  schemas.forEach((schema, index) => {
    schema.sort_order = index;
  });

  return schemas;
}

function parseItemDetailPage(html, targetGameId, gameIdToSlug, options = {}) {
  const { includeSchemas = true, locale = 'it' } = options;

  return {
    game_id: targetGameId,
    description: parseDescription(html),
    stack_size: parseStackSize(html, locale),
    schemas: includeSchemas
      ? parseSchemas(html, targetGameId, gameIdToSlug, locale)
      : [],
  };
}

module.exports = {
  parseItemDetailPage,
  parseDescription,
  parseStackSize,
  parseSchemas,
  getRecipeArea,
  decodeHtml,
  buildingIdToSlug,
  getLocaleLabels,
  LOCALE_LABELS,
};
