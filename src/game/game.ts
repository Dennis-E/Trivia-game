export type Mode = 'round-robin' | 'streak';
export type Phase = 'wall' | 'select' | 'open-selected' | 'open-revealed' | 'true-false' | 'streak-decision' | 'summary' | 'finished';

export interface Party {
  id: string;
  name: string;
  score: number;
}

export interface CardState {
  cardId: string;
  fields: string[];
  usedFields: string[];
  selectedField: string | null;
  active: string[];
  current: string;
  provisional: Record<string, number>;
}

export interface GameState {
  revision: number;
  mode: Mode;
  parties: Party[];
  cardIds: string[];
  usedCards: string[];
  choice: number;
  phase: Phase;
  card: CardState | null;
}

export type Action =
  | { type: 'choose-card'; cardId: string; fields: string[] }
  | { type: 'select-field'; fieldId: string; kind: 'open' | 'true-false' }
  | { type: 'reveal' }
  | { type: 'judge'; correct: boolean }
  | { type: 'answer-true-false'; answer: boolean; solution: boolean }
  | { type: 'continue-streak' }
  | { type: 'pass' }
  | { type: 'next-card' };

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

export function createGame(parties: Party[], cardIds: string[], mode: Mode): GameState {
  assert(parties.length >= 2 && parties.length <= 10, 'A game needs 2 to 10 parties.');
  assert(new Set(parties.map(party => party.id)).size === parties.length, 'Party IDs must be unique.');
  assert(parties.every(party => party.id && party.name && party.score === 0), 'Parties need IDs, names and zero starting scores.');
  assert(cardIds.length === 30 && new Set(cardIds).size === 30 && cardIds.every(Boolean), 'The wall needs 30 unique card IDs.');
  assert(mode === 'round-robin' || mode === 'streak', 'Invalid answer mode.');
  return { revision: 0, mode, parties: structuredClone(parties), cardIds: [...cardIds], usedCards: [], choice: 0, phase: 'wall', card: null };
}

function nextActive(state: GameState, card: CardState): string {
  const index = state.parties.findIndex(party => party.id === card.current);
  assert(index >= 0, 'Current party not found.');
  for (let offset = 1; offset <= state.parties.length; offset++) {
    const party = state.parties[(index + offset) % state.parties.length];
    assert(party, 'Party not found.');
    if (card.active.includes(party.id)) return party.id;
  }
  throw new Error('No active party remains.');
}

function bank(state: GameState, card: CardState, id: string): void {
  const party = state.parties.find(candidate => candidate.id === id);
  assert(party, 'Party not found.');
  const points = card.provisional[id];
  assert(points !== undefined, 'Provisional score not found.');
  party.score += points;
  card.provisional[id] = 0;
}

function finishIfComplete(state: GameState, card: CardState): boolean {
  if (card.usedFields.length !== card.fields.length && card.active.length !== 0) return false;
  for (const id of card.active) bank(state, card, id);
  state.phase = 'summary';
  return true;
}

function score(state: GameState, card: CardState, correct: boolean): void {
  assert(card.selectedField !== null, 'No field selected.');
  card.usedFields.push(card.selectedField);
  card.selectedField = null;
  if (correct) {
    const points = card.provisional[card.current];
    assert(points !== undefined, 'Provisional score not found.');
    card.provisional[card.current] = points + 1;
  } else {
    card.provisional[card.current] = 0;
    card.active = card.active.filter(id => id !== card.current);
  }
  if (finishIfComplete(state, card)) return;
  if (correct && state.mode === 'streak') {
    state.phase = 'streak-decision';
  } else {
    card.current = nextActive(state, card);
    state.phase = 'select';
  }
}

export function transition(previous: GameState, action: Action, expectedRevision: number): GameState {
  assert(previous.revision === expectedRevision, 'Action refers to an outdated game state.');
  const state = structuredClone(previous);
  if (action.type === 'choose-card') {
    assert(state.phase === 'wall', 'A card cannot be chosen now.');
    assert(state.cardIds.includes(action.cardId) && !state.usedCards.includes(action.cardId), 'Card is unavailable.');
    assert(action.fields.length === 10 && new Set(action.fields).size === 10 && action.fields.every(Boolean), 'A card needs ten unique fields.');
    const starter = state.parties[state.choice % state.parties.length]?.id;
    assert(starter, 'Starting party not found.');
    state.usedCards.push(action.cardId);
    state.card = {
      cardId: action.cardId, fields: [...action.fields], usedFields: [], selectedField: null,
      active: state.parties.map(party => party.id), current: starter,
      provisional: Object.fromEntries(state.parties.map(party => [party.id, 0]))
    };
    state.phase = 'select';
    state.revision++;
    return state;
  }

  const card = state.card;
  assert(card, 'There is no active card.');
  switch (action.type) {
    case 'select-field':
      assert(state.phase === 'select', 'A field cannot be selected now.');
      assert(card.fields.includes(action.fieldId) && !card.usedFields.includes(action.fieldId), 'Field is unavailable.');
      card.selectedField = action.fieldId;
      state.phase = action.kind === 'open' ? 'open-selected' : 'true-false';
      break;
    case 'reveal':
      assert(state.phase === 'open-selected', 'An open answer cannot be revealed now.');
      state.phase = 'open-revealed';
      break;
    case 'judge':
      assert(state.phase === 'open-revealed', 'An open answer cannot be judged now.');
      score(state, card, action.correct);
      break;
    case 'answer-true-false':
      assert(state.phase === 'true-false', 'A true/false answer cannot be judged now.');
      score(state, card, action.answer === action.solution);
      break;
    case 'continue-streak':
      assert(state.phase === 'streak-decision', 'The streak cannot continue now.');
      state.phase = 'select';
      break;
    case 'pass':
      assert(state.phase === 'select' || state.phase === 'streak-decision', 'Passing is not allowed now.');
      bank(state, card, card.current);
      card.active = card.active.filter(id => id !== card.current);
      if (!finishIfComplete(state, card)) {
        card.current = nextActive(state, card);
        state.phase = 'select';
      }
      break;
    case 'next-card':
      assert(state.phase === 'summary', 'The card has not ended.');
      state.choice++;
      state.card = null;
      state.phase = state.choice === state.parties.length * 3 ? 'finished' : 'wall';
      break;
  }
  state.revision++;
  return state;
}
