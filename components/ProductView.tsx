"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, ChevronRight, Clock, FileText, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { getRelated } from "@/lib/products";
import type { Product } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";
import AddToCartButton from "./AddToCartButton";
import QuantityStepper from "./QuantityStepper";
import ProductCard from "./ProductCard";
import PaymentLogos from "./PaymentLogos";
import Reveal from "./Reveal";

export default function ProductView({ product }: { product: Product }) {
  const { t, raw, pick, money } = useLanguage();
  const [qty, setQty] = useState(1);
  const related = getRelated(product.slug, 4);

  return (
    <>
      <section className="border-b border-ink/10 pb-14 pt-8 md:pb-20 md:pt-10">
        <div className="container-x">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-brand">
              {t("nav.home")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/shop" className="transition hover:text-brand">
              {t("product.breadcrumb")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="max-w-[16rem] truncate text-ink sm:max-w-none">{product.title}</span>
          </nav>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2.2rem] border border-ink/10 bg-ink shadow-soft">
                  <Image
                    src={product.cover}
                    alt={product.title}
                    fill
                    preload
                    sizes="(max-width: 1024px) 92vw, 48vw"
                    className="object-cover saturate-[0.82]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="flex h-9 min-w-9 items-center justify-center rounded-full bg-paper/95 px-2 text-[0.68rem] font-extrabold text-ink">
                      {product.number}
                    </span>
                    <span className="rounded-full border border-white/20 bg-ink/35 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                      {pick(product.level)}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-paper">
                    <div>
                      <p className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-paper/60">
                        {raw.product.category}
                      </p>
                      <p className="mt-1 text-sm font-semibold">{raw.product.net}</p>
                    </div>
                    <Sparkles className="h-6 w-6 text-ember" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {[raw.product.deliverablesTitle, raw.product.resultTitle, raw.product.secure].map((label) => (
                    <div key={label} className="flex min-h-16 items-center justify-center rounded-xl border border-ink/10 bg-white/45 px-2 text-center text-[0.62rem] font-bold uppercase tracking-[0.11em] text-ink/60">
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <p className="eyebrow">{raw.product.category}</p>
              <h1 className="display mt-4 text-3xl text-balance sm:text-4xl lg:text-5xl">{product.title}</h1>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{pick(product.description)}</p>

              <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1 border-y border-ink/10 py-5">
                <p className={`font-extrabold tracking-tight ${product.price > 0 ? "text-4xl" : "font-display text-3xl"}`}>
                  {product.price > 0 ? money(product.price) : raw.product.customPrice}
                </p>
                <p className="pb-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                  {t("common.mxn")} {t("common.iva")}
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-teal/20 bg-teal/5 p-4">
                <p className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-teal">
                  <ShieldCheck className="h-4 w-4" />
                  {raw.product.resultTitle}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-6 text-ink/75">{pick(product.result)}</p>
              </div>

              {product.price > 0 ? (
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div>
                    <span className="label">{t("product.quantity")}</span>
                    <QuantityStepper value={qty} onChange={setQty} label={t("product.quantity")} />
                  </div>
                  <div className="flex-1">
                    <AddToCartButton slug={product.slug} qty={qty} />
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid gap-4 rounded-2xl border border-ink/10 bg-white/50 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <p className="text-xs leading-5 text-muted">{raw.product.quoteNote}</p>
                  <Link href="/personalizado" className="btn-primary whitespace-nowrap">
                    {raw.finalCta.quoteCta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <PaymentLogos />
                <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-muted">
                  <Lock className="h-3.5 w-3.5 text-teal" />
                  {raw.product.secure}
                </span>
              </div>

              <p className="mt-4 text-xs leading-5 text-muted">{raw.product.note}</p>

              <div className="mt-7 grid gap-3 border-t border-ink/10 pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 text-xs text-muted">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {raw.catalog.lead}
                </div>
                <div className="flex items-start gap-2.5 text-xs text-muted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {raw.team.bullets[2]}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{raw.product.descriptionTitle}</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">{pick(product.description)}</p>
            <div className="mt-6 rounded-2xl border border-ink/10 bg-white/45 p-5">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                {raw.product.resultTitle}
              </p>
              <p className="mt-2 text-sm font-semibold leading-6">{pick(product.result)}</p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <h2 className="display text-2xl sm:text-3xl">{raw.product.deliverablesTitle}</h2>
            <ul className="mt-4 grid gap-3">
              {product.deliverables.map((item, index) => (
                <li
                  key={pick(item)}
                  className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/50 p-4 transition hover:border-brand/25 hover:bg-white"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink text-xs font-extrabold text-paper">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1 text-sm font-medium leading-6 text-ink/80">{pick(item)}</span>
                  <Check className="ml-auto mt-1 h-4 w-4 shrink-0 text-teal" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/10 py-14 md:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{raw.catalog.kicker}</p>
              <h2 className="display mt-3 text-3xl sm:text-4xl">{raw.product.relatedTitle}</h2>
            </div>
            <Link href="/shop" className="link-underline text-sm text-brand">
              {raw.catalog.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 3) as 0 | 1 | 2}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
