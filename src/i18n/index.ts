import ar from './ar.json';
import en from './en.json';

export const languages = ['ar', 'en'] as const;
export type Lang = (typeof languages)[number];

const dictionaries: Record<Lang, Record<string, unknown>> = { ar, en };

function lookup(lang: Lang, key: string): unknown {
  const dig = (dict: Record<string, unknown>) =>
    key.split('.').reduce<unknown>(
      (acc, part) =>
        acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[part] : undefined,
      dict,
    );
  return dig(dictionaries[lang]) ?? dig(dictionaries.en);
}

/** Like t(), for lists such as home.whyPoints or home.howSteps. */
export function tList<T>(lang: Lang, key: string): T[] {
  const value = lookup(lang, key);
  return Array.isArray(value) ? (value as T[]) : [];
}

/** Look up a dot-separated key, e.g. t('ar', 'nav.services'). Falls back to the
 *  English value, then to the key itself, so a missing translation never crashes the build. */
export function t(lang: Lang, key: string): string {
  const value = lookup(lang, key);
  return typeof value === 'string' ? value : key;
}

/** Price formatting lives in ONE place (context.md section 5).
 *  English: $549 — Arabic: 549$ (symbol kept, digits Western in both). */
export function formatPrice(lang: Lang, amount: number): string {
  return lang === 'ar' ? `${amount}$` : `$${amount}`;
}

/** Format a possible price range: $110–$130 / 110$–130$ */
export function formatPriceRange(lang: Lang, from: number, to: number | null): string {
  if (to === null || to === from) return formatPrice(lang, from);
  return t(lang, 'services.range')
    .replace('{from}', formatPrice(lang, from))
    .replace('{to}', formatPrice(lang, to));
}

/** Same page, other language: /ar/services/ <-> /en/services/ */
export function otherLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}

export function togglePath(lang: Lang, path: string): string {
  return path.replace(/^\/(ar|en)(?=\/|$)/, `/${otherLang(lang)}`);
}
