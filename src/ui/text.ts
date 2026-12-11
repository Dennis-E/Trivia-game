import type { LocalizedText } from '../content/types.ts';
import type { LanguagePreference } from '../game/types.ts';

let preference: LanguagePreference = 'both';

export function setLanguagePreference(value: LanguagePreference): void {
  preference = value;
  document.documentElement.dataset.language = value;
  document.documentElement.lang = value === 'lv' ? 'lv' : 'en';
}

export function getLanguagePreference(): LanguagePreference {
  return preference;
}

export function bilingual(value: LocalizedText): HTMLElement {
  const wrapper = document.createElement('span');
  wrapper.className = 'bilingual';
  for (const [language, content] of [['en', value.en], ['lv', value.lv]] as const) {
    const line = document.createElement('span');
    line.lang = language;
    const icon = document.createElement('span');
    icon.className = `flag flag-${language}`;
    icon.setAttribute('aria-hidden', 'true');
    line.append(icon, document.createTextNode(` ${content}`));
    wrapper.append(line);
  }
  return wrapper;
}

export function label(en: string, lv: string): HTMLElement {
  return bilingual({ en, lv });
}
