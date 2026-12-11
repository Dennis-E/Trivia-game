import type { CardState, FieldResult, GameState, Party } from './types.ts';
import type { LanguagePreference } from './types.ts';
import type { AnswerField, Card, ImageClue, LocalizedText } from '../content/types.ts';
import type { Content } from '../content/validate.ts';
import { validateContent } from '../content/validate.ts';

export const SESSION_STORAGE_KEY = 'quizrunde.game';
const KEY = SESSION_STORAGE_KEY;
const VERSION = 2;
const SESSION_VERSION = 3;
const phases = ['wall', 'select', 'open-selected', 'open-revealed', 'true-false', 'streak-decision', 'summary', 'finished'];
const languages: LanguagePreference[] = ['en', 'lv', 'both'];

type Store = Pick<Storage, 'getItem' | 'setItem'>;
type SessionStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export interface GameSession {
  game: GameState;
  content: Content;
  language: LanguagePreference;
}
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
      !['wall', 'select', 'selected', 'revealed', 'summary', 'finished'].includes(String(value.phase))) return false;
  const legacyPhase = value.phase === 'selected' ? 'open-selected'
    : value.phase === 'revealed' ? 'open-revealed' : value.phase;
  const legacyView = { ...value, phase: legacyPhase };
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

function localized(value: unknown): value is LocalizedText {
  return isRecord(value) && typeof value.en === 'string' && value.en.trim().length > 0 &&
    typeof value.lv === 'string' && value.lv.trim().length > 0;
}

function image(value: unknown): value is ImageClue {
  if (!isRecord(value) || typeof value.asset !== 'string' || !localized(value.description) || !isRecord(value.provenance)) return false;
  const provenance = value.provenance;
  return ['creator', 'sourceUrl', 'license', 'licenseUrl', 'attribution', 'modifications', 'evidence', 'sha256']
    .every(key => typeof provenance[key] === 'string');
}

function answerField(value: unknown): value is AnswerField {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id ||
      !localized(value.hint) || !localized(value.solution) || !Array.isArray(value.variants) ||
      !value.variants.every(localized) || !Array.isArray(value.sources) ||
      !value.sources.every(source => typeof source === 'string') ||
      (value.fact !== undefined && !localized(value.fact)) ||
      (value.image !== undefined && !image(value.image))) return false;
  return true;
}

function content(value: unknown): value is Content {
  if (!isRecord(value) || !Array.isArray(value.categories) || !Array.isArray(value.difficulties) || !Array.isArray(value.cards)) return false;
  const labels = (items: unknown[]): boolean => items.every(item =>
    isRecord(item) && typeof item.id === 'string' && localized(item.name));
  if (!labels(value.categories) || !labels(value.difficulties)) return false;
  const cardsValid = value.cards.every(card =>
    isRecord(card) && typeof card.id === 'string' && typeof card.categoryId === 'string' &&
    typeof card.difficultyId === 'string' && (card.type === 'open' || card.type === 'true-false') &&
    localized(card.prompt) && Array.isArray(card.fields) && card.fields.every(field =>
      answerField(field) && (card.type !== 'true-false' || (isRecord(field) && typeof field.truth === 'boolean'))));
  if (!cardsValid) return false;
  return validateContent(value as unknown as Content).length === 0;
}

function validSession(value: unknown): value is { version: 3; game: GameState; content: Content; language: LanguagePreference } {
  if (!isRecord(value) || value.version !== SESSION_VERSION || !languages.includes(value.language as LanguagePreference) ||
      !validGame(value.game) || !content(value.content)) return false;
  const wallIds = value.content.cards.map(card => card.id);
  if (wallIds.length !== 30 || value.game.cardIds.some((id, index) => id !== wallIds[index])) return false;
  const active = value.game.card;
  if (!active) return true;
  const selectedCard = value.content.cards.find(card => card.id === active.cardId);
  return Boolean(selectedCard && selectedCard.fields.length === active.fields.length &&
    selectedCard.fields.every((field, index) => field.id === active.fields[index]));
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

export function saveSession(storage: SessionStore, session: GameSession): void {
  const envelope = { version: SESSION_VERSION, ...session };
  if (!validSession(envelope)) throw new Error('Invalid game session; nothing was saved.');
  storage.setItem(KEY, JSON.stringify(envelope));
}

export function loadSession(storage: Pick<Storage, 'getItem'>): GameSession | null {
  const raw = storage.getItem(KEY);
  if (raw === null) return null;
  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch (error) {
    throw new Error('Saved game contains invalid JSON.', { cause: error });
  }
  if (!isRecord(saved)) throw new Error('Invalid saved game session.');
  if (saved.version !== SESSION_VERSION) throw new Error('Saved game does not include a supported wall snapshot.');
  if (!validSession(saved)) throw new Error('Saved game session is invalid or inconsistent.');
  return { game: saved.game, content: saved.content, language: saved.language };
}

export function clearSession(storage: Pick<Storage, 'removeItem'>): void {
  storage.removeItem(KEY);
}
