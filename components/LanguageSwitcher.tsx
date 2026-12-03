"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import type { Lang } from "@/lib/types";

function MexicoFlag() {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 overflow-hidden rounded-[2px]" aria-hidden="true">
      <rect width="8" height="16" fill="#0B6B3A" />
      <rect x="8" width="8" height="16" fill="#F7F3EA" />
      <rect x="16" width="8" height="16" fill="#D62828" />
      <circle cx="12" cy="8" r="2" fill="none" stroke="#B48A2C" strokeWidth="0.7" />
    </svg>
  );
}

function UsFlag() {
  return (
    <svg viewBox="0 0 24 16" className="h-4 w-6 overflow-hidden rounded-[2px]" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12, 14].map((y) => (
        <rect key={y} y={y} width="24" height="1.23" fill="#B22234" />
      ))}
      <rect width="11" height="8.6" fill="#3C3B6E" />
      {[2, 5, 8].map((x) =>
        [2, 5, 7].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.45" fill="#fff" />),
      )}
    </svg>
  );
}

export default function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function choose(next: Lang) {
    setLang(next);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("language.switch")}
        className={`flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-bold transition ${
          dark
            ? "border-white/15 bg-white/5 text-paper hover:bg-white/10"
            : "border-ink/15 bg-white/50 text-ink hover:bg-white"
        }`}
      >
        {lang === "es" ? <MexicoFlag /> : <UsFlag />}
        <span className="uppercase tracking-[0.12em]">{lang}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label={t("language.switch")}
          className="absolute right-0 top-12 z-50 w-44 overflow-hidden rounded-2xl border border-ink/10 bg-paper p-1.5 text-ink shadow-lift"
        >
          {(["es", "en"] as Lang[]).map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={lang === code}
                onClick={() => choose(code)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition hover:bg-ink/5 ${
                  lang === code ? "bg-ink/5" : ""
                }`}
              >
                {code === "es" ? <MexicoFlag /> : <UsFlag />}
                <span>{t(`language.${code}`)}</span>
                {lang === code ? <Check className="ml-auto h-4 w-4 text-brand" /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
