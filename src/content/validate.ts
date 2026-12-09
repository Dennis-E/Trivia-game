import type { Card, CatalogField, LocalizedText, QuestionCatalog, ReviewCheck, ReviewState, WallLabel } from './types.ts';

export interface Content {
  categories: WallLabel[];
  difficulties: WallLabel[];
  cards: Card[];
}

function complete(value: unknown): value is LocalizedText {
  return record(value) &&
    [value.en, value.lv].every(part => typeof part === 'string' &&
      part.trim().length > 0 && !/^(?:\[?\s*(?:todo|tbd|placeholder)\s*\]?|\.{3})$/i.test(part.trim()));
}

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validImage(value: unknown): boolean {
  if (!record(value) || typeof value.asset !== 'string' ||
      !/^[a-z0-9][a-z0-9_-]*\.(?:png|jpe?g|webp)$/.test(value.asset) ||
      !complete(value.description) ||
      !record(value.provenance)) return false;
  const provenance = value.provenance;
  return ['creator', 'license', 'attribution', 'modifications', 'evidence'].every(key => nonempty(provenance[key])) &&
    typeof provenance.sourceUrl === 'string' && sourceUrl(provenance.sourceUrl) &&
    typeof provenance.licenseUrl === 'string' && sourceUrl(provenance.licenseUrl) &&
    typeof provenance.sha256 === 'string' && /^[a-f0-9]{64}$/.test(provenance.sha256);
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
      if (field.image !== undefined && !validImage(field.image)) errors.push(`${field.id}: invalid image metadata`);
      if (card.type === 'true-false' && (!('truth' in field) || typeof field.truth !== 'boolean')) errors.push(`${field.id}: invalid truth`);
    }
  }
  if (positions.size !== 30) errors.push('wall: expected 30 unique positions');
  return errors;
}

const reviewChecks: ReviewCheck[] = ['facts', 'sources', 'translation', 'readability', 'age', 'duplicates', 'reuse'];

function nonempty(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function validDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export function catalogReviewBinding(catalog: QuestionCatalog, field: CatalogField): string {
  const concept = catalog.concepts.find(item => item.id === field.conceptId);
  const category = catalog.categories.find(item => item.id === field.categoryId);
  const cards = catalog.cards.filter(card => Array.isArray(card.fieldIds) && card.fieldIds.includes(field.id))
    .map(card => [card.id, card.type, card.prompt.en, card.prompt.lv])
    .sort((a, b) => JSON.stringify(a) < JSON.stringify(b) ? -1 : JSON.stringify(a) > JSON.stringify(b) ? 1 : 0);
  return JSON.stringify({
    category: category && { id: category.id, name: [category.name.en, category.name.lv] },
    concept: concept && {
      id: concept.id, categoryId: concept.categoryId, difficultyId: concept.difficultyId,
      prompt: [concept.prompt.en, concept.prompt.lv], description: [concept.description.en, concept.description.lv],
    },
    cards, id: field.id, categoryId: field.categoryId, conceptId: field.conceptId,
    duplicateKey: field.duplicateKey, hint: [field.hint.en, field.hint.lv],
    solution: [field.solution.en, field.solution.lv], variants: field.variants.map(item => [item.en, item.lv]),
    sources: field.sources.map(source => [source.url, source.claim, source.accessedOn, source.attribution, source.reuseBasis]),
    fact: field.fact && [field.fact.en, field.fact.lv], truth: field.truth,
    teenRelevant: field.teenRelevant, timeScope: field.timeScope, recheckOn: field.recheckOn,
    ...(field.image === undefined ? {} : { image: field.image }),
  });
}

export function validateFieldReview(catalog: QuestionCatalog, field: CatalogField, today: string): string[] {
  if (!validDate(today)) throw new Error(`Invalid UTC review date: ${today}`);
  const errors: string[] = [];
  const review = field.review;
  if (!review || review.state !== 'approved') return [`${field.id}: review is not approved`];
  const concept = catalog.concepts.find(item => item.id === field.conceptId);
  const category = catalog.categories.find(item => item.id === field.categoryId);
  const cards = catalog.cards.filter(card => Array.isArray(card.fieldIds) && card.fieldIds.includes(field.id));
  const textValid = complete(field.hint) && complete(field.solution) &&
    Array.isArray(field.variants) && field.variants.every(complete) &&
    (field.fact === undefined || complete(field.fact));
  if (!textValid) errors.push(`${field.id}: incomplete field text`);
  if (field.image !== undefined && !validImage(field.image)) errors.push(`${field.id}: invalid image metadata`);
  if (!concept || !category || concept.categoryId !== category.id || !complete(concept.prompt) ||
      !complete(concept.description) || !complete(category.name) || !cards.length ||
      cards.some(card => card.conceptId !== field.conceptId || card.categoryId !== field.categoryId ||
        card.difficultyId !== concept.difficultyId || !complete(card.prompt) ||
        (card.type !== 'open' && card.type !== 'true-false') ||
        (card.type === 'true-false' && typeof field.truth !== 'boolean'))) {
    errors.push(`${field.id}: invalid category, concept or card association`);
  }
  if (!nonempty(review.reviewer) || !nonempty(review.role) || !validDate(review.reviewedOn) || review.reviewedOn > today) {
    errors.push(`${field.id}: invalid reviewer, role or review date`);
  }
  if (!nonempty(field.duplicateKey) || typeof field.teenRelevant !== 'boolean') errors.push(`${field.id}: missing reviewed identity or teen classification`);
  if (!Array.isArray(field.sources) || !field.sources.length || field.sources.some(source =>
    !source || !nonempty(source.url) || !sourceUrl(source.url) || !nonempty(source.claim) ||
    !validDate(source.accessedOn) || source.accessedOn > today || !nonempty(source.attribution) || !nonempty(source.reuseBasis))) {
    errors.push(`${field.id}: source review metadata incomplete or invalid`);
  }
  for (const check of reviewChecks) {
    const item = review.checks?.[check];
    if (!item || item.decision !== 'pass' || !nonempty(item.evidence)) errors.push(`${field.id}: ${check} review missing or not passed`);
  }
  if (field.recheckOn !== undefined && !validDate(field.recheckOn)) errors.push(`${field.id}: invalid recheck date`);
  if (field.timeScope !== undefined && (!nonempty(field.timeScope) || !validDate(field.recheckOn))) {
    errors.push(`${field.id}: time-sensitive field requires a valid recheck date`);
  }
  if (validDate(field.recheckOn) && field.recheckOn < today) errors.push(`${field.id}: review expired`);
  if (textValid && concept && category && complete(concept.prompt) && complete(concept.description) &&
      complete(category.name) && cards.every(card => complete(card.prompt)) &&
      Array.isArray(field.sources) && field.sources.every(source => source && typeof source === 'object') &&
      review.contentBinding !== catalogReviewBinding(catalog, field)) errors.push(`${field.id}: review binding changed`);
  return errors;
}

export function effectiveReviewState(catalog: QuestionCatalog, field: CatalogField, today: string): ReviewState {
  if (field.review.state !== 'approved') return field.review.state;
  return validateFieldReview(catalog, field, today).length ? 'needs-review' : 'approved';
}

export function validateCatalog(catalog: QuestionCatalog): string[] {
  const errors: string[] = [];
  const ids = <T extends { id: string }>(items: T[], kind: string): Map<string, T> => {
    const result = new Map<string, T>();
    for (const item of items) {
      if (!nonempty(item.id) || result.has(item.id)) errors.push(`${kind}: invalid or duplicate id ${item.id}`);
      result.set(item.id, item);
    }
    return result;
  };
  const categories = ids(catalog.categories, 'category');
  const difficulties = ids(catalog.difficulties, 'difficulty');
  const concepts = ids(catalog.concepts, 'concept');
  const fields = ids(catalog.fields, 'field');
  ids(catalog.cards, 'card');
  if (catalog.difficulties.length !== 5) errors.push('catalog: expected five difficulties');
  for (const difficulty of catalog.difficulties) {
    if (!complete(difficulty.name)) errors.push(`${difficulty.id}: incomplete difficulty name`);
  }
  for (const category of catalog.categories) {
    if (!complete(category.name)) errors.push(`${category.id}: incomplete category name`);
    if (!['active', 'draft', 'rejected'].includes(category.editorialStatus)) errors.push(`${category.id}: invalid editorial status`);
    if (!Array.isArray(category.conceptIds) || category.conceptIds.length !== 5 || new Set(category.conceptIds).size !== 5) {
      errors.push(`${category.id}: expected five distinct ordered concepts`);
      continue;
    }
    category.conceptIds.forEach((id, index) => {
      const concept = concepts.get(id);
      if (!concept || concept.categoryId !== category.id || concept.difficultyId !== catalog.difficulties[index]?.id) {
        errors.push(`${category.id}: invalid concept reference ${id}`);
      }
    });
  }
  for (const concept of catalog.concepts) {
    if (!categories.has(concept.categoryId) || !difficulties.has(concept.difficultyId) ||
        !categories.get(concept.categoryId)?.conceptIds.includes(concept.id)) errors.push(`${concept.id}: invalid concept association`);
    if (!complete(concept.prompt) || !complete(concept.description)) errors.push(`${concept.id}: incomplete concept text`);
  }
  for (const field of catalog.fields) {
    if (field.duplicateKey !== null && !nonempty(field.duplicateKey)) errors.push(`${field.id}: invalid duplicate identity`);
    const concept = concepts.get(field.conceptId);
    if (!concept || concept.categoryId !== field.categoryId) errors.push(`${field.id}: invalid concept reference`);
    if (!complete(field.hint)) errors.push(`${field.id}: incomplete hint`);
    if (!complete(field.solution)) errors.push(`${field.id}: incomplete solution`);
    if (!Array.isArray(field.variants) || field.variants.some(variant => !complete(variant))) errors.push(`${field.id}: invalid variants`);
    if (field.fact !== undefined && !complete(field.fact)) errors.push(`${field.id}: incomplete fact`);
    if (field.image !== undefined && !validImage(field.image)) errors.push(`${field.id}: invalid image metadata`);
    if (field.teenRelevant !== null && typeof field.teenRelevant !== 'boolean') errors.push(`${field.id}: invalid teen relevance`);
    if (!Array.isArray(field.sources) || !field.sources.length || field.sources.some(source =>
      !source || !nonempty(source.url) || !sourceUrl(source.url) ||
      (source.accessedOn !== undefined && !validDate(source.accessedOn)))) {
      errors.push(`${field.id}: invalid source or source metadata`);
    }
    if (!field.review || !['draft', 'needs-review', 'approved', 'rejected'].includes(field.review.state)) errors.push(`${field.id}: invalid review state`);
  }
  for (const card of catalog.cards) {
    const concept = concepts.get(card.conceptId);
    if (!concept || concept.categoryId !== card.categoryId || concept.difficultyId !== card.difficultyId) errors.push(`${card.id}: invalid concept reference`);
    if (card.type !== 'open' && card.type !== 'true-false') errors.push(`${card.id}: invalid type`);
    if (!complete(card.prompt)) errors.push(`${card.id}: incomplete prompt`);
    if (!Array.isArray(card.fieldIds) || card.fieldIds.length !== 10 || new Set(card.fieldIds).size !== 10) {
      errors.push(`${card.id}: expected ten distinct field references`);
      continue;
    }
    for (const id of card.fieldIds) {
      const field = fields.get(id);
      if (!field || field.conceptId !== card.conceptId || field.categoryId !== card.categoryId) errors.push(`${card.id}: missing or incompatible field ${id}`);
      if (field && card.type === 'true-false' && typeof field.truth !== 'boolean') errors.push(`${card.id}: ${id} invalid truth`);
    }
  }
  const legacyIds = new Set<string>();
  for (const entry of catalog.legacyDispositions) {
    if (!nonempty(entry.oldId) || legacyIds.has(entry.oldId)) errors.push(`legacy: invalid or duplicate id ${entry.oldId}`);
    legacyIds.add(entry.oldId);
    if (!['unchanged', 'merged', 'excluded', 'unresolved'].includes(entry.outcome) || !nonempty(entry.reason)) errors.push(`${entry.oldId}: invalid disposition`);
    if ((entry.outcome === 'unchanged' || entry.outcome === 'merged') && (!entry.canonicalId || !fields.has(entry.canonicalId))) errors.push(`${entry.oldId}: missing canonical field`);
    if (entry.outcome === 'unchanged' && entry.canonicalId !== entry.oldId) errors.push(`${entry.oldId}: unchanged mapping changed id`);
  }
  return errors;
}
