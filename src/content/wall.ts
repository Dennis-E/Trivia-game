import { shuffled } from '../game/setup.ts';
import type { Card } from './types.ts';
import type { Content } from './validate.ts';
import { validateContent } from './validate.ts';

export function selectWall(content: Content, alternatives: Card[], random: () => number = Math.random): Card[] {
  return content.cards.map(original => {
    const options = [original, ...alternatives.filter(card =>
      card.categoryId === original.categoryId && card.difficultyId === original.difficultyId)];
    const selected = shuffled(options, random)[0];
    if (!selected) throw new Error(`No card available for ${original.id}.`);
    return selected;
  });
}

export function resolveWall(content: Content, alternatives: Card[], ids: string[]): Card[] | null {
  if (ids.length !== content.cards.length) return null;
  const lookup = new Map([...content.cards, ...alternatives].map(card => [card.id, card]));
  const cards: Card[] = [];
  for (const [index, id] of ids.entries()) {
    const card = lookup.get(id);
    const original = content.cards[index];
    if (!card || !original || card.categoryId !== original.categoryId || card.difficultyId !== original.difficultyId) return null;
    cards.push(card);
  }
  return validateContent({ ...content, cards }).length ? null : cards;
}

export function validateAlternatives(content: Content, alternatives: Card[]): string[] {
  const errors: string[] = [];
  const ids = new Set(content.cards.map(card => card.id));
  for (const alternative of alternatives) {
    if (ids.has(alternative.id)) errors.push(`card id: invalid or duplicate ${alternative.id}`);
    ids.add(alternative.id);
    const index = content.cards.findIndex(card =>
      card.categoryId === alternative.categoryId && card.difficultyId === alternative.difficultyId);
    if (index < 0) {
      errors.push(`${alternative.id}: invalid position`);
      continue;
    }
    const cards = [...content.cards];
    cards[index] = alternative;
    errors.push(...validateContent({ ...content, cards }));
  }
  return errors;
}
