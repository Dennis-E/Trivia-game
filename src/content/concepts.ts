import type { Card } from './types.ts';

// Prompts are curated by meaning, including inversions of the same question.
const concepts: Record<string, Record<string, string>> = {
  music: {
    'Who performed this song?': 'song-performer',
    'Who sings this hit?': 'song-performer',
    'Which instrument fits the clue?': 'instrument',
    'Which country did this group form in?': 'group-origin',
    'Who composed this work?': 'composer',
    'How many semitones span this interval in equal temperament?': 'interval',
  },
  screen: {
    'Name a film featuring this character.': 'character-film',
    'Name a film or film series featuring this character.': 'character-film',
    'What animal is this film character?': 'character-animal',
    'Who played this film or TV role?': 'actor',
    'In which decade was this film first released theatrically?': 'release-decade',
    'Who directed the film?': 'director',
  },
  sport: {
    'Which sport is this athlete known for?': 'identify-sport',
    'Which sport fits the clue?': 'identify-sport',
    'How many players per full side are in play at once, including any goalkeeper?': 'team-size',
    'Which city hosted the Summer Olympics for this edition?': 'olympic-host',
    'How many metres does this cover?': 'distance',
    "Which event occupies this position in the Olympic men's decathlon?": 'decathlon-event',
  },
  world: {
    'Which country has this capital?': 'capital-country',
    'What is the capital of this country?': 'capital-country',
    'Which country is this landmark in?': 'landmark-country',
    'Which river flows through the city?': 'city-river',
    'Which country has this two-letter ISO code?': 'country-code',
    'Which present-day national capital lies farther north?': 'capital-latitude',
  },
  science: {
    'Is this statement true?': 'general-statements',
    'Which physical quantity is measured in this unit?': 'physical-unit',
    'Which chemical element has this symbol?': 'element-symbol',
    'Does the symbol match the element?': 'element-symbol',
    'Convert this binary number to decimal.': 'binary-conversion',
    'Which SI prefix denotes this power of ten?': 'si-prefix',
  },
  food: {
    'Name an ingredient of this food or drink.': 'ingredient',
    'Which country is this regional speciality from?': 'speciality-origin',
    'Which plant part do we usually eat here?': 'plant-part',
    'Name this cooking technique.': 'technique',
    'How many grams of sugar are in the mixture? All percentages are by mass.': 'sugar-mass',
  },
};

export function questionConcept(card: Card): string | undefined {
  return concepts[card.categoryId]?.[card.prompt.en];
}
