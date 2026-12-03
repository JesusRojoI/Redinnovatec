"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Lock, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import QuantityStepper from "./QuantityStepper";
import PaymentLogos from "./PaymentLogos";

export default function CartView() {
  const { t, raw, pick, money } = useLanguage();
  const { detailed, count, subtotal, tax, total, updateQty, removeItem, clearCart, hydrated } = useCart();

  if (!hydrated) {
    return (
      <section className="container-x py-20 md:py-28">
        <div className="h-10 w-52 animate-pulse rounded-full bg-ink/10" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="h-72 animate-pulse rounded-[2rem] bg-ink/5" />
          <div className="h-72 animate-pulse rounded-[2rem] bg-ink/5" />
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{raw.catalog.kicker}</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl">{raw.cart.title}</h1>
            <p className="mt-2 text-sm text-muted">
              {count} {raw.cart.itemsCount} · {raw.cart.netNote}
            </p>
          </div>
          <Link href="/shop" className="link-underline text-sm text-brand">
            {raw.cart.continue}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {detailed.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-[2rem] border border-ink/10 bg-white/45 px-6 py-20 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink/5 text-ink/40">
              <ShoppingBag className="h-7 w-7" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-semibold">{raw.cart.empty}</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{raw.common?.taxNote ?? raw.catalog.lead}</p>
            <Link href="/shop" className="btn-primary mt-6">
              {raw.cart.emptyCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.5fr_0.8fr]">
            <div className="overflow-hidden rounded-[1.8rem] border border-ink/10 bg-white/50">
              <div className="hidden grid-cols-[1fr_auto_auto_auto] gap-4 border-b border-ink/10 px-6 py-3 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted sm:grid">
                <span>{raw.cart.product}</span>
                <span className="w-28 text-center">{raw.cart.qty}</span>
                <span className="w-24 text-right">{raw.cart.total}</span>
                <span className="w-6" />
              </div>

              {detailed.map((item) => (
                <div
                  key={item.slug}
                  className="grid grid-cols-[1fr_auto] gap-4 border-b border-ink/10 p-4 last:border-0 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 gap-4">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-ink/5"
                    >
                      <Image
                        src={item.product.cover}
                        alt={item.product.title}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="min-w-0 self-center">
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="line-clamp-2 font-display text-base font-semibold leading-snug transition hover:text-brand"
                      >
                        {item.product.title}
                      </Link>
                      <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                        {pick(item.product.level)} · {money(item.product.price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        className="mt-2 inline-flex items-center gap-1.5 text-[0.65rem] font-bold text-muted transition hover:text-brand"
                      >
                        <Trash2 className="h-3 w-3" />
                        {raw.cart.remove}
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 justify-self-start sm:col-span-1 sm:w-28 sm:justify-self-center">
                    <QuantityStepper
                      value={item.qty}
                      onChange={(value) => updateQty(item.slug, value)}
                      label={raw.cart.qty}
                    />
                  </div>

                  <p className="col-span-2 text-right text-base font-extrabold sm:col-span-1 sm:w-24">
                    {money(item.lineTotal)}
                  </p>
                  <span className="hidden w-6 sm:block" />
                </div>
              ))}

              <div className="flex items-center justify-between px-4 py-4 sm:px-6">
                <Link href="/shop" className="text-xs font-bold text-muted transition hover:text-brand">
                  {raw.cart.continue}
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-bold text-muted transition hover:text-brand"
                >
                  {raw.cart.clear}
                </button>
              </div>
            </div>

            <aside className="sticky top-28 rounded-[1.8rem] border border-ink/10 bg-ink p-6 text-paper shadow-soft">
              <h2 className="font-display text-2xl font-semibold">{raw.cart.summary}</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between text-paper/60">
                  <span>{raw.cart.subtotal}</span>
                  <span className="font-semibold text-paper">{money(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-paper/60">
                  <span>{raw.cart.tax}</span>
                  <span className="font-semibold text-paper">{money(tax)}</span>
                </div>
                <div className="flex items-end justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-paper/55">
                    {raw.cart.totalDue}
                  </span>
                  <span className="text-2xl font-extrabold tracking-tight text-ember">{money(total)}</span>
                </div>
              </div>

              {subtotal > 0 ? (
                <Link href="/checkout" className="btn-primary mt-6 w-full">
                  {raw.cart.checkout}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <Link href="/personalizado" className="btn-primary mt-6 w-full">
                  {raw.finalCta.quoteCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              <p className="mt-4 flex items-start gap-2 text-[0.68rem] leading-5 text-paper/45">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
                {raw.checkout.cardNote}
              </p>

              <div className="mt-5 border-t border-white/10 pt-4">
                <PaymentLogos variant="dark" />
              </div>

              <ul className="mt-4 space-y-2">
                {[raw.hero.badges[0], raw.hero.badges[1], raw.hero.badges[2]].map((badge) => (
                  <li key={badge} className="flex items-center gap-2 text-[0.68rem] text-paper/55">
                    <Check className="h-3 w-3 text-ember" />
                    {badge}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
