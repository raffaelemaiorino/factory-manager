'use strict';

const { describe, it, before } = require('node:test');
const assert = require('node:assert/strict');
const { getSharedTestDatabase, findItemBySlug } = require('./helpers/test-db');
const { setAppLocale } = require('../src/database/i18n');
const { getItemSchemas } = require('../src/database/schemas');
const { localizeDbError } = require('../src/locales/ui/db-errors');

describe('catalog i18n', () => {
  let db;
  const noop = () => {};

  before(async () => {
    db = await getSharedTestDatabase();
  });

  it('shows English coal description and recipe names', () => {
    setAppLocale(db, noop, 'en');
    const coal = findItemBySlug(db, 'coal');
    assert.equal(
      coal.description,
      'Mainly used as fuel for vehicles & Coal-Powered Generators, or in Steel production.'
    );
    const names = getItemSchemas(db, coal.id).map((schema) => schema.name);
    assert.ok(names.includes('Alternate: Biocoal'));
    assert.ok(names.every((name) => !/^Alternativo:/.test(name)));
  });

  it('matches Danish compacted coal even when SCIM omits the alternate flag', () => {
    setAppLocale(db, noop, 'da');
    const coal = findItemBySlug(db, 'compacted-coal');
    const names = getItemSchemas(db, coal.id).map((schema) => schema.name);
    assert.ok(names.includes('Komprimeret kul'));
  });

  it('localizes Italian database errors for English UI', () => {
    assert.equal(localizeDbError('Risorsa non trovata', 'en'), 'Resource not found.');
    assert.equal(localizeDbError('SCHEMA_TYPE_MISMATCH:energy', 'en'), 'SCHEMA_TYPE_MISMATCH:energy');
  });
});
