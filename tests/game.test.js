import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, transition, rankings } from '../src/game/game.ts';

const cards = Array.from({ length: 30 }, (_, i) => `card-${i}`);
const fields = Array.from({ length: 10 }, (_, i) => `field-${i}`);
const parties = count => Array.from({ length: count }, (_, i) => ({ id: String.fromCharCode(65 + i), name: String.fromCharCode(65 + i), score: 0 }));
const step = (state, action) => transition(state, action, state.revision);
const start = (mode = 'round-robin', count = 2) => step(createGame(parties(count), cards, mode), { type: 'choose-card', cardId: cards[0], fields });
const answer = (state, field, correct) => {
  state = step(state, { type: 'select-field', fieldId: fields[field], kind: 'open' });
  state = step(state, { type: 'reveal-answer' });
  return step(state, { type: 'judge', correct });
};

test('competition rankings share places without changing parties', () => {
  for (const [scores, expected] of [
    [[9, 7], [1, 2]],
    [[9, 9, 7], [1, 1, 3]],
    [[9, 7, 7, 5], [1, 2, 2, 4]],
    [Array(10).fill(0), Array(10).fill(1)],
  ]) {
    const players = scores.map((score, i) => ({ id: `${i}`, name: `Player ${i}`, score }));
    const before = structuredClone(players);
    assert.deepEqual(rankings(players).map(item => item.rank), expected);
    assert.deepEqual(players, before);
  }
});

test('selecting a field keeps the answer hidden until explicit reveal and records judgment once', () => {
  let state = start();
  state = step(state, { type: 'select-field', fieldId: fields[0], kind: 'true-false' });
  assert.equal(state.phase, 'selected');
  assert.equal(state.card.selectedField, fields[0]);
  assert.throws(() => step(state, { type: 'judge', correct: true }));
  state = step(state, { type: 'reveal-answer' });
  assert.equal(state.phase, 'revealed');
  assert.equal(state.card.provisional.A, 0);
  state = step(state, { type: 'judge', correct: true });
  assert.deepEqual(state.card.results[fields[0]], { outcome: 'correct', partyId: 'A' });
  assert.equal(state.card.current, 'B');
  assert.throws(() => step(state, { type: 'judge', correct: true }));
});

test('incorrect answers keep earlier field ownership and advance to the next active party', () => {
  let state = start('round-robin', 3);
  state = step(state, { type: 'select-field', fieldId: fields[0], kind: 'open' });
  state = step(state, { type: 'reveal-answer' });
  state = step(state, { type: 'judge', correct: true });
  state = step(state, { type: 'select-field', fieldId: fields[1], kind: 'open' });
  state = step(state, { type: 'reveal-answer' });
  state = step(state, { type: 'judge', correct: false });
  assert.equal(state.card.current, 'C');
  assert.deepEqual(state.card.results[fields[0]], { outcome: 'correct', partyId: 'A' });
  assert.deepEqual(state.card.results[fields[1]], { outcome: 'incorrect' });
});

test('round-robin: pass secures only the passing party, an error ends the card', () => {
  let state = start();
  state = answer(state, 0, true);
  state = answer(state, 1, true);
  state = answer(state, 2, true);
  state = step(state, { type: 'pass' });
  state = answer(state, 3, false);
  assert.equal(state.phase, 'summary');
  assert.deepEqual(state.parties.map(p => p.score), [0, 1]);
});

test('three parties continue the same card after a wrong answer', () => {
  let state = start('round-robin', 3);
  state = answer(state, 0, true);
  state = answer(state, 1, false);
  assert.equal(state.card.current, 'C');
  assert.deepEqual(state.card.active, ['A', 'C']);
  assert.equal(state.card.usedFields.length, 2);
});

test('wrong tenth answer loses only current party points and banks remaining party once', () => {
  let state = createGame(parties(2).reverse(), cards, 'round-robin');
  state = step(state, { type: 'choose-card', cardId: cards[0], fields });
  for (let i = 0; i < 9; i++) state = answer(state, i, true);
  assert.equal(state.card.current, 'A');
  state = answer(state, 9, false);
  assert.equal(state.phase, 'summary');
  assert.deepEqual(state.parties.map(p => p.score), [5, 0]);
  assert.throws(() => step(state, { type: 'judge', correct: true }));
});

test('a correct tenth answer banks all still-active provisional points', () => {
  let state = start();
  for (let i = 0; i < 10; i++) state = answer(state, i, true);
  assert.equal(state.phase, 'summary');
  assert.deepEqual(state.parties.map(p => p.score), [5, 5]);
  assert.deepEqual(state.card.provisional, { A: 0, B: 0 });
});

test('three rounds maintain fixed choice order and consume distinct cards for 2–10 parties', () => {
  for (let count = 2; count <= 10; count++) {
    let state = createGame(parties(count), cards, 'round-robin');
    for (let i = 0; i < count * 3; i++) {
      state = step(state, { type: 'choose-card', cardId: cards[i], fields });
      assert.equal(state.card.current, parties(count)[i % count].id);
      for (let j = 0; j < count; j++) state = step(state, { type: 'pass' });
      assert.equal(state.phase, 'summary');
      state = step(state, { type: 'next-card' });
      if (state.phase === 'wall') assert.throws(() => step(state, { type: 'choose-card', cardId: cards[i], fields }));
    }
    assert.equal(state.phase, 'finished');
    assert.equal(state.usedCards.length, count * 3);
  }
});

test('revealed answer cannot be passed or judged twice, including after serialization', () => {
  let state = start();
  state = step(state, { type: 'select-field', fieldId: fields[0], kind: 'open' });
  state = step(state, { type: 'reveal-answer' });
  state = JSON.parse(JSON.stringify(state));
  assert.throws(() => step(state, { type: 'pass' }));
  state = step(state, { type: 'judge', correct: true });
  state = JSON.parse(JSON.stringify(state));
  assert.throws(() => step(state, { type: 'judge', correct: true }));
  assert.equal(state.card.provisional.A, 1);
});

test('a stale double pass cannot skip the next party', () => {
  let state = start('round-robin', 3);
  const revision = state.revision;
  state = transition(state, { type: 'pass' }, revision);
  assert.equal(state.card.current, 'B');
  assert.throws(() => transition(state, { type: 'pass' }, revision), /outdated/);
  assert.equal(state.card.current, 'B');
});

test('true/false is judged manually and a single remaining party can continue', () => {
  let state = start();
  state = step(state, { type: 'pass' });
  state = step(state, { type: 'select-field', fieldId: fields[0], kind: 'true-false' });
  state = step(state, { type: 'reveal-answer' });
  state = step(state, { type: 'judge', correct: true });
  assert.equal(state.card.current, 'B');
  assert.equal(state.card.provisional.B, 1);
  state = step(state, { type: 'pass' });
  assert.equal(state.parties[1].score, 1);
});

test('selected clue can be returned without scoring and stale reveal cannot be repeated', () => {
  let state = start();
  state = step(state, { type: 'select-field', fieldId: fields[0], kind: 'open' });
  const selectedRevision = state.revision;
  state = step(state, { type: 'return-to-selection' });
  assert.equal(state.phase, 'select');
  assert.equal(state.card.selectedField, null);
  assert.deepEqual(state.card.usedFields, []);
  assert.deepEqual(state.card.provisional, { A: 0, B: 0 });
  assert.throws(() => transition(state, { type: 'reveal-answer' }, selectedRevision));
  state = step(state, { type: 'select-field', fieldId: fields[0], kind: 'open' });
  state = step(state, { type: 'reveal-answer' });
  assert.throws(() => step(state, { type: 'reveal-answer' }));
  state = step(state, { type: 'return-to-selection' });
  assert.equal(state.phase, 'select');
  assert.equal(state.card.selectedField, null);
  assert.deepEqual(state.card.usedFields, []);
  assert.deepEqual(state.card.provisional, { A: 0, B: 0 });
});
