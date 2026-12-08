import type { LocalizedText } from '../content/types.ts';

export function bilingual(value: LocalizedText): HTMLElement {
  const wrapper = document.createElement('span');
  wrapper.className = 'bilingual';
  for (const [language, flag, content] of [['en', '🇬🇧', value.en], ['lv', '🇱🇻', value.lv]] as const) {
    const line = document.createElement('span');
    line.lang = language;
    const icon = document.createElement('span');
    icon.textContent = flag;
    icon.setAttribute('aria-hidden', 'true');
    line.append(icon, document.createTextNode(` ${content}`));
    wrapper.append(line);
  }
  return wrapper;
}

export function label(en: string, lv: string): HTMLElement {
  return bilingual({ en, lv });
}
