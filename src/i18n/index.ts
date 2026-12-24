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
  // Arabic prices are wrapped in Unicode isolates so "549$" keeps its order inside RTL text.
  const value = amount.toLocaleString('en-US'); // 1,249 in both languages
  return lang === 'ar' ? `\u2066${value}$\u2069` : `$${value}`;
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
  const prefix = /^\/(ar|en)(?=\/|$)/;
  // Pages without a language prefix (404) switch to the other home page.
  if (!prefix.test(path)) return `/${otherLang(lang)}/`;
  return path.replace(prefix, `/${otherLang(lang)}`);
}

/** "2026-12" -> "December 2026" / "ديسمبر 2026" (Western digits in both). */
export function formatMonth(lang: Lang, isoMonth: string): string {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoMonth}-01T00:00:00Z`));
}
