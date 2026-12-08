import { test } from 'node:test';
import assert from 'node:assert/strict';
import { alternativeCards, content } from '../src/content/catalog.ts';
import { importedCards } from '../src/content/imported.ts';
import { validateContent } from '../src/content/validate.ts';
import { resolveWall, selectWall, validateAlternatives } from '../src/content/wall.ts';
import { createGame, transition } from '../src/game/game.ts';
import { loadGame, saveGame } from '../src/game/storage.ts';

test('the shipped wall has 30 valid cards, 300 unique fields and both answer types', () => {
  assert.deepEqual(validateContent(content), []);
  assert.equal(content.cards.length, 30);
  assert.equal(content.cards.flatMap(card => card.fields).length, 300);
  assert.deepEqual(new Set(content.cards.map(card => card.type)), new Set(['open', 'true-false']));
});

test('true/false statements have the correct truth value for their matching element', () => {
  const card = content.cards.find(item => item.id === 'science-easy');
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
  const musicFields = content.cards.filter(card => card.categoryId === 'music').flatMap(card => card.fields);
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
  const musicFields = content.cards.filter(card => card.categoryId === 'music').flatMap(card => card.fields);
  for (const [song, title] of [
    ['Africa', 'Africa_(Toto_song)'],
    ['Happy', 'Happy_(Pharrell_Williams_song)'],
    ['Umbrella', 'Umbrella_(song)'],
  ]) {
    const field = musicFields.find(item => item.hint.en === song);
    assert.equal(decodeURIComponent(field.sources[0].split('/').pop()), title);
  }
});

test('imported nonduplicate questions form valid playable alternatives', () => {
  assert.equal(importedCards.flatMap(card => card.fields).length, 257);
  assert.deepEqual(validateAlternatives(content, alternativeCards), []);
  const wall = selectWall(content, alternativeCards, () => 0);
  assert.equal(wall.length, 30);
  assert.equal(wall.filter(card => card.id.startsWith('import-')).length, 28);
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
