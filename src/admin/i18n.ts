import { ADMIN_EN } from './en';

// Language of the admin area. French is the original; English is shown when
// it is chosen, on this device only.

export type AdminLang = 'fr' | 'en';

const STORAGE_KEY = 'afropinas_admin_lang';

function initialLang(): AdminLang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

let current: AdminLang = initialLang();
const listeners = new Set<() => void>();

export function getAdminLang(): AdminLang {
  return current;
}

export function setAdminLang(lang: AdminLang): void {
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

export function onAdminLangChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * A fixed text of the admin area, written in French, in the chosen language.
 * {0}, {1}… are replaced by the other arguments. Unknown texts, such as what
 * the site owner typed, are returned unchanged.
 */
export function L(french: string, ...args: Array<string | number>): string {
  const text = current === 'en' ? (ADMIN_EN[french] ?? french) : french;
  return args.length ? text.replace(/\{(\d+)\}/g, (match, index: string) => String(args[Number(index)] ?? match)) : text;
}

/** Locale for dates and numbers in the admin area. */
export function adminLocale(): string {
  return current === 'en' ? 'en-GB' : 'fr-FR';
}
