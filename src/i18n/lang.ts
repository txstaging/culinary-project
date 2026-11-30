export type Lang = "ar" | "en";

/** Cookie that remembers the visitor's language choice. Arabic is the default. */
export const LANG_COOKIE = "lang";

export function toLang(value: string | undefined | null): Lang {
  return value === "en" ? "en" : "ar";
}

export function dirOf(lang: Lang): "rtl" | "ltr" {
  return lang === "en" ? "ltr" : "rtl";
}

/** Returns t(arabic, english): picks the string for the current language. */
export function translator(lang: Lang) {
  return function t<T>(ar: T, en: T): T {
    return lang === "en" ? en : ar;
  };
}

export type T = ReturnType<typeof translator>;
