import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalogReviewBinding, effectiveReviewState, validateCatalog, validateContent, validateFieldReview } from '../src/content/validate.ts';

const localized = text => ({ en: `EN ${text}`, lv: `LV ${text}` });
function fixture() {
  const categories = Array.from({ length: 6 }, (_, i) => ({ id: `c${i}`, name: localized(`category ${i}`) }));
  const difficulties = Array.from({ length: 5 }, (_, i) => ({ id: `d${i}`, name: localized(`difficulty ${i}`) }));
  const cards = categories.flatMap(category => difficulties.map(difficulty => ({
    id: `${category.id}-${difficulty.id}`,
    categoryId: category.id,
    difficultyId: difficulty.id,
    type: 'open',
    prompt: localized('prompt'),
    fields: Array.from({ length: 10 }, (_, i) => ({
      id: `${category.id}-${difficulty.id}-f${i}`,
      hint: localized(`hint ${i}`),
      solution: localized(`solution ${i}`),
      variants: [],
      sources: ['https://example.org/reference'],
    })),
  })));
  return { categories, difficulties, cards };
}

test('accepts a complete 6-by-5 wall with 10 bilingual sourced fields per card', () => {
  assert.deepEqual(validateContent(fixture()), []);
});

test('rejects duplicate positions, card IDs and field IDs', () => {
  const content = fixture();
  content.cards[1].difficultyId = content.cards[0].difficultyId;
  content.cards[2].id = content.cards[0].id;
  content.cards[3].fields[0].id = content.cards[0].fields[0].id;
  const errors = validateContent(content);
  assert.ok(errors.some(error => error.includes('position')));
  assert.ok(errors.some(error => error.includes('card id')));
  assert.ok(errors.some(error => error.includes('field id')));
});

test('rejects incomplete translations, placeholders and missing fields', () => {
  const content = fixture();
  content.cards[0].fields[0].hint.lv = '  ';
  content.cards[0].fields[1].solution.en = 'TODO';
  content.cards[1].fields.pop();
  const errors = validateContent(content);
  assert.ok(errors.some(error => error.includes('hint')));
  assert.ok(errors.some(error => error.includes('solution')));
  assert.ok(errors.some(error => error.includes('ten fields')));
});

test('rejects missing or unsafe sources and invalid true/false solutions', () => {
  const content = fixture();
  content.cards[0].fields[0].sources = [];
  content.cards[0].fields[1].sources = ['javascript:alert(1)'];
  content.cards[1].type = 'true-false';
  const errors = validateContent(content);
  assert.ok(errors.filter(error => error.includes('source')).length >= 2);
  assert.ok(errors.some(error => error.includes('truth')));
});

test('rejects repeated hints in a card and invalid localized answer variants', () => {
  const content = fixture();
  content.cards[0].fields[1].hint = content.cards[0].fields[0].hint;
  content.cards[0].fields[2].variants = [{ en: 'answer', lv: 'TBD' }];
  const errors = validateContent(content);
  assert.ok(errors.some(error => error.includes('repeated hint')));
  assert.ok(errors.some(error => error.includes('variant')));
});

function catalogFixture() {
  const difficulties = Array.from({ length: 5 }, (_, i) => ({ id: `d${i}`, name: localized(`difficulty ${i}`) }));
  const concepts = difficulties.map(d => ({
    id: `concept-${d.id}`, categoryId: 'category', difficultyId: d.id,
    prompt: localized(`prompt ${d.id}`), description: localized(`description ${d.id}`),
  }));
  const checks = Object.fromEntries(
    ['facts', 'sources', 'translation', 'readability', 'age', 'duplicates', 'reuse']
      .map(check => [check, { decision: 'pass', evidence: `Fixture evidence for ${check}` }]),
  );
  const fields = Array.from({ length: 10 }, (_, i) => ({
    id: `field-${i}`, categoryId: 'category', conceptId: concepts[0].id,
    duplicateKey: `question-${i}`, hint: localized(`hint ${i}`),
    solution: localized(`solution ${i}`), variants: [],
    sources: [{ url: 'https://example.org/source', claim: 'fixture claim', accessedOn: '2026-01-01', attribution: 'fixture', reuseBasis: 'original' }],
    teenRelevant: true,
    review: { state: 'approved', reviewer: 'fixture', role: 'fixture', reviewedOn: '2026-01-01', checks: structuredClone(checks), contentBinding: '' },
  }));
  const catalog = {
    categories: [{ id: 'category', name: localized('category'), editorialStatus: 'active', conceptIds: concepts.map(c => c.id) }],
    difficulties, concepts, fields,
    cards: [{ id: 'card', categoryId: 'category', conceptId: concepts[0].id, difficultyId: difficulties[0].id, type: 'open', prompt: localized('card prompt'), fieldIds: fields.map(f => f.id) }],
    legacyDispositions: [],
  };
  for (const field of fields) field.review.contentBinding = catalogReviewBinding(catalog, field);
  return catalog;
}

test('catalog rejects invalid references, duplicate IDs, unsafe sources and incomplete bilingual fields', () => {
  const catalog = catalogFixture();
  assert.deepEqual(validateCatalog(catalog), []);
  catalog.cards[0].fieldIds[0] = 'missing';
  catalog.fields[1].id = catalog.fields[2].id;
  catalog.fields[3].hint.lv = '';
  catalog.fields[4].sources[0].url = 'javascript:alert(1)';
  const errors = validateCatalog(catalog);
  assert.ok(errors.some(error => error.includes('missing')));
  assert.ok(errors.some(error => error.includes('duplicate')));
  assert.ok(errors.some(error => error.includes('hint')));
  assert.ok(errors.some(error => error.includes('source')));
});

test('catalog true/false cards require boolean truth and consistent compatible fields', () => {
  const catalog = catalogFixture();
  catalog.cards[0].type = 'true-false';
  catalog.fields[0].truth = 'true';
  assert.ok(validateCatalog(catalog).some(error => error.includes('truth')));
});

test('approval requires all checks, current binding and valid UTC recheck date', () => {
  const catalog = catalogFixture();
  const field = catalog.fields[0];
  assert.deepEqual(validateFieldReview(catalog, field, '2026-01-02'), []);
  for (const check of Object.keys(field.review.checks)) {
    const original = field.review.checks[check];
    delete field.review.checks[check];
    assert.ok(validateFieldReview(catalog, field, '2026-01-02').some(error => error.includes(check)), check);
    field.review.checks[check] = original;
  }
  field.solution.lv = 'changed';
  assert.ok(validateFieldReview(catalog, field, '2026-01-02').some(error => error.includes('binding')));
  assert.equal(effectiveReviewState(catalog, field, '2026-01-02'), 'needs-review');
  field.review.contentBinding = catalogReviewBinding(catalog, field);
  field.recheckOn = '2026-02-30';
  assert.ok(validateFieldReview(catalog, field, '2026-03-01').some(error => error.includes('recheck')));
  field.recheckOn = '2026-02-28';
  field.review.contentBinding = catalogReviewBinding(catalog, field);
  assert.ok(validateFieldReview(catalog, field, '2026-03-01').some(error => error.includes('expired')));
  assert.equal(effectiveReviewState(catalog, field, '2026-03-01'), 'needs-review');
});

test('review bindings detect changes to each substantive field and card property', () => {
  const changes = [
    c => { c.categories[0].name.lv = 'changed'; },
    c => { c.concepts[0].prompt.en = 'changed'; },
    c => { c.cards[0].prompt.en = 'changed'; },
    c => { c.cards[0].type = 'true-false'; c.fields[0].truth = true; },
    c => { c.fields[0].hint.en = 'changed'; },
    c => { c.fields[0].variants.push(localized('variant')); },
    c => { c.fields[0].sources[0].claim = 'changed'; },
    c => { c.fields[0].fact = localized('fact'); },
    c => { c.fields[0].teenRelevant = false; },
    c => { c.fields[0].duplicateKey = 'another-question'; },
    c => { c.fields[0].timeScope = '2026'; c.fields[0].recheckOn = '2027-01-01'; },
  ];
  for (const change of changes) {
    const catalog = catalogFixture();
    change(catalog);
    assert.ok(validateFieldReview(catalog, catalog.fields[0], '2026-01-02')
      .some(error => error.includes('binding')));
  }
});

test('draft or structurally incomplete records do not become approved', () => {
  const catalog = catalogFixture();
  const field = catalog.fields[0];
  field.review.state = 'draft';
  assert.ok(validateFieldReview(catalog, field, '2026-01-02').length);
  field.review.state = 'approved';
  field.hint.lv = '';
  field.sources[0].reuseBasis = '';
  assert.ok(validateFieldReview(catalog, field, '2026-01-02').length);
  assert.throws(() => validateFieldReview(catalog, field, 'not-a-date'), /Invalid UTC review date/);
});
