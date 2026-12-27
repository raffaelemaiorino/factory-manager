'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { parseItemDetailPage } = require('../scripts/scim-detail-parser');

const html = `
<blockquote class="blockquote"><em>Used for crafting.</em></blockquote>
<div class="card h-100">
  <strong>Alternate recipes</strong>
  <div class="card-body border-top">
    <h5 class="card-title">Alternate: Biocoal</h5>
    <a href="/en/buildings/detail/id/Build_ConstructorMk1_C/name/Constructor">Constructor</a>
    <div class="row align-items-center">
      <div class="col-6"><div><span class="ml-3 float-right"><em><small>(37.5 / min)</small></em></span>5x<img src="x" /> <a href="/en/items/detail/id/Desc_GenericBiomass_C/name/Biomass">Biomass</a></div></div>
      <div class="col-6"><div><span class="ml-3 float-right"><em><small>(45 / min)</small></em></span>6x<img src="x" /> <a href="/en/items/detail/id/Desc_Coal_C/name/Coal">Coal</a></div></div>
    </div>
  </div>
</div>
`;

describe('scim detail parser', () => {
  it('parses English recipes with decimal rates', () => {
    const slugMap = new Map([
      ['Desc_Coal_C', 'coal'],
      ['Desc_GenericBiomass_C', 'generic-biomass'],
    ]);
    const parsed = parseItemDetailPage(html, 'Desc_Coal_C', slugMap, { locale: 'en' });
    assert.equal(parsed.description, 'Used for crafting.');
    assert.equal(parsed.schemas.length, 1);
    assert.equal(parsed.schemas[0].name, 'Alternate: Biocoal');
    assert.equal(parsed.schemas[0].inputs[0].amount, 5);
    assert.equal(parsed.schemas[0].outputs[0].item_slug, 'coal');
  });

  it('parses NBSP thousands and Arabic decimal separators', () => {
    const localized = `
<div class="card h-100">
  <strong>Recipes</strong>
  <div class="card-body border-top">
    <h5 class="card-title">Biomass (Alien Protein)</h5>
    <a href="/cs/buildings/detail/id/Build_ConstructorMk1_C/name/Constructor">Constructor</a>
    <div class="row align-items-center">
      <div class="col-6"><div><span class="ml-3 float-right"><em><small>(15 / min)</small></em></span>1x<img src="x" /> <a href="/cs/items/detail/id/Desc_AlienProtein_C/name/Protein">Protein</a></div></div>
      <div class="col-6"><div><span class="ml-3 float-right"><em><small>(1\u00a0500 / min)</small></em></span>100x<img src="x" /> <a href="/cs/items/detail/id/Desc_GenericBiomass_C/name/Biomass">Biomass</a></div></div>
    </div>
  </div>
</div>
<div class="card h-100">
  <strong>Alternate recipes</strong>
  <div class="card-body border-top">
    <h5 class="card-title">Alternate: Coated Iron Plate</h5>
    <a href="/no/buildings/detail/id/Build_AssemblerMk1_C/name/Assembler">Assembler</a>
    <div class="row align-items-center">
      <div class="col-6"><div><span class="ml-3 float-right"><em><small>(37٫5 / min)</small></em></span>5x<img src="x" /> <a href="/no/items/detail/id/Desc_IronIngot_C/name/Ingot">Ingot</a></div></div>
      <div class="col-6"><div><span class="ml-3 float-right"><em><small>(75 / min)</small></em></span>10x<img src="x" /> <a href="/no/items/detail/id/Desc_IronPlate_C/name/Plate">Plate</a></div></div>
    </div>
  </div>
</div>
`;
    const biomass = parseItemDetailPage(localized, 'Desc_GenericBiomass_C', new Map(), { locale: 'cs' });
    assert.equal(biomass.schemas.length, 1);
    assert.equal(biomass.schemas[0].outputs[0].amount, 100);
    const plate = parseItemDetailPage(localized, 'Desc_IronPlate_C', new Map(), { locale: 'no' });
    assert.equal(plate.schemas.length, 1);
    assert.equal(plate.schemas[0].inputs[0].amount, 5);
  });
});
