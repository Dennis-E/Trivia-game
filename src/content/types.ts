export interface LocalizedText {
  en: string;
  lv: string;
}

export interface ImageClue {
  asset: string;
  description: LocalizedText;
  provenance: {
    creator: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
    attribution: string;
    modifications: string;
    evidence: string;
    sha256: string;
  };
}

export interface AnswerField {
  id: string;
  hint: LocalizedText;
  solution: LocalizedText;
  variants: LocalizedText[];
  sources: string[];
  fact?: LocalizedText;
  image?: ImageClue;
}

export interface OpenCard {
  id: string;
  categoryId: string;
  difficultyId: string;
  type: 'open';
  prompt: LocalizedText;
  fields: AnswerField[];
}

export interface TrueFalseField extends AnswerField {
  truth: boolean;
}

export interface TrueFalseCard {
  id: string;
  categoryId: string;
  difficultyId: string;
  type: 'true-false';
  prompt: LocalizedText;
  fields: TrueFalseField[];
}

export type Card = OpenCard | TrueFalseCard;

export interface WallLabel {
  id: string;
  name: LocalizedText;
}

export interface CatalogSource {
  url: string;
  claim?: string;
  accessedOn?: string;
  attribution?: string;
  reuseBasis?: string;
}

export type ReviewState = 'draft' | 'needs-review' | 'approved' | 'rejected';
export type ReviewCheck = 'facts' | 'sources' | 'translation' | 'readability' | 'age' | 'duplicates' | 'reuse';

export interface ReviewEvidence {
  decision: 'pass' | 'fail' | 'needs-review';
  evidence: string;
}

export interface CatalogReview {
  state: ReviewState;
  reviewer?: string;
  role?: string;
  reviewedOn?: string;
  checks?: Partial<Record<ReviewCheck, ReviewEvidence>>;
  contentBinding?: string;
  reason?: string;
}

export interface CatalogField extends Omit<AnswerField, 'sources'> {
  categoryId: string;
  conceptId: string;
  duplicateKey: string | null;
  sources: CatalogSource[];
  teenRelevant: boolean | null;
  timeScope?: string;
  recheckOn?: string;
  truth?: boolean;
  review: CatalogReview;
}

export interface CatalogConcept {
  id: string;
  categoryId: string;
  difficultyId: string;
  prompt: LocalizedText;
  description: LocalizedText;
}

export interface CatalogCard {
  id: string;
  categoryId: string;
  conceptId: string;
  difficultyId: string;
  type: 'open' | 'true-false';
  prompt: LocalizedText;
  legacyPrompt?: LocalizedText;
  fieldIds: string[];
}

export interface CatalogCategory extends WallLabel {
  conceptIds: string[];
  editorialStatus: 'active' | 'draft' | 'rejected';
}

export interface LegacyDisposition {
  oldId: string;
  outcome: 'unchanged' | 'merged' | 'excluded' | 'unresolved';
  canonicalId?: string;
  reason: string;
}

export interface QuestionCatalog {
  categories: CatalogCategory[];
  difficulties: WallLabel[];
  concepts: CatalogConcept[];
  cards: CatalogCard[];
  fields: CatalogField[];
  legacyDispositions: LegacyDisposition[];
}
