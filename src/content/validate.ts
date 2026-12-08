import type { Card, LocalizedText, WallLabel } from './types.ts';

export interface Content {
  categories: WallLabel[];
  difficulties: WallLabel[];
  cards: Card[];
}

function complete(value: LocalizedText): boolean {
  return value !== null && typeof value === 'object' &&
    [value.en, value.lv].every(part => typeof part === 'string' &&
      part.trim().length > 0 && !/^(?:\[?\s*(?:todo|tbd|placeholder)\s*\]?|\.{3})$/i.test(part.trim()));
}

function sourceUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function validateContent(content: Content): string[] {
  const errors: string[] = [];
  const categoryIds = new Set<string>();
  const difficultyIds = new Set<string>();
  const cardIds = new Set<string>();
  const fieldIds = new Set<string>();
  const positions = new Set<string>();

  function labels(items: WallLabel[], expected: number, kind: string, ids: Set<string>): void {
    if (!Array.isArray(items) || items.length !== expected) {
      errors.push(`${kind}: expected ${expected} entries`);
      return;
    }
    for (const item of items) {
      if (!item.id?.trim() || ids.has(item.id)) errors.push(`${kind}: invalid or duplicate id`);
      ids.add(item.id);
      if (!complete(item.name)) errors.push(`${kind} ${item.id}: incomplete name`);
    }
  }

  labels(content.categories, 6, 'category', categoryIds);
  labels(content.difficulties, 5, 'difficulty', difficultyIds);
  if (!Array.isArray(content.cards) || content.cards.length !== 30) errors.push('wall: expected 30 cards');
  if (!Array.isArray(content.cards)) return errors;
  for (const card of content.cards) {
    const cardId = card.id;
    if (!card.id?.trim() || cardIds.has(card.id)) errors.push(`card id: invalid or duplicate ${card.id}`);
    cardIds.add(card.id);
    const position = JSON.stringify([card.categoryId, card.difficultyId]);
    if (!categoryIds.has(card.categoryId) || !difficultyIds.has(card.difficultyId) || positions.has(position)) {
      errors.push(`${card.id}: invalid or duplicate position`);
    }
    positions.add(position);
    if (card.type !== 'open' && card.type !== 'true-false') errors.push(`${cardId}: invalid card type`);
    if (!complete(card.prompt)) errors.push(`${card.id}: incomplete prompt`);
    if (!Array.isArray(card.fields) || card.fields.length !== 10) errors.push(`${card.id}: expected ten fields`);
    if (!Array.isArray(card.fields)) continue;
    const hintsEn = new Set<string>();
    const hintsLv = new Set<string>();
    for (const field of card.fields) {
      if (!field.id?.trim() || fieldIds.has(field.id)) errors.push(`field id: invalid or duplicate ${field.id}`);
      fieldIds.add(field.id);
      if (!complete(field.hint)) {
        errors.push(`${field.id}: incomplete hint`);
      } else {
        const en = field.hint.en.trim().toLocaleLowerCase('en');
        const lv = field.hint.lv.trim().toLocaleLowerCase('lv');
        if (hintsEn.has(en) || hintsLv.has(lv)) errors.push(`${field.id}: repeated hint`);
        hintsEn.add(en);
        hintsLv.add(lv);
      }
      if (!complete(field.solution)) errors.push(`${field.id}: incomplete solution`);
      if (!Array.isArray(field.variants) || field.variants.some(variant => !complete(variant))) errors.push(`${field.id}: invalid variant`);
      if (!Array.isArray(field.sources) || field.sources.length === 0 || field.sources.some(source => typeof source !== 'string' || !sourceUrl(source))) {
        errors.push(`${field.id}: invalid source`);
      }
      if (field.fact !== undefined && !complete(field.fact)) errors.push(`${field.id}: incomplete fact`);
      if (card.type === 'true-false' && (!('truth' in field) || typeof field.truth !== 'boolean')) errors.push(`${field.id}: invalid truth`);
    }
  }
  if (positions.size !== 30) errors.push('wall: expected 30 unique positions');
  return errors;
}
