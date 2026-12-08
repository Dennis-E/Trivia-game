import type { CardState, FieldResult, GameState, Party } from './types.ts';

const KEY = 'quizrunde.game';
const VERSION = 2;
const phases = ['wall', 'select', 'open-selected', 'open-revealed', 'true-false', 'streak-decision', 'summary', 'finished'];

type Store = Pick<Storage, 'getItem' | 'setItem'>;
type LegacyCard = Omit<CardState, 'results'>;
type LegacyGame = Omit<GameState, 'mode' | 'phase' | 'card'> & {
  mode: 'round-robin' | 'streak';
  phase: 'wall' | 'select' | 'open-selected' | 'open-revealed' | 'true-false' | 'streak-decision' | 'summary' | 'finished';
  card: LegacyCard | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function integer(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function strings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string' && item.length > 0) && new Set(value).size === value.length;
}

function party(value: unknown): value is Party {
  return isRecord(value) && typeof value.id === 'string' && value.id.length > 0 &&
    typeof value.name === 'string' && value.name.trim().length > 0 && integer(value.score) &&
    (value.symbol === undefined || (typeof value.symbol === 'string' && value.symbol.length > 0)) &&
    (value.members === undefined || (Array.isArray(value.members) && value.members.length > 0 &&
      value.members.every(member => isRecord(member) && typeof member.id === 'string' && member.id.length > 0 &&
        typeof member.name === 'string' && member.name.trim().length > 0 &&
        typeof member.avatar === 'string' && member.avatar.length > 0)));
}

function validLegacy(value: unknown): value is LegacyGame {
  if (!isRecord(value) || !integer(value.revision) || !integer(value.choice) ||
      (value.mode !== 'round-robin' && value.mode !== 'streak') ||
      typeof value.phase !== 'string' || !phases.includes(value.phase) ||
      !Array.isArray(value.parties) || value.parties.length < 2 || value.parties.length > 10 ||
      !value.parties.every(party) ||
      !strings(value.cardIds) || value.cardIds.length !== 30 || !strings(value.usedCards)) return false;
  const partyIds = value.parties.map(p => p.id);
  const cardIds = value.cardIds;
  if (new Set(partyIds).size !== partyIds.length || value.usedCards.some(id => !cardIds.includes(id))) return false;
  const withMembers = value.parties.filter(p => p.members !== undefined);
  if (withMembers.length > 0) {
    if (withMembers.length !== value.parties.length) return false;
    const groups = withMembers.map(p => p.members ?? []);
    const members = groups.flat();
    const sizes = groups.map(group => group.length);
    if (members.length < 2 || members.length > 10 ||
        new Set(members.map(member => member.id)).size !== members.length ||
        new Set(members.map(member => member.avatar)).size !== members.length ||
        (!sizes.every(size => size === 1) &&
          (!sizes.every(size => size >= 2) || Math.max(...sizes) - Math.min(...sizes) > 1))) return false;
  }
  const completed = value.phase === 'wall' || value.phase === 'finished';
  if (value.choice > partyIds.length * 3 || value.usedCards.length !== value.choice + (completed ? 0 : 1)) return false;
  if (value.phase === 'finished') return value.choice === partyIds.length * 3 && value.card === null;
  if (value.choice >= partyIds.length * 3) return false;
  if (value.phase === 'wall') return value.card === null;

  const card = value.card;
  if (!isRecord(card) || typeof card.cardId !== 'string' || card.cardId !== value.usedCards.at(-1) ||
      !strings(card.fields) || card.fields.length !== 10 || !strings(card.usedFields) ||
      !strings(card.active) || typeof card.current !== 'string' ||
      !partyIds.includes(card.current) || !isRecord(card.provisional)) return false;
  const { fields, usedFields, active, provisional } = card;
  if (usedFields.some(id => !fields.includes(id)) ||
      active.some(id => !partyIds.includes(id)) ||
      Object.keys(provisional).length !== partyIds.length ||
      !partyIds.every(id => integer(provisional[id]) && (active.includes(id) || provisional[id] === 0))) return false;

  const selected = value.phase === 'open-selected' || value.phase === 'open-revealed' || value.phase === 'true-false';
  if (selected) {
    if (typeof card.selectedField !== 'string' || !fields.includes(card.selectedField) || usedFields.includes(card.selectedField)) return false;
  } else if (card.selectedField !== null) return false;
  if (value.phase === 'summary') {
    return (usedFields.length === 10 || active.length === 0) && partyIds.every(id => provisional[id] === 0);
  }
  if (usedFields.length === 10 || !active.includes(card.current)) return false;
  return value.phase !== 'streak-decision' || value.mode === 'streak';
}

function validGame(value: unknown): value is GameState {
  if (!isRecord(value) || value.mode !== 'round-robin' ||
      !['wall', 'select', 'revealed', 'summary', 'finished'].includes(String(value.phase))) return false;
  const legacyView = { ...value, phase: value.phase === 'revealed' ? 'open-revealed' : value.phase };
  if (!validLegacy(legacyView) || !Array.isArray(value.parties) || !value.parties.every(party)) return false;
  const colors = value.parties.map(p => p.color);
  const parties = value.parties;
  if (!colors.every(color => integer(color) && color < 10) || new Set(colors).size !== colors.length) return false;
  if (value.card === null) return true;
  if (!isRecord(value.card) || !isRecord(value.card.results) || !strings(value.card.usedFields)) return false;
  const results = value.card.results;
  if (Object.keys(results).length !== value.card.usedFields.length) return false;
  return value.card.usedFields.every(id => {
    const result = results[id];
    if (!isRecord(result)) return false;
    if (result.outcome === 'correct') return typeof result.partyId === 'string' && parties.some(p => p.id === result.partyId);
    return (result.outcome === 'incorrect' || result.outcome === 'unknown') && result.partyId === undefined;
  });
}

function migrate(game: LegacyGame): GameState {
  const parties = game.parties.map((p, index) => ({ ...p, color: index }));
  let phase: GameState['phase'];
  switch (game.phase) {
    case 'open-selected':
    case 'open-revealed':
    case 'true-false': phase = 'revealed'; break;
    case 'streak-decision': phase = 'select'; break;
    default: phase = game.phase;
  }
  const card = game.card ? {
    ...game.card,
    results: Object.fromEntries(game.card.usedFields.map(id => [id, { outcome: 'unknown' } satisfies FieldResult])),
  } : null;
  if (game.phase === 'streak-decision' && card) {
    const index = parties.findIndex(p => p.id === card.current);
    for (let offset = 1; offset <= parties.length; offset++) {
      const next = parties[(index + offset) % parties.length];
      if (next && card.active.includes(next.id)) {
        card.current = next.id;
        break;
      }
    }
  }
  return { ...game, mode: 'round-robin', parties, phase, card };
}

export function saveGame(storage: Store, game: GameState): void {
  if (!validGame(game)) throw new Error('Invalid game state; nothing was saved.');
  storage.setItem(KEY, JSON.stringify({ version: VERSION, game }));
}

export function loadGame(storage: Store): GameState | null {
  const raw = storage.getItem(KEY);
  if (raw === null) return null;
  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch (error) {
    throw new Error('Saved game contains invalid JSON.', { cause: error });
  }
  if (!isRecord(saved)) throw new Error('Invalid saved game state.');
  if (saved.version === 1) {
    if (!validLegacy(saved.game)) throw new Error('Invalid saved game state.');
    const game = migrate(saved.game);
    if (!validGame(game)) throw new Error('Invalid migrated game state.');
    return game;
  }
  if (saved.version !== VERSION) throw new Error('Unsupported saved game version.');
  if (!validGame(saved.game)) throw new Error('Invalid saved game state.');
  return saved.game;
}
