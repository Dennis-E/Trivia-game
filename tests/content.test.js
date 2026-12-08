import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContent } from '../src/content/validate.ts';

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
