"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AddToCartButton from "./AddToCartButton";
import { useLanguage } from "./LanguageProvider";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const { t, raw, money, pick } = useLanguage();

  return (
    <article className="product-card group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-ink/10 bg-white/55 transition duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-lift">
      <Link
        href={`/product/${product.slug}`}
        className="product-media relative block aspect-[4/3]"
        aria-label={product.title}
      >
        <Image
          src={product.cover}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="flex h-9 min-w-9 items-center justify-center rounded-full bg-paper/95 px-2 text-[0.68rem] font-extrabold text-ink">
            {product.number}
          </span>
          <span className="rounded-full border border-white/20 bg-ink/35 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            {pick(product.level)}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-[18px] w-[18px]" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display text-xl font-semibold leading-[1.12] tracking-tight transition group-hover:text-brand md:text-[1.35rem]">
            {product.title}
          </h3>
        </Link>
        <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-muted">{pick(product.tagline)}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <div>
            <p className="text-lg font-extrabold tracking-tight">
              {product.price > 0 ? money(product.price) : raw.product.customPrice}
            </p>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.13em] text-muted">
              {t("common.mxn")} {t("common.iva")}
            </p>
          </div>
          {product.price > 0 ? (
            <AddToCartButton slug={product.slug} compact />
          ) : (
            <Link
              href="/personalizado"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-4 text-xs font-bold text-ink transition hover:border-brand hover:bg-brand hover:text-white"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
              {raw.finalCta.quoteCta}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
