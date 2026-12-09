import { shuffled } from '../game/setup.ts';
import type { AnswerField, Card, CatalogCard, CatalogField, QuestionCatalog } from './types.ts';
import type { Content } from './validate.ts';
import { validateCatalog, validateContent } from './validate.ts';
import { questionConcept } from './concepts.ts';

export function selectCatalogWall(catalog: QuestionCatalog, random: () => number = Math.random): Content {
  const errors = validateCatalog(catalog);
  if (errors.length) throw new Error(`Catalog validation failed: ${errors.join('; ')}`);
  const fields = new Map(catalog.fields.map(field => [field.id, field]));
  const candidates = new Map<string, CatalogCard[]>();
  const fieldPositions = new Map<string, string>();
  const questionPositions = new Map<string, string>();
  const allowedCategories = new Set(catalog.categories.filter(category => category.editorialStatus !== 'rejected').map(category => category.id));
  for (const card of catalog.cards) {
    if (!allowedCategories.has(card.categoryId)) continue;
    const referenced = card.fieldIds.map(id => fields.get(id));
    if (referenced.some(field => !field || field.review.state === 'rejected' || field.review.state === 'needs-review')) continue;
    const completeFields = referenced.filter((field): field is CatalogField => field !== undefined);
    if (new Set(completeFields.map(field => field.hint.en.trim().toLowerCase())).size !== 10 ||
        new Set(completeFields.map(field => field.hint.lv.trim().toLowerCase())).size !== 10) {
      throw new Error(`${card.id}: repeated hint`);
    }
    const keys = completeFields.map(field => field.duplicateKey).filter((key): key is string => key !== null);
    if (new Set(keys).size !== keys.length) throw new Error(`${card.id}: repeated question`);
    const position = JSON.stringify([card.categoryId, card.difficultyId]);
    for (const field of completeFields) {
      for (const [key, positions, kind] of [
        [field.id, fieldPositions, 'field'],
        [field.duplicateKey, questionPositions, 'question'],
      ] as const) {
        if (key === null) continue;
        const previous = positions.get(key);
        if (previous && previous !== position) throw new Error(`${field.id}: ${kind} repeated across positions`);
        positions.set(key, position);
      }
    }
    const options = candidates.get(position) ?? [];
    options.push(card);
    candidates.set(position, options);
  }
  const eligible = catalog.categories.filter(category =>
    category.editorialStatus !== 'rejected' &&
    catalog.difficulties.every(difficulty => (candidates.get(JSON.stringify([category.id, difficulty.id]))?.length ?? 0) > 0));
  if (eligible.length < 6) throw new Error(`At least six complete categories are required; found ${eligible.length}.`);
  const selectedCategories = shuffled(eligible, random).slice(0, 6);
  function answer(field: CatalogField): AnswerField {
    return {
      id: field.id, hint: field.hint, solution: field.solution, variants: field.variants,
      sources: field.sources.map(source => source.url),
      ...(field.fact === undefined ? {} : { fact: field.fact }),
      ...(field.image === undefined ? {} : { image: field.image }),
    };
  }
  const cards: Card[] = selectedCategories.flatMap(category => catalog.difficulties.map(difficulty => {
    const options = candidates.get(JSON.stringify([category.id, difficulty.id]));
    if (!options) throw new Error(`Missing cards for ${category.id}/${difficulty.id}.`);
    const card = shuffled(options, random)[0];
    if (!card) throw new Error(`Missing card for ${category.id}/${difficulty.id}.`);
    const referenced = card.fieldIds.map(id => {
      const field = fields.get(id);
      if (!field) throw new Error(`${card.id}: missing field ${id}`);
      return field;
    });
    const common = { id: card.id, categoryId: card.categoryId, difficultyId: card.difficultyId, prompt: card.prompt };
    if (card.type === 'true-false') {
      return { ...common, type: 'true-false' as const, fields: referenced.map(field => {
        if (typeof field.truth !== 'boolean') throw new Error(`${card.id}: invalid truth for ${field.id}`);
        return { ...answer(field), truth: field.truth };
      }) };
    }
    return { ...common, type: 'open' as const, fields: referenced.map(answer) };
  }));
  const selected = structuredClone({
    categories: selectedCategories.map(({ id, name }) => ({ id, name })),
    difficulties: catalog.difficulties,
    cards,
  });
  const selectedErrors = validateContent(selected);
  if (selectedErrors.length) throw new Error(`Selected wall is invalid: ${selectedErrors.join('; ')}`);
  return selected;
}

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
  const conceptsByPosition = new Map<string, string>();
  const positionsByConcept = new Map<string, string>();
  const positionsByField = new Map<string, string>();
  for (const card of [...content.cards, ...alternatives]) {
    const concept = questionConcept(card);
    if (!concept) {
      errors.push(`${card.id}: unrecognized question concept`);
      continue;
    }
    const position = JSON.stringify([card.categoryId, card.difficultyId]);
    const conceptKey = JSON.stringify([card.categoryId, concept]);
    const existing = conceptsByPosition.get(position);
    if (existing && existing !== concept) errors.push(`${card.id}: question concept differs from its position`);
    const previousPosition = positionsByConcept.get(conceptKey);
    if (previousPosition && previousPosition !== position) errors.push(`${card.id}: question concept repeats at another difficulty`);
    conceptsByPosition.set(position, concept);
    positionsByConcept.set(conceptKey, position);
    for (const field of card.fields) {
      const previousFieldPosition = positionsByField.get(field.id);
      if (previousFieldPosition && previousFieldPosition !== position) {
        errors.push(`${field.id}: field can occur at multiple positions`);
      }
      positionsByField.set(field.id, position);
    }
  }
  return errors;
}
