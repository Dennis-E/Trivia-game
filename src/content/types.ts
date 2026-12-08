export interface LocalizedText {
  en: string;
  lv: string;
}

export interface AnswerField {
  id: string;
  hint: LocalizedText;
  solution: LocalizedText;
  variants: LocalizedText[];
  sources: string[];
  fact?: LocalizedText;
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
