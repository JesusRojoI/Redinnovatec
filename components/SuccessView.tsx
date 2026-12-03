"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Mail, ShieldCheck, ShoppingBag } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import PaymentLogos from "./PaymentLogos";
import type { LastOrder } from "@/lib/types";

export default function SuccessView() {
  const { t, raw, money, date } = useLanguage();
  const [order, setOrder] = useState<LastOrder | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem("ri_last_order");
      if (stored) setOrder(JSON.parse(stored) as LastOrder);
    } catch {
      setOrder(null);
    }
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <section className="container-x py-20 md:py-28">
        <div className="mx-auto h-96 max-w-2xl animate-pulse rounded-[2rem] bg-ink/5" />
      </section>
    );
  }

  if (!order) {
    return (
      <section className="container-x py-20 md:py-28">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2rem] border border-ink/10 bg-white/50 px-6 py-16 text-center">
          <ShoppingBag className="h-10 w-10 text-ink/30" />
          <h1 className="mt-5 font-display text-3xl font-semibold">{raw.success.pending}</h1>
          <p className="mt-2 text-sm leading-6 text-muted">{raw.success.pendingText}</p>
          <Link href="/shop" className="btn-primary mt-6">
            {raw.success.pendingCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-14 md:py-20">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-x relative mx-auto max-w-3xl">
        <div className="overflow-hidden rounded-[2.4rem] border border-ink/10 bg-white/65 shadow-soft">
          <div className="relative overflow-hidden bg-ink px-6 py-12 text-center text-paper sm:px-10">
            <div className="absolute inset-0 grid-lines-dark opacity-40" aria-hidden="true" />
            <div className="absolute left-1/2 top-0 h-52 w-52 -translate-x-1/2 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-teal/40 bg-teal/15 text-teal">
              <Check className="h-8 w-8" />
            </div>
            <h1 className="display relative mt-6 text-4xl sm:text-5xl">{raw.success.title}</h1>
            <p className="relative mx-auto mt-3 max-w-md text-sm leading-6 text-paper/60">{raw.success.text}</p>
          </div>

          <div className="p-6 sm:p-9">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 bg-paper/70 p-4">
                <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">{raw.success.order}</dt>
                <dd className="mt-1 break-all text-sm font-extrabold tracking-wide">{order.reference}</dd>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-paper/70 p-4">
                <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">{raw.success.total}</dt>
                <dd className="mt-1 text-lg font-extrabold text-brand">{money(order.total)}</dd>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-paper/70 p-4">
                <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">{raw.success.date}</dt>
                <dd className="mt-1 text-sm font-semibold">{date(order.date)}</dd>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-paper/70 p-4">
                <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">{raw.success.email}</dt>
                <dd className="mt-1 break-all text-sm font-semibold">{order.email}</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-teal/20 bg-teal/5 p-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <p className="text-xs leading-5 text-ink/70">{raw.success.note}</p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="btn-primary flex-1">
                {raw.success.shop}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/" className="btn-outline flex-1">
                {raw.success.back}
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
              <PaymentLogos />
              <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-teal" />
                Etomin
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
