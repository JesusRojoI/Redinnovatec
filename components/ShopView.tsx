"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownUp, ChevronRight, SlidersHorizontal } from "lucide-react";
import { products } from "@/lib/products";
import { useLanguage } from "./LanguageProvider";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import PaymentLogos from "./PaymentLogos";

type Sort = "default" | "price-asc" | "price-desc" | "name";

export default function ShopView() {
  const { t, raw } = useLanguage();
  const [sort, setSort] = useState<Sort>("default");

  const sorted = useMemo(() => {
    const copy = [...products];
    switch (sort) {
      case "price-asc":
        return copy.sort((a, b) => a.price - b.price);
      case "price-desc":
        return copy.sort((a, b) => b.price - a.price);
      case "name":
        return copy.sort((a, b) => a.title.localeCompare(b.title, "es"));
      default:
        return copy;
    }
  }, [sort]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10 pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-ember/20 blur-3xl" aria-hidden="true" />
        <div className="container-x relative">
          <nav className="flex items-center gap-1.5 text-xs font-semibold text-muted" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-brand">
              {t("nav.home")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ink">{t("shop.title")}</span>
          </nav>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow">{raw.catalog.kicker}</p>
              <h1 className="display mt-4 max-w-3xl text-4xl text-balance sm:text-5xl lg:text-6xl">{raw.shop.title}</h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">{raw.shop.lead}</p>
            </div>
            <div className="hidden lg:block">
              <PaymentLogos withLabel />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-x">
          <div className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white/45 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-muted">
              <SlidersHorizontal className="h-4 w-4 text-brand" />
              {t("shop.showing")}
            </div>
            <label className="flex items-center gap-2.5 text-xs font-bold text-muted">
              <ArrowDownUp className="h-4 w-4" />
              <span className="hidden sm:inline">{t("shop.sort")}</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="h-10 rounded-xl border border-ink/15 bg-paper px-3 pr-8 text-xs font-bold text-ink outline-none focus:border-brand"
              >
                <option value="default">{raw.shop.sortDefault}</option>
                <option value="price-asc">{raw.shop.sortPriceAsc}</option>
                <option value="price-desc">{raw.shop.sortPriceDesc}</option>
                <option value="name">{raw.shop.sortName}</option>
              </select>
            </label>
          </div>

          {sorted.length === 0 ? (
            <p className="mt-12 rounded-2xl border border-ink/10 bg-white/50 p-10 text-center text-sm text-muted">
              {raw.shop.empty}
            </p>
          ) : (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sorted.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 3) as 0 | 1 | 2}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[1.75rem] border border-ink/10 bg-paper-2/50 p-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-xl font-semibold">{raw.finalCta.quoteTitle}</p>
              <p className="mt-1 text-sm text-muted">{raw.finalCta.quoteText}</p>
            </div>
            <Link href="/personalizado" className="btn-dark shrink-0">
              {raw.finalCta.quoteCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
