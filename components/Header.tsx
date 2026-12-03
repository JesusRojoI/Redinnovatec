"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mail, Menu, Phone, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";
import { useCart } from "./CartProvider";

const navItems = [
  { key: "home", href: "/" },
  { key: "services", href: "/shop" },
  { key: "process", href: "/#proceso" },
  { key: "trust", href: "/#confianza" },
  { key: "contact", href: "/#contacto" },
];

export default function Header() {
  const { t, raw } = useLanguage();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="bg-ink text-paper">
        <div className="container-x flex min-h-10 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[0.68rem] font-semibold tracking-wide">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`tel:${raw.announcement.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-paper/80 transition hover:text-paper">
              <Phone className="h-3.5 w-3.5 text-ember" />
              {raw.announcement.phone}
            </a>
            <a href={`mailto:${raw.announcement.email}`} className="inline-flex items-center gap-2 text-paper/80 transition hover:text-paper">
              <Mail className="h-3.5 w-3.5 text-ember" />
              {raw.announcement.email}
            </a>
          </div>
          <span className="hidden text-paper/45 sm:block">{raw.announcement.hours}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/80 backdrop-blur-xl">
        <div className="container-x flex min-h-[4.6rem] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/70 transition hover:bg-ink/5 hover:text-ink"
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            <Link
              href="/cart"
              aria-label={t("nav.cart")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white/50 text-ink transition hover:bg-white"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[0.62rem] font-extrabold text-white">
                  {count}
                </span>
              ) : null}
            </Link>
            <Link href="/shop" className="btn-dark hidden h-10 min-h-10 px-5 text-xs sm:inline-flex">
              {t("nav.catalog")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t("nav.menu")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white/50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t("nav.menu")}>
          <button
            type="button"
            aria-label={t("nav.close")}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(88vw,23rem)] flex-col bg-paper p-6 shadow-lift">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("nav.close")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-1" aria-label="Móvil">
              {navItems.map((item, index) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-ink/10 py-4 font-display text-2xl font-semibold tracking-tight"
                >
                  {t(`nav.${item.key}`)}
                  <span className="text-xs font-bold text-brand">0{index + 1}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <LanguageSwitcher />
              <Link href="/shop" onClick={() => setOpen(false)} className="btn-primary w-full">
                {t("nav.catalog")}
              </Link>
              <div className="space-y-1 text-xs text-muted">
                <a href={`mailto:${raw.announcement.email}`} className="block">
                  {raw.announcement.email}
                </a>
                <a href={`tel:${raw.announcement.phone.replace(/\s/g, "")}`} className="block">
                  {raw.announcement.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
