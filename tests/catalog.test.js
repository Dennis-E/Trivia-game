import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alternativeCards, content, deriveReviewedCatalog } from '../src/content/catalog.ts';
import { importedCards } from '../src/content/imported.ts';
import { validateContent } from '../src/content/validate.ts';
import { resolveWall, selectCatalogWall, selectWall, validateAlternatives } from '../src/content/wall.ts';
import { createGame, transition } from '../src/game/game.ts';
import { loadGame, saveGame } from '../src/game/storage.ts';
import { questionConcept } from '../src/content/concepts.ts';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { catalogReviewBinding, validateCatalog } from '../src/content/validate.ts';

function randomSeed(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

test('selected open and true-false fields retain picture metadata without mutating the catalog', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const first = selectCatalogWall(bank, randomSeed(87654321));
  const image = {
    asset: 'test123.webp', description: { en: 'A pictured object', lv: 'Attēlots priekšmets' },
    provenance: {
      creator: 'Fixture creator', sourceUrl: 'https://example.org/image',
      license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      attribution: 'Fixture credit', modifications: 'None', evidence: 'Fixture evidence',
      sha256: 'a'.repeat(64),
    },
  };
  const open = first.cards.find(card => card.type === 'open').fields[0];
  const truth = first.cards.find(card => card.type === 'true-false').fields[0];
  for (const field of [open, truth]) bank.fields.find(item => item.id === field.id).image = structuredClone(image);
  const before = JSON.stringify(bank);
  const second = selectCatalogWall(bank, randomSeed(87654321));
  for (const field of [open, truth]) {
    assert.deepEqual(second.cards.flatMap(card => card.fields).find(item => item.id === field.id).image, image);
  }
  assert.equal(JSON.stringify(bank), before);
});

test('bundled picture clues match recorded file hashes and survive selection', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const images = bank.fields.filter(field => field.image);
  assert.ok(images.length > 0);
  for (const field of images) {
    const bytes = readFileSync(new URL(`../public/quiz-images/${field.image.asset}`, import.meta.url));
    if (/\.jpe?g$/.test(field.image.asset)) assert.deepEqual([...bytes.subarray(0, 3)], [0xff, 0xd8, 0xff], field.id);
    if (/\.png$/.test(field.image.asset)) assert.deepEqual([...bytes.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], field.id);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), field.image.provenance.sha256, field.id);
  }
  const allowed = new Set(['bonn', 'music', 'screen', 'sport', 'world', 'science']);
  for (const category of bank.categories) if (!allowed.has(category.id)) category.editorialStatus = 'rejected';
  const wall = selectCatalogWall(bank, randomSeed(87654321));
  const selected = wall.cards.flatMap(card => card.fields).find(field => field.id === 'bonn:landmarks:3');
  assert.deepEqual(selected.image, bank.fields.find(field => field.id === selected.id).image);
});

test('picture clues are mixed into existing categories and both animal cards are selectable', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const picturedCategories = new Set(bank.fields.filter(field => field.image).map(field => field.categoryId));
  assert.deepEqual(picturedCategories, new Set(['music', 'screen', 'bonn', 'wild']));
  assert.ok(!bank.categories.some(category => /^(pictures?|images?)$/i.test(category.id)));

  const alternatives = bank.cards.filter(card => card.conceptId === 'wild:quirky-animals');
  assert.equal(alternatives.length, 2);
  const [original, added] = alternatives;
  assert.equal(added.fieldIds.length, 10);
  assert.ok(added.fieldIds.every(id => !original.fieldIds.includes(id)));
  const newFields = added.fieldIds.map(id => bank.fields.find(field => field.id === id));
  assert.ok(newFields.every(field => field.image && field.duplicateKey && field.hint.en && field.hint.lv));
  assert.equal(new Set(newFields.map(field => field.solution.en.toLowerCase())).size, 10);

  const allowed = new Set(['wild', 'music', 'screen', 'bonn', 'sport', 'world']);
  for (const category of bank.categories) if (!allowed.has(category.id)) category.editorialStatus = 'rejected';
  const seen = new Set();
  for (let seed = 1; seed <= 30; seed++) {
    const wall = selectCatalogWall(bank, randomSeed(seed * 20000003));
    const chosen = wall.cards.find(card => alternatives.some(candidate => candidate.id === card.id));
    seen.add(chosen.id);
    for (const field of chosen.fields) {
      assert.deepEqual(field.image, bank.fields.find(item => item.id === field.id).image);
    }
  }
  assert.deepEqual(seen, new Set(alternatives.map(card => card.id)));
});

test('selects six categories and complete unique cards from the unified catalog', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const before = JSON.stringify(bank);
  assert.ok(bank.categories.length > 6, 'the category draw needs more than six available categories');
  const categoriesSeen = new Set();
  const cardsSeen = new Set();
  for (let seed = 1; seed <= 100; seed++) {
    const seedValue = seed * 20000003;
    const selected = selectCatalogWall(bank, randomSeed(seedValue));
    assert.deepEqual(validateContent(selected), []);
    assert.equal(selected.categories.length, 6);
    assert.equal(new Set(selected.categories.map(category => category.id)).size, 6);
    assert.equal(new Set(selected.cards.flatMap(card => card.fields.map(field => field.id))).size, 300);
    for (const category of selected.categories) categoriesSeen.add(category.id);
    for (const card of selected.cards) cardsSeen.add(card.id);
    assert.deepEqual(selected, selectCatalogWall(bank, randomSeed(seedValue)));
  }
  assert.equal(categoriesSeen.size, bank.categories.length);
  assert.equal(cardsSeen.size, bank.cards.length);
  assert.equal(JSON.stringify(bank), before);
});

test('category selection reports invalid randomness and insufficient playable categories', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  assert.throws(() => selectCatalogWall(bank, () => 1), /random/i);
  for (const category of bank.categories.slice(5)) category.editorialStatus = 'rejected';
  assert.throws(() => selectCatalogWall(bank, () => 0), /six|6/i);
});

test('selection excludes rejected fields and detects curated duplicates', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const nature = bank.categories.find(category => category.id === 'nature');
  const card = bank.cards.find(item => item.categoryId === nature.id);
  const field = bank.fields.find(item => item.id === card.fieldIds[0]);
  field.review.state = 'rejected';
  const selected = selectCatalogWall(bank, randomSeed(87654321));
  assert.ok(!selected.categories.some(category => category.id === nature.id));
  field.review.state = 'draft';
  const other = bank.fields.find(item => item.id === card.fieldIds[1]);
  field.duplicateKey = 'same-question';
  other.duplicateKey = 'same-question';
  assert.throws(() => selectCatalogWall(bank, randomSeed(87654321)), /repeated question/i);
});

test('new themed categories each provide five playable bilingual concepts', () => {
  for (const newIds of [['latvia', 'bonn', 'games'], ['wild', 'word-fun', 'create']]) {
    const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
    const allowed = new Set([...newIds, 'music', 'screen', 'sport']);
    for (const category of bank.categories) {
      if (!allowed.has(category.id)) category.editorialStatus = 'rejected';
    }
    const selected = selectCatalogWall(bank, randomSeed(87654321));
    assert.equal(selected.categories.length, 6);
    for (const id of newIds) {
      const category = bank.categories.find(item => item.id === id);
      assert.equal(new Set(category.conceptIds).size, 5);
      const cards = selected.cards.filter(card => card.categoryId === id);
      assert.equal(cards.length, 5);
      assert.deepEqual(new Set(cards.map(card => bank.cards.find(item => item.id === card.id).conceptId)), new Set(category.conceptIds));
      for (const card of cards) {
        assert.equal(card.fields.length, 10);
        for (const field of card.fields) {
          assert.ok(field.hint.en && field.hint.lv && field.solution.en && field.solution.lv);
          assert.ok(field.sources.length > 0);
        }
      }
    }
  }
});

test('wordplay reversals and anagrams use exactly the given letters', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  for (const conceptId of ['word-fun:reverse', 'word-fun:anagrams']) {
    const fields = bank.fields.filter(field => field.conceptId === conceptId);
    assert.equal(fields.length, 10);
    for (const field of fields) {
      const word = field.hint.en.split(' → ')[0];
      const answer = field.solution.en;
      assert.equal(field.solution.lv, answer, field.id);
      const expected = conceptId.endsWith(':reverse') ? [...word].reverse() : [...word].sort();
      const actual = conceptId.endsWith(':reverse') ? [...answer] : [...answer].sort();
      assert.deepEqual(actual, expected, field.id);
    }
  }
});

test('maths cards vary the ten tasks instead of repeating one template', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const fields = new Map(bank.fields.map(field => [field.id, field]));
  const cards = bank.cards.filter(card => card.categoryId === 'puzzles');
  assert.equal(bank.fields.filter(field => field.categoryId === 'puzzles').length, 100);
  for (const card of cards) {
    const hints = card.fieldIds.map(id => fields.get(id).hint.en.toLowerCase());
    assert.equal(hints.length, 10, card.id);
    assert.equal(new Set(hints).size, 10, card.id);
  }

  const cardHints = id => bank.cards.find(card => card.id === id).fieldIds.map(fieldId => fields.get(fieldId).hint.en);
  const percentageTypes = cardHints('puzzles:percentages:card-2').map(hint =>
    /what number\?|original price/i.test(hint) ? 'find-base' :
      /what percentage|percentage increase/i.test(hint) ? 'find-rate' :
        /increase|discount|tax/i.test(hint) ? 'change' : 'find-part');
  assert.ok(new Set(percentageTypes).size >= 3);

  const fractionHints = cardHints('puzzles:fractions:card-2');
  assert.ok(fractionHints.some(hint => /simplify/i.test(hint)));
  assert.ok(fractionHints.some(hint => hint.includes('+')));
  assert.ok(fractionHints.some(hint => hint.includes('−')));
  assert.ok(fractionHints.some(hint => hint.includes('÷')));
  assert.ok(fractionHints.some(hint => /what fraction/i.test(hint)));

  for (const cardId of ['puzzles:sequences:card-1', 'puzzles:sequences:card-2']) {
    const differencePatterns = cardHints(cardId).map(hint => {
      const values = hint.match(/\d+/g).map(Number);
      return values.slice(1).map((value, index) => value - values[index]).join(',');
    });
    assert.ok(new Set(differencePatterns).size >= 8, cardId);
  }

  const masterHints = [
    ...cardHints('puzzles:time-conversion:card-1'),
    ...cardHints('puzzles:time-conversion:card-2'),
  ];
  assert.ok(masterHints.some(hint => /\bd\b/.test(hint)));
  assert.ok(masterHints.some(hint => /\bfrom\b/i.test(hint)));
  assert.ok(masterHints.some(hint => /[+−×]/.test(hint)));
  assert.ok(masterHints.some(hint => /\bs\b/.test(hint)));
  assert.ok(masterHints.some(hint => /[2-9]\s*d\b/.test(hint)));

  for (const [id, answer] of [
    ['puzzles:products:18', '36'],
    ['puzzles:percentages:14', '138'],
    ['puzzles:fractions:13', '5/6'],
    ['puzzles:sequences:15', '120'],
    ['puzzles:time-conversion:12', '14892'],
    ['puzzles:time-conversion:16', '9900'],
  ]) {
    assert.equal(fields.get(id).solution.en, answer, id);
    assert.ok(fields.get(id).solution.lv, id);
  }
});

test('every candidate at different levels has a different question concept', () => {
  const candidates = [...content.cards, ...alternativeCards];
  for (const category of content.categories) {
    const categoryCards = candidates.filter(card => card.categoryId === category.id);
    for (const card of categoryCards) {
      for (const other of categoryCards) {
        if (card.difficultyId !== other.difficultyId) {
          assert.notEqual(questionConcept(card), questionConcept(other), `${card.id} / ${other.id}`);
        }
      }
    }
  }
});

test('migration preserves every legacy field, card prompt and filler reference without asserting review', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const cards = [...content.cards, ...alternativeCards];
  const legacyFields = new Map(cards.flatMap(card => card.fields).map(field => [field.id, field]));
  const migrated = new Map(bank.fields.map(field => [field.id, field]));
  const dispositions = new Map(bank.legacyDispositions.map(item => [item.oldId, item]));
  const importedIds = new Set(importedCards.flatMap(card => card.fields).map(field => field.id));
  assert.equal(importedIds.size, 257);
  assert.equal([...legacyFields.keys()].filter(id => !importedIds.has(id)).length, 300);
  assert.equal(legacyFields.size, 557);
  assert.equal(migrated.size, bank.fields.length);
  assert.ok(migrated.size >= 557);
  assert.equal(dispositions.size, 557);
  assert.equal(cards.flatMap(card => card.fields).length - legacyFields.size, 23);
  assert.deepEqual(validateCatalog(bank), []);
  for (const [id, field] of legacyFields) {
    const record = migrated.get(id);
    assert.ok(record, id);
    assert.deepEqual({ id: record.id, hint: record.hint, solution: record.solution, variants: record.variants,
      sources: record.sources.map(source => source.url), ...(record.fact === undefined ? {} : { fact: record.fact }),
      ...(record.truth === undefined ? {} : { truth: record.truth }) }, field);
    assert.deepEqual(dispositions.get(id), { oldId: id, canonicalId: id, outcome: 'unchanged', reason: 'Unreviewed legacy field retained without changes.' });
    assert.equal(record.review.state, 'draft');
    assert.equal(record.teenRelevant, null);
    assert.equal(record.duplicateKey, null);
  }
  for (const card of cards) {
    const record = bank.cards.find(item => item.id === card.id);
    assert.deepEqual(record.prompt, card.prompt);
    assert.deepEqual(record.fieldIds, card.fields.map(field => field.id));
  }
  const originalFoodPrompt = importedCards.find(card => card.id === 'import-c5-1').prompt;
  assert.deepEqual(bank.cards.find(card => card.id === 'import-c5-1').legacyPrompt, originalFoodPrompt);
  bank.fields.reverse();
  bank.cards.reverse();
  assert.deepEqual(validateCatalog(bank), []);
  assert.deepEqual(new Map(bank.legacyDispositions.map(item => [item.oldId, item.canonicalId])), new Map([...dispositions].map(([id, entry]) => [id, entry.canonicalId])));
});

test('legacy dispositions reject missing references and duplicate or undocumented mappings', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  bank.legacyDispositions[0].canonicalId = 'missing';
  bank.legacyDispositions[1].oldId = bank.legacyDispositions[2].oldId;
  bank.legacyDispositions[3].outcome = 'excluded';
  bank.legacyDispositions[3].reason = '';
  bank.legacyDispositions[4].outcome = 'merged';
  bank.legacyDispositions[4].canonicalId = 'missing-merge-target';
  const errors = validateCatalog(bank);
  assert.ok(errors.some(error => error.includes('missing canonical')));
  assert.ok(errors.some(error => error.includes('duplicate')));
  assert.ok(errors.some(error => error.includes('invalid disposition')));
  assert.ok(errors.some(error => error.includes('missing-merge-target') || error.includes(bank.legacyDispositions[4].oldId)));
});

test('derived view quarantines unreviewed content and reflects a synthetically reviewed correction', () => {
  const bank = JSON.parse(readFileSync(new URL('../src/content/bank.json', import.meta.url), 'utf8'));
  const card = bank.cards[0];
  const category = bank.categories.find(item => item.id === card.categoryId);
  category.editorialStatus = 'active';
  const fields = card.fieldIds.map(id => bank.fields.find(item => item.id === id));
  const checks = Object.fromEntries(['facts', 'sources', 'translation', 'readability', 'age', 'duplicates', 'reuse']
    .map(name => [name, { decision: 'pass', evidence: `Synthetic test ${name}` }]));
  for (const field of fields) {
    field.duplicateKey = `synthetic-${field.id}`;
    field.teenRelevant = true;
    field.sources = field.sources.map(source => ({ ...source, claim: 'test claim', accessedOn: '2026-01-01', attribution: 'test', reuseBasis: 'test' }));
    field.review = { state: 'approved', reviewer: 'test fixture', role: 'test fixture', reviewedOn: '2026-01-01', checks };
  }
  fields[0].solution.en = 'synthetic corrected answer';
  for (const field of fields) field.review.contentBinding = catalogReviewBinding(bank, field);
  const view = deriveReviewedCatalog(bank, '2026-01-02');
  assert.equal(view.cards.find(item => item.id === card.id).fields[0].solution.en, 'synthetic corrected answer');
  assert.equal(view.cards.length, 1);
  assert.ok(view.exclusions.some(error => error.includes('not approved')));
  fields[0].solution.en = 'edited after review';
  const edited = deriveReviewedCatalog(bank, '2026-01-02');
  assert.ok(!edited.cards.some(item => item.id === card.id));
  assert.ok(edited.exclusions.some(error => error.includes('binding changed')));
});

test('rejects repeated concepts including reversed capital questions and unknown prompts', () => {
  const world = alternativeCards.find(card => card.id === 'world-easy');
  const duplicate = { ...world, id: 'duplicate-capitals', difficultyId: 'easy' };
  assert.ok(validateAlternatives(content, [...alternativeCards, duplicate])
    .some(error => error.includes('question concept repeats')));
  const unknown = { ...content.cards[0], id: 'unknown-prompt', prompt: { en: 'A new question?', lv: 'Jauns jautājums?' } };
  assert.ok(validateAlternatives(content, [...alternativeCards, unknown])
    .some(error => error.includes('unrecognized question concept')));
  const other = content.cards.find(card => card.categoryId === 'music' && card.difficultyId === 'easy');
  const reused = {
    ...other,
    id: 'reused-field',
    fields: other.fields.map((field, index) => index ? field : { ...field, id: alternativeCards.find(c => c.id === 'music-master').fields[0].id }),
  };
  assert.ok(validateAlternatives(content, [...alternativeCards, reused])
    .some(error => error.includes('field can occur at multiple positions')));
});

test('hundreds of distinct source questions remain available without repeating a concept in a wall', () => {
  const candidates = [...content.cards, ...alternativeCards];
  const questions = new Map();
  for (const card of candidates) {
    for (const field of card.fields) {
      const key = `${card.categoryId}|${questionConcept(card)}|${field.hint.en.trim().toLowerCase()}`;
      const previous = questions.get(key);
      if (previous) assert.equal(previous, field.id, `Duplicated question: ${key}`);
      questions.set(key, field.id);
    }
  }
  assert.ok(questions.size >= 500);
  const observed = new Set();
  for (let seed = 0; seed < 100; seed++) {
    let value = seed + 1;
    const wall = selectWall(content, alternativeCards, () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    });
    assert.deepEqual(validateContent({ ...content, cards: wall }), []);
    observed.add(wall.find(card => card.categoryId === 'music' && card.difficultyId === 'warmup').id);
    for (const category of content.categories) {
      const concepts = wall.filter(card => card.categoryId === category.id).map(questionConcept);
      assert.equal(new Set(concepts).size, 5);
    }
  }
  assert.ok(observed.size > 1, 'new games can draw different question cards');
});

test('the shipped wall has 30 valid cards, 300 unique fields and both answer types', () => {
  assert.deepEqual(validateContent(content), []);
  assert.equal(content.cards.length, 30);
  assert.equal(content.cards.flatMap(card => card.fields).length, 300);
  assert.deepEqual(new Set(content.cards.map(card => card.type)), new Set(['open', 'true-false']));
});

test('true/false statements have the correct truth value for their matching element', () => {
  const card = [...content.cards, ...alternativeCards].find(item => item.id === 'science-easy');
  assert.equal(card.type, 'true-false');
  const expected = new Map([
    ['Na', 'Sodium'], ['K', 'Potassium'], ['Cl', 'Chlorine'], ['Mg', 'Magnesium'], ['Al', 'Aluminium'],
    ['Si', 'Silicon'], ['P', 'Phosphorus'], ['S', 'Sulfur'], ['Zn', 'Zinc'], ['I', 'Iodine'],
  ]);
  for (const field of card.fields) {
    const [symbol, element] = field.hint.en.split(' — ');
    assert.equal(field.truth, expected.get(symbol) === element);
    assert.equal(field.solution.en, field.truth ? 'True' : 'False');
  }
});

test('known alternative performers are shown for songs with multiple famous versions', () => {
  const musicFields = [...content.cards, ...alternativeCards].filter(card => card.categoryId === 'music').flatMap(card => card.fields);
  for (const [song, performer] of [
    ['I Will Always Love You', 'Dolly Parton'],
    ['Respect', 'Otis Redding'],
    ['Hound Dog', 'Big Mama Thornton'],
  ]) {
    const field = musicFields.find(item => item.hint.en === song);
    assert.ok(field.variants.some(variant => variant.en === performer && variant.lv === performer));
  }
});

test('ambiguous song titles link to their song articles', () => {
  const musicFields = [...content.cards, ...alternativeCards].filter(card => card.categoryId === 'music').flatMap(card => card.fields);
  for (const [song, title] of [
    ['Africa', 'Africa_(Toto_song)'],
    ['Happy', 'Happy_(Pharrell_Williams_song)'],
    ['Umbrella', 'Umbrella_(song)'],
  ]) {
    const field = musicFields.find(item => item.hint.en === song);
    assert.equal(decodeURIComponent(field.sources[0].split('/').pop()), title);
  }
});

test('imported nonduplicate questions remain available in valid playable cards', () => {
  assert.equal(importedCards.flatMap(card => card.fields).length, 257);
  assert.deepEqual(validateAlternatives(content, alternativeCards), []);
  const wall = selectWall(content, alternativeCards, () => 0);
  assert.equal(wall.length, 30);
  const availableIds = new Set([...content.cards, ...alternativeCards].map(card => card.id));
  assert.ok(importedCards.every(card => availableIds.has(card.id)));
  assert.deepEqual(resolveWall(content, alternativeCards, wall.map(card => card.id)), wall);
  assert.equal(resolveWall(content, alternativeCards, [...wall.map(card => card.id).slice(1), wall[0].id]), null);
});

test('selected alternatives and an active field survive save and resume', () => {
  const wall = selectWall(content, alternativeCards, () => 0);
  const card = wall.find(item => item.id === 'import-c0-2');
  let game = createGame([{ id: 'a', name: 'A', score: 0 }, { id: 'b', name: 'B', score: 0 }], wall.map(item => item.id), 'round-robin');
  game = transition(game, { type: 'choose-card', cardId: card.id, fields: card.fields.map(field => field.id) }, game.revision);
  game = transition(game, { type: 'select-field', fieldId: card.fields[0].id, kind: card.type }, game.revision);
  const storage = { value: null, setItem(_key, value) { this.value = value; }, getItem() { return this.value; } };
  saveGame(storage, game);
  const resumed = loadGame(storage);
  const resolved = resolveWall(content, alternativeCards, resumed.cardIds);
  assert.equal(resumed.card.selectedField, card.fields[0].id);
  assert.equal(resolved.find(item => item.id === card.id).fields[0].hint.en, card.fields[0].hint.en);
  assert.ok(resolveWall(content, alternativeCards, content.cards.map(item => item.id)));
});
