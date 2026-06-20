"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="bg-navy-900 text-white">
      <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-gold-500">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold-400" fill="currentColor">
              <path d="M12 2L4 7v2h16V7L12 2zM6 11v6h3v-6H6zm5 0v6h2v-6h-2zm4 0v6h3v-6h-3zM3 19v2h18v-2H3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight tracking-wide">{t("app.title")}</h1>
            <p className="text-[10px] leading-tight text-navy-200">{t("app.subtitle")}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-navy-600 bg-navy-800 p-0.5">
          <button
            onClick={() => setLang("en")}
            className={`rounded px-2 py-1 text-xs font-semibold transition-colors ${
              lang === "en" ? "bg-gold-500 text-navy-900" : "text-navy-200 hover:text-white"
            }`}
          >
            {t("lang.en")}
          </button>
          <button
            onClick={() => setLang("bm")}
            className={`rounded px-2 py-1 text-xs font-semibold transition-colors ${
              lang === "bm" ? "bg-gold-500 text-navy-900" : "text-navy-200 hover:text-white"
            }`}
          >
            {t("lang.bm")}
          </button>
        </div>
      </div>
    </header>
  );
}
