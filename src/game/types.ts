export type Mode = 'round-robin';
export type Phase = 'wall' | 'select' | 'selected' | 'revealed' | 'summary' | 'finished';
export type LanguagePreference = 'en' | 'lv' | 'both';

export interface Party {
  id: string;
  name: string;
  score: number;
  symbol?: string;
  color?: number;
  members?: Player[];
}

export type FieldResult =
  | { outcome: 'correct'; partyId: string }
  | { outcome: 'incorrect' | 'unknown' };

export interface CardState {
  cardId: string;
  fields: string[];
  usedFields: string[];
  results: Record<string, FieldResult>;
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
  | { type: 'reveal-answer' }
  | { type: 'return-to-selection' }
  | { type: 'judge'; correct: boolean }
  | { type: 'pass' }
  | { type: 'next-card' };
import type { Player } from './setup.ts';

