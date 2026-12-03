"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import es from "@/lib/dictionaries/es.json";
import en from "@/lib/dictionaries/en.json";
import type { Lang, Localized } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/format";

type Dictionary = typeof es;

const dictionaries: Record<Lang, Dictionary> = { es, en };

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (path: string) => string;
  raw: Dictionary;
  pick: (value: Localized) => string;
  money: (value: number) => string;
  date: (value: Date | string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolvePath(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((current, key) => {
    if (current && typeof current === "object" && key in current) {
      return (current as Record<string, unknown>)[key];
    }
    return undefined;
  }, source);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const stored = window.localStorage.getItem("ri_lang");
    if (stored === "en" || stored === "es") {
      setLangState(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("ri_lang", next);
    document.documentElement.lang = next;
  }, []);

  const t = useCallback(
    (path: string) => {
      const value = resolvePath(dictionaries[lang], path);
      return typeof value === "string" ? value : path;
    },
    [lang],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t,
      raw: dictionaries[lang],
      pick: (localized: Localized) => localized[lang] ?? localized.es,
      money: (amount: number) => formatCurrency(amount, lang),
      date: (date: Date | string) => formatDate(date, lang),
    }),
    [lang, setLang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
