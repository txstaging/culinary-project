"use client";

import { createContext, useContext, useMemo } from "react";
import { translator, type Lang } from "./lang";

const LangContext = createContext<Lang>("ar");

export default function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** The visitor's language, for client components. */
export function useLang(): Lang {
  return useContext(LangContext);
}

/** t(arabic, english) for client components. */
export function useT() {
  const lang = useLang();
  return useMemo(() => translator(lang), [lang]);
}
