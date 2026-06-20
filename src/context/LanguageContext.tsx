"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { type Lang, getTranslation } from "@/lib/translations";
import { getBugFlag } from "@/lib/flags";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const untranslatedBugOn = getBugFlag("UNTRANSLATED");

  const t = useCallback(
    (key: string) => getTranslation(lang, key, untranslatedBugOn),
    [lang, untranslatedBugOn]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
