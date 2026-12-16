import { FR_UI } from '../i18n/fr';

// Language of the public website. English is the original; French is shown
// when the visitor picks it, or when their browser is set to French.

export type Lang = 'en' | 'fr';
export const LANGS: readonly Lang[] = ['en', 'fr'];

const STORAGE_KEY = 'afropinas_lang';

function initialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'fr') return stored;
  } catch {
    // Storage can be disabled. The browser language decides then.
  }
  const languages = typeof navigator === 'undefined' ? [] : navigator.languages ?? [navigator.language];
  return languages.some((language) => /^fr\b/i.test(language)) ? 'fr' : 'en';
}

let current: Lang = typeof window === 'undefined' ? 'en' : initialLang();
const listeners = new Set<() => void>();

export function getLang(): Lang {
  return current;
}

/** Changes the language without saving the choice, for the admin area. */
export function forceLang(lang: Lang): void {
  current = lang;
}

export function setLang(lang: Lang): void {
  if (lang === current) return;
  current = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // The choice then lasts until the page is closed.
  }
  document.documentElement.lang = lang;
  for (const listener of listeners) listener();
}

export function onLangChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function format(text: string, args: Array<string | number>): string {
  return args.length ? text.replace(/\{(\d+)\}/g, (match, index: string) => String(args[Number(index)] ?? match)) : text;
}

/**
 * A fixed text of the website, written in English, in the visitor's language.
 * {0}, {1}… are replaced by the other arguments.
 */
export function tr(english: string, ...args: Array<string | number>): string {
  return format(current === 'fr' ? (FR_UI[english] ?? english) : english, args);
}
