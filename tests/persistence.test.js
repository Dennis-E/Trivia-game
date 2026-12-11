import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGame, transition } from '../src/game/game.ts';
import { clearSession, loadGame, loadSession, saveGame, saveSession, SESSION_STORAGE_KEY } from '../src/game/storage.ts';
import bank from '../src/content/bank.json' with { type: 'json' };
import { selectCatalogWall } from '../src/content/wall.ts';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
}

function freshSession(language = 'both') {
  const content = selectCatalogWall(bank);
  const game = createGame(['A', 'B'].map(id => ({ id, name: id, score: 0 })), content.cards.map(card => card.id), 'round-robin');
  return { game, content, language };
}

test('new sessions default to Both and saved language preferences restore exactly', () => {
  const storage = memoryStorage();
  const session = freshSession();
  assert.equal(session.language, 'both');
  saveSession(storage, session);
  assert.equal(loadSession(storage).language, 'both');
});

function revealedGame() {
  const parties = ['A', 'B'].map(id => ({ id, name: id, score: 0 }));
  const cards = Array.from({ length: 30 }, (_, i) => `card-${i}`);
  const fields = Array.from({ length: 10 }, (_, i) => `field-${i}`);
  let state = createGame(parties, cards, 'round-robin');
  for (const action of [
    { type: 'choose-card', cardId: cards[0], fields },
    { type: 'select-field', fieldId: fields[0], kind: 'open' },
    { type: 'reveal-answer' },
  ]) state = transition(state, action, state.revision);
  return state;
}

function legacyGame(phase) {
  const parties = ['A', 'B'].map(id => ({ id, name: id, score: 0 }));
  const cardIds = Array.from({ length: 30 }, (_, i) => `card-${i}`);
  const fields = Array.from({ length: 10 }, (_, i) => `field-${i}`);
  const selected = ['open-selected', 'open-revealed', 'true-false'].includes(phase);
  const card = {
    cardId: cardIds[0], fields, usedFields: ['field-0'], selectedField: selected ? 'field-1' : null,
    active: ['A', 'B'], current: 'A', provisional: { A: 1, B: 0 },
  };
  if (phase === 'summary') { card.active = []; card.provisional.A = 0; parties[0].score = 1; }
  const completed = phase === 'wall' || phase === 'finished';
  return {
    revision: 3, choice: phase === 'finished' ? 6 : 0, mode: phase === 'streak-decision' ? 'streak' : 'round-robin',
    phase, parties, cardIds, usedCards: phase === 'finished' ? cardIds.slice(0, 6) : completed ? [] : [cardIds[0]],
    card: completed ? null : card,
  };
}

test('round trip preserves the revealed phase and subsequent judgment', () => {
  const storage = memoryStorage();
  const state = revealedGame();
  saveGame(storage, state);
  const restored = loadGame(storage);
  assert.deepEqual(restored, state);
  const judged = transition(restored, { type: 'judge', correct: true }, restored.revision);
  saveGame(storage, judged);
  const loaded = loadGame(storage);
  assert.equal(loaded.card.provisional.A, 1);
  assert.throws(() => transition(loaded, { type: 'judge', correct: true }, loaded.revision));
});

test('missing data is distinct from invalid or incompatible saved data', () => {
  const storage = memoryStorage();
  assert.equal(loadGame(storage), null);
  storage.setItem('quizrunde.game', '{');
  assert.throws(() => loadGame(storage), /saved game/i);
  storage.setItem('quizrunde.game', JSON.stringify({ version: 99, game: revealedGame() }));
  assert.throws(() => loadGame(storage), /version/i);
  storage.setItem('quizrunde.game', JSON.stringify({ version: 1, game: { phase: 'wall' } }));
  assert.throws(() => loadGame(storage), /invalid/i);
});

test('rejects inconsistent game state instead of persisting or restoring it', () => {
  const storage = memoryStorage();
  const state = revealedGame();
  state.card.selectedField = 'not-a-field';
  assert.throws(() => saveGame(storage, state), /invalid/i);
  storage.setItem('quizrunde.game', JSON.stringify({ version: 1, game: state }));
  assert.throws(() => loadGame(storage), /invalid/i);
});

test('storage read and write errors are surfaced', () => {
  const storage = {
    getItem() { throw new Error('read denied'); },
    setItem() { throw new Error('write denied'); },
  };
  assert.throws(() => loadGame(storage), /read denied/);
  assert.throws(() => saveGame(storage, revealedGame()), /write denied/);
});

test('party members survive reload for a rematch and invalid group data is rejected', () => {
  const storage = memoryStorage();
  const state = revealedGame();
  state.parties[0].symbol = '🦊';
  state.parties[0].members = [{ id: '1', name: 'Anna', avatar: '🦊' }];
  state.parties[1].symbol = '🐻';
  state.parties[1].members = [{ id: '2', name: 'Māris', avatar: '🐻' }];
  saveGame(storage, state);
  assert.deepEqual(loadGame(storage).parties, state.parties);
  state.parties[1].members[0].avatar = '🦊';
  assert.throws(() => saveGame(storage, state), /invalid/i);
});

test('version 1 selected phases migrate without changing the saved document or awarding points', () => {
  for (const phase of ['open-selected', 'open-revealed', 'true-false']) {
    const storage = memoryStorage();
    const legacy = legacyGame(phase);
    const raw = JSON.stringify({ version: 1, game: legacy });
    storage.setItem('quizrunde.game', raw);
    const migrated = loadGame(storage);
    assert.equal(storage.getItem('quizrunde.game'), raw);
    assert.equal(migrated.phase, 'revealed');
    assert.equal(migrated.card.selectedField, legacy.card.selectedField);
    assert.equal(migrated.card.provisional.A, 1);
    assert.deepEqual(migrated.card.results['field-0'], { outcome: 'unknown' });
    assert.notEqual(migrated.parties[0].color, migrated.parties[1].color);
  }
});

test('version 1 streak decision advances without awarding a second point', () => {
  const storage = memoryStorage();
  const legacy = legacyGame('streak-decision');
  storage.setItem('quizrunde.game', JSON.stringify({ version: 1, game: legacy }));
  const migrated = loadGame(storage);
  assert.equal(migrated.phase, 'select');
  assert.equal(migrated.card.current, 'B');
  assert.equal(migrated.card.provisional.A, 1);
  assert.deepEqual(migrated.card.results['field-0'], { outcome: 'unknown' });
});

test('all other valid version 1 phases migrate without changing progress', () => {
  for (const phase of ['wall', 'select', 'summary', 'finished']) {
    const storage = memoryStorage();
    const legacy = legacyGame(phase);
    storage.setItem('quizrunde.game', JSON.stringify({ version: 1, game: legacy }));
    const migrated = loadGame(storage);
    assert.equal(migrated.phase, phase);
    assert.equal(migrated.choice, legacy.choice);
    assert.deepEqual(migrated.usedCards, legacy.usedCards);
    assert.deepEqual(migrated.parties.map(p => p.score), legacy.parties.map(p => p.score));
    if (migrated.card) assert.deepEqual(migrated.card.results['field-0'], { outcome: 'unknown' });
  }
});

test('rejects mismatched field results, invalid owners and duplicate colors', () => {
  const storage = memoryStorage();
  const revealed = revealedGame();
  const judged = transition(revealed, { type: 'judge', correct: true }, revealed.revision);
  for (const mutate of [
    state => { delete state.card.results['field-0']; },
    state => { state.card.results['field-0'].partyId = 'missing'; },
    state => { state.parties[1].color = state.parties[0].color; },
    state => { state.card.selectedField = 'field-0'; state.phase = 'revealed'; },
  ]) {
    const invalid = structuredClone(judged);
    mutate(invalid);
    assert.throws(() => saveGame(storage, invalid), /invalid/i);
  }
});

test('version 2 preserves correct, incorrect and migrated unknown results with colors', () => {
  const storage = memoryStorage();
  storage.setItem('quizrunde.game', JSON.stringify({ version: 1, game: legacyGame('select') }));
  let state = loadGame(storage);
  state = transition(state, { type: 'select-field', fieldId: 'field-1', kind: 'true-false' }, state.revision);
  state = transition(state, { type: 'reveal-answer' }, state.revision);
  state = transition(state, { type: 'judge', correct: true }, state.revision);
  state = transition(state, { type: 'select-field', fieldId: 'field-2', kind: 'open' }, state.revision);
  state = transition(state, { type: 'reveal-answer' }, state.revision);
  state = transition(state, { type: 'judge', correct: false }, state.revision);
  saveGame(storage, state);
  const restored = loadGame(storage);
  assert.deepEqual(restored.card.results, {
    'field-0': { outcome: 'unknown' },
    'field-1': { outcome: 'correct', partyId: 'A' },
    'field-2': { outcome: 'incorrect' },
  });
  assert.deepEqual(restored.parties.map(p => p.color), [0, 1]);
  assert.equal(restored.card.current, 'A');
});

test('session round trip preserves exact wall, pending clue, and each language preference', () => {
  for (const language of ['en', 'lv', 'both']) {
    const storage = memoryStorage();
    const session = freshSession(language);
    let game = transition(session.game, {
      type: 'choose-card',
      cardId: session.content.cards[0].id,
      fields: session.content.cards[0].fields.map(field => field.id),
    }, session.game.revision);
    game = transition(game, {
      type: 'select-field',
      fieldId: session.content.cards[0].fields[0].id,
      kind: session.content.cards[0].type,
    }, game.revision);
    saveSession(storage, { ...session, game });
    const restored = loadSession(storage);
    assert.deepEqual(restored, { ...session, game });
    assert.equal(restored.game.phase, 'selected');
    assert.deepEqual(restored.content.cards.map(card => card.id), game.cardIds);
  }
});

test('session validation rejects bad versions, language, content references, and malformed JSON', () => {
  const storage = memoryStorage();
  const session = freshSession();
  saveSession(storage, session);
  const valid = JSON.parse(storage.getItem(SESSION_STORAGE_KEY));
  for (const invalid of [
    { ...valid, version: 99 },
    { ...valid, language: 'de' },
    { ...valid, game: { ...valid.game, cardIds: ['missing', ...valid.game.cardIds.slice(1)] } },
    { ...valid, content: { ...valid.content, cards: [] } },
  ]) {
    storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(invalid));
    assert.throws(() => loadSession(storage));
  }
  storage.setItem(SESSION_STORAGE_KEY, '{');
  assert.throws(() => loadSession(storage), /invalid JSON/i);
});

test('confirmed session clearing removes only the game-owned key', () => {
  const storage = memoryStorage();
  storage.setItem(SESSION_STORAGE_KEY, 'game');
  storage.setItem('unrelated', 'preserve');
  clearSession(storage);
  assert.equal(storage.getItem(SESSION_STORAGE_KEY), null);
  assert.equal(storage.getItem('unrelated'), 'preserve');
});

test('session storage read, write, and removal failures remain visible to callers', () => {
  const storage = {
    getItem() { throw new Error('read denied'); },
    setItem() { throw new Error('write denied'); },
    removeItem() { throw new Error('remove denied'); },
  };
  assert.throws(() => loadSession(storage), /read denied/);
  assert.throws(() => saveSession(storage, freshSession()), /write denied/);
  assert.throws(() => clearSession(storage), /remove denied/);
});
