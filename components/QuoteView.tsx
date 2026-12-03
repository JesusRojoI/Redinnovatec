"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CreditCard, FileText, ShieldCheck } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import PaymentLogos from "./PaymentLogos";

export default function QuoteView() {
  const { t, raw } = useLanguage();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", quoteId: "", amount: "" });
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(form.amount);
    if (!form.name.trim() || !form.email.trim() || !form.quoteId.trim() || !Number.isFinite(amount) || amount <= 0) {
      setError(raw.quote.errorFields);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(raw.errors.invalidEmail);
      return;
    }
    window.sessionStorage.setItem(
      "ri_quote",
      JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        quoteId: form.quoteId.trim(),
        amount,
      }),
    );
    router.push("/checkout?cotizacion=1");
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10 py-14 md:py-20">
        <div className="absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">{raw.quote.eyebrow}</p>
            <h1 className="display mt-4 max-w-2xl text-4xl text-balance sm:text-5xl lg:text-6xl">{raw.quote.title}</h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">{raw.quote.lead}</p>
            <div className="mt-7">
              <PaymentLogos withLabel />
            </div>
            <Link href="/" className="link-underline mt-7 text-sm text-brand">
              <ArrowLeft className="h-4 w-4" />
              {raw.quote.back}
            </Link>
          </div>

          <div className="grid gap-3">
            {raw.quote.steps.map((step, index) => {
              const Icon = index === 0 ? FileText : index === 1 ? CreditCard : ShieldCheck;
              return (
                <div
                  key={step}
                  className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/50 p-5 transition hover:border-brand/25 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-paper">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-brand">
                      0{index + 1}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-6 text-ink/75">{step}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-x grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-ink/10 bg-white/60 p-5 shadow-soft sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className="label">{raw.quote.name}</label>
                <input
                  id="quote-name"
                  className="field"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder={raw.quote.namePlaceholder}
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="quote-email" className="label">{raw.quote.email}</label>
                <input
                  id="quote-email"
                  type="email"
                  className="field"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  placeholder={raw.quote.emailPlaceholder}
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <label htmlFor="quote-id" className="label">{raw.quote.quoteId}</label>
                <input
                  id="quote-id"
                  className="field uppercase"
                  value={form.quoteId}
                  onChange={(event) => setForm((current) => ({ ...current, quoteId: event.target.value }))}
                  placeholder={raw.quote.quoteIdPlaceholder}
                  required
                />
              </div>
              <div>
                <label htmlFor="quote-amount" className="label">{raw.quote.amount}</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted">$</span>
                  <input
                    id="quote-amount"
                    inputMode="decimal"
                    className="field pl-8"
                    value={form.amount}
                    onChange={(event) => {
                      const next = event.target.value.replace(/[^\d.]/g, "");
                      setForm((current) => ({ ...current, amount: next }));
                    }}
                    placeholder={raw.quote.amountPlaceholder}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-ember/30 bg-ember/10 p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <p className="text-xs leading-5 text-ink/70">{raw.quote.amountNote}</p>
            </div>

            {error ? (
              <p className="mt-4 rounded-xl bg-brand/10 px-4 py-3 text-sm font-semibold text-brand-dark">{error}</p>
            ) : null}

            <button type="submit" className="btn-primary mt-6 w-full">
              {raw.quote.continue}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <aside className="rounded-[2rem] border border-ink/10 bg-ink p-6 text-paper shadow-soft sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-ember">
              <FileText className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold">{raw.finalCta.quoteTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-paper/60">{raw.finalCta.quoteText}</p>
            <div className="mt-7 space-y-3 border-t border-white/10 pt-5">
              {[raw.hero.badges[0], raw.hero.badges[1], raw.hero.badges[2]].map((badge) => (
                <p key={badge} className="flex items-center gap-2 text-xs text-paper/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  {badge}
                </p>
              ))}
            </div>
            <div className="mt-7 border-t border-white/10 pt-5">
              <PaymentLogos variant="dark" />
            </div>
            <p className="mt-5 text-[0.68rem] leading-5 text-paper/35">{t("checkout.terms")}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
