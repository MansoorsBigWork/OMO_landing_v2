import { getPrefs, usePrefs } from "./prefs.js";

/* Translations for the signed-in area. Copy is kept beside the code that shows it, as one object
   per language with the same keys in each:

     const COPY = { en: {...}, fr: {...}, de: {...}, ar: {...}, "zh-Hans": {...} }

   Components read their language's copy with useCopy(COPY); code outside React (helpers, data
   formatters) uses copyFor(COPY). In TypeScript a missing language or key is a type error, so
   don't mark the tables `as const` (that would pin every language to the English strings).
   Names, emails, OMO, OMOship and other proper nouns stay as they are. */

export type Lang = "en" | "fr" | "de" | "ar" | "zh-Hans";
export type Translations<T> = Record<Lang, T>;

export const useLang = (): Lang => usePrefs().lang;

// The current language outside React. Only signed-in code calls this, so it's always the saved choice.
export const getLang = (): Lang => getPrefs().lang;

export function useCopy<T>(table: Translations<T>): T {
  return table[useLang()] ?? table.en;
}

export function copyFor<T>(table: Translations<T>, lang: Lang = getLang()): T {
  return table[lang] ?? table.en;
}

// Fills {name} placeholders: fill("Slide {n} of {total}", { n: 2, total: 5 })
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
