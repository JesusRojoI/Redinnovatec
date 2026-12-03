"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  User,
} from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import { cardBrand, isValidExpiry, luhnCheck, roundMoney } from "@/lib/format";
import type { Lang, LastOrder, QuoteOrder } from "@/lib/types";

const mexicanStates = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas",
];

const countries = [
  { value: "MX", es: "México", en: "Mexico" },
  { value: "US", es: "Estados Unidos", en: "United States" },
  { value: "CA", es: "Canadá", en: "Canada" },
  { value: "ES", es: "España", en: "Spain" },
];

type FormState = {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion: string;
  direccion2: string;
  ciudad: string;
  estado: string;
  cp: string;
  pais: string;
  empresa: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

const emptyForm: FormState = {
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  direccion: "",
  direccion2: "",
  ciudad: "",
  estado: "Ciudad de México",
  cp: "",
  pais: "MX",
  empresa: "",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

export default function CheckoutView() {
  const { t, raw, money, lang, pick } = useLanguage();
  const { detailed, subtotal, tax, total, items, clearCart, hydrated } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [quoteMode, setQuoteMode] = useState(false);
  const [quote, setQuote] = useState<QuoteOrder | null>(null);
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuoteMode(params.get("cotizacion") === "1");
    try {
      const stored = window.sessionStorage.getItem("ri_quote");
      if (stored) {
        const parsed = JSON.parse(stored) as QuoteOrder;
        if (parsed && typeof parsed.amount === "number" && parsed.quoteId) {
          setQuote(parsed);
          setForm((current) => ({
            ...current,
            nombre: current.nombre || parsed.name,
            email: current.email || parsed.email,
          }));
        }
      }
    } catch {
      setQuote(null);
    }
    setReady(true);
  }, []);

  const quoteSubtotal = quote ? roundMoney(quote.amount) : 0;
  const quoteTax = quote ? roundMoney(quoteSubtotal * 0.16) : 0;
  const quoteTotal = quote ? roundMoney(quoteSubtotal + quoteTax) : 0;
  const payable = quoteMode ? quoteTotal : total;

  const countryOptions = useMemo(
    () => countries.map((country) => ({ value: country.value, label: country[lang] })),
    [lang],
  );

  function field(key: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function formatCardNumber(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 19);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function formatExpiry(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }

  function validate(): string | null {
    if (quoteMode) {
      if (!quote || quote.amount <= 0) return raw.checkout.errorAmount;
    } else if (!items.length || payable <= 0) {
      return raw.checkout.errorAmount;
    }

    const required: (keyof FormState)[] = [
      "nombre",
      "apellido",
      "email",
      "telefono",
      "direccion",
      "ciudad",
      "estado",
      "cp",
      "cardName",
      "cardNumber",
      "expiry",
      "cvv",
    ];
    if (required.some((key) => !form[key].trim())) return raw.checkout.errorFields;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return raw.errors.invalidEmail;
    if (!luhnCheck(form.cardNumber)) return raw.errors.invalidCard;
    if (!isValidExpiry(form.expiry)) return raw.errors.invalidExpiry;
    if (!/^\d{3,4}$/.test(form.cvv)) return raw.errors.invalidCvv;
    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const validation = validate();
    if (validation) {
      setError(validation);
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/pago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: quoteMode ? "quote" : "cart",
          items: items.map((item) => ({ slug: item.slug, qty: item.qty })),
          quoteId: quote?.quoteId,
          quoteAmount: quote?.amount,
          customer: {
            nombre: form.nombre,
            apellido: form.apellido,
            email: form.email,
            telefono: form.telefono,
            direccion: form.direccion,
            direccion2: form.direccion2,
            ciudad: form.ciudad,
            estado: form.estado,
            cp: form.cp,
            pais: form.pais,
            empresa: form.empresa,
          },
          cardData: {
            number: form.cardNumber,
            name: form.cardName,
            expiry: form.expiry,
            cvv: form.cvv,
          },
          lang: lang as Lang,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        if (data.code === "CONFIG") {
          setError(raw.checkout.errorConfig);
        } else {
          setError(data.message || raw.checkout.errorPayment);
        }
        return;
      }

      const lastOrder: LastOrder = {
        reference: data.reference || quote?.quoteId || "",
        total: Number(data.total || payable),
        email: form.email,
        date: new Date().toISOString(),
        kind: quoteMode ? "quote" : "cart",
      };
      window.sessionStorage.setItem("ri_last_order", JSON.stringify(lastOrder));
      window.sessionStorage.removeItem("ri_quote");
      if (!quoteMode) clearCart();
      router.push("/checkout/exito");
    } catch {
      setError(raw.errors.network);
    } finally {
      setSending(false);
    }
  }

  if (!ready || !hydrated) {
    return (
      <section className="container-x py-20 md:py-28">
        <div className="h-10 w-64 animate-pulse rounded-full bg-ink/10" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="h-[34rem] animate-pulse rounded-[2rem] bg-ink/5" />
          <div className="h-80 animate-pulse rounded-[2rem] bg-ink/5" />
        </div>
      </section>
    );
  }

  const empty = quoteMode ? !quote : detailed.length === 0;

  if (empty) {
    return (
      <section className="container-x py-20 md:py-28">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-[2rem] border border-ink/10 bg-white/50 px-6 py-16 text-center">
          <ShoppingBag className="h-10 w-10 text-ink/30" />
          <h1 className="mt-5 font-display text-3xl font-semibold">{raw.checkout.emptyCart}</h1>
          <p className="mt-2 text-sm leading-6 text-muted">{raw.cart.empty}</p>
          <Link href={quoteMode ? "/personalizado" : "/shop"} className="btn-primary mt-6">
            {quoteMode ? raw.quote.title : raw.checkout.emptyCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const brand = cardBrand(form.cardNumber);

  return (
    <section className="py-10 md:py-16">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{raw.cart.checkout}</p>
            <h1 className="display mt-3 text-4xl sm:text-5xl">{raw.checkout.title}</h1>
            <p className="mt-2 text-sm text-muted">{raw.checkout.subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            {[raw.checkout.stepData, raw.checkout.stepPayment, raw.checkout.stepDone].map((step, index) => (
              <div key={step} className="flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[0.6rem] font-extrabold ${
                    index < 2 ? "bg-brand text-white" : "border border-ink/15 text-muted"
                  }`}
                >
                  {index + 1}
                </span>
                <span className={`hidden text-[0.62rem] font-bold uppercase tracking-[0.12em] sm:block ${index < 2 ? "text-ink" : "text-muted"}`}>
                  {step}
                </span>
                {index < 2 ? <span className="h-px w-4 bg-ink/20" /> : null}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-5">
            {/* Contact */}
            <div className="rounded-[1.8rem] border border-ink/10 bg-white/55 p-5 sm:p-7">
              <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-paper">
                  <User className="h-4 w-4" />
                </span>
                {raw.checkout.contactTitle}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="label">{raw.checkout.firstName}</label>
                  <input id="firstName" className="field" value={form.nombre} onChange={(e) => field("nombre", e.target.value)} autoComplete="given-name" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="label">{raw.checkout.lastName}</label>
                  <input id="lastName" className="field" value={form.apellido} onChange={(e) => field("apellido", e.target.value)} autoComplete="family-name" required />
                </div>
                <div>
                  <label htmlFor="email" className="label">{raw.checkout.email}</label>
                  <input id="email" type="email" className="field" value={form.email} onChange={(e) => field("email", e.target.value)} autoComplete="email" required />
                </div>
                <div>
                  <label htmlFor="phone" className="label">{raw.checkout.phone}</label>
                  <input id="phone" type="tel" className="field" value={form.telefono} onChange={(e) => field("telefono", e.target.value)} autoComplete="tel" required />
                </div>
              </div>
            </div>

            {/* Billing */}
            <div className="rounded-[1.8rem] border border-ink/10 bg-white/55 p-5 sm:p-7">
              <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-paper">
                  <MapPin className="h-4 w-4" />
                </span>
                {raw.checkout.billingTitle}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="label">{raw.checkout.address}</label>
                  <input id="address" className="field" value={form.direccion} onChange={(e) => field("direccion", e.target.value)} autoComplete="address-line1" required />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="address2" className="label">{raw.checkout.address2}</label>
                  <input id="address2" className="field" value={form.direccion2} onChange={(e) => field("direccion2", e.target.value)} autoComplete="address-line2" />
                </div>
                <div>
                  <label htmlFor="city" className="label">{raw.checkout.city}</label>
                  <input id="city" className="field" value={form.ciudad} onChange={(e) => field("ciudad", e.target.value)} autoComplete="address-level2" required />
                </div>
                <div>
                  <label htmlFor="state" className="label">{raw.checkout.state}</label>
                  <select id="state" className="field" value={form.estado} onChange={(e) => field("estado", e.target.value)} autoComplete="address-level1">
                    {mexicanStates.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="postal" className="label">{raw.checkout.postal}</label>
                  <input id="postal" className="field" inputMode="numeric" maxLength={10} value={form.cp} onChange={(e) => field("cp", e.target.value.replace(/[^\d]/g, ""))} autoComplete="postal-code" required />
                </div>
                <div>
                  <label htmlFor="country" className="label">{raw.checkout.country}</label>
                  <select id="country" className="field" value={form.pais} onChange={(e) => field("pais", e.target.value)} autoComplete="country">
                    {countryOptions.map((country) => (
                      <option key={country.value} value={country.value}>{country.label}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="company" className="label">{raw.checkout.company}</label>
                  <input id="company" className="field" value={form.empresa} onChange={(e) => field("empresa", e.target.value)} autoComplete="organization" />
                </div>
              </div>
            </div>

            {/* Card */}
            <div className="rounded-[1.8rem] border border-ink/10 bg-white/55 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-paper">
                    <CreditCard className="h-4 w-4" />
                  </span>
                  {raw.checkout.cardTitle}
                </h2>
                <div className="flex items-center gap-2">
                  <Image src="/visa.svg" alt="Visa" width={44} height={18} className={`h-4 w-auto object-contain transition ${brand && brand !== "visa" ? "opacity-35" : ""}`} />
                  <Image src="/mastercard.svg" alt="Mastercard" width={34} height={22} className={`h-6 w-auto object-contain transition ${brand && brand !== "mastercard" ? "opacity-35" : ""}`} />
                  <span className="mx-1 h-5 w-px bg-ink/15" />
                  <Image src="/etomin.svg" alt="Etomin" width={64} height={18} className="h-4 w-auto object-contain" />
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="cardName" className="label">{raw.checkout.cardName}</label>
                  <input id="cardName" className="field" value={form.cardName} onChange={(e) => field("cardName", e.target.value)} placeholder={raw.checkout.cardNamePlaceholder} autoComplete="cc-name" required />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cardNumber" className="label">{raw.checkout.cardNumber}</label>
                  <input id="cardNumber" className="field tracking-[0.12em]" inputMode="numeric" value={form.cardNumber} onChange={(e) => field("cardNumber", formatCardNumber(e.target.value))} placeholder={raw.checkout.cardNumberPlaceholder} autoComplete="cc-number" required />
                </div>
                <div>
                  <label htmlFor="expiry" className="label">{raw.checkout.expiry}</label>
                  <input id="expiry" className="field" inputMode="numeric" value={form.expiry} onChange={(e) => field("expiry", formatExpiry(e.target.value))} placeholder={raw.checkout.expiryPlaceholder} autoComplete="cc-exp" required />
                </div>
                <div>
                  <label htmlFor="cvv" className="label">{raw.checkout.cvv}</label>
                  <input id="cvv" type="password" className="field" inputMode="numeric" maxLength={4} value={form.cvv} onChange={(e) => field("cvv", e.target.value.replace(/\D/g, ""))} placeholder={raw.checkout.cvvPlaceholder} autoComplete="cc-csc" required />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-paper/80 px-4 py-3">
                <span className="inline-flex items-center gap-2 text-[0.68rem] font-semibold text-muted">
                  <Lock className="h-3.5 w-3.5 text-teal" />
                  {raw.checkout.secure}
                </span>
                <Image src="/secure.svg" alt="Pago seguro" width={26} height={26} className="h-6 w-auto object-contain" />
              </div>

              <p className="mt-3 text-[0.68rem] leading-5 text-muted">{raw.checkout.cardNote}</p>
            </div>

            {error ? (
              <div className="flex items-start gap-3 rounded-xl border border-brand/20 bg-brand/10 px-4 py-3 text-sm font-semibold text-brand-dark">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            ) : null}
          </div>

          {/* Summary */}
          <aside className="sticky top-28 rounded-[1.8rem] border border-ink/10 bg-ink p-6 text-paper shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold">{raw.checkout.summaryTitle}</h2>
              {!quoteMode ? (
                <Link href="/cart" className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ember transition hover:text-paper">
                  {raw.checkout.editCart}
                </Link>
              ) : null}
            </div>

            <div className="mt-5 max-h-64 space-y-3 overflow-auto pr-1">
              {quoteMode && quote ? (
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ember">
                        {raw.checkout.quoteSummary}
                      </p>
                      <p className="mt-1 text-sm font-semibold">{quote.quoteId}</p>
                    </div>
                    <p className="text-sm font-bold">{money(quote.amount)}</p>
                  </div>
                </div>
              ) : (
                detailed.map((item) => (
                  <div key={item.slug} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-xs font-semibold leading-5 text-paper/80">{item.product.title}</p>
                      <p className="text-[0.6rem] uppercase tracking-[0.1em] text-paper/35">
                        {pick(item.product.level)} × {item.qty}
                      </p>
                    </div>
                    <p className="shrink-0 text-xs font-bold">{money(item.lineTotal)}</p>
                  </div>
                ))
              )}
            </div>

            <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm">
              <div className="flex items-center justify-between text-paper/55">
                <span>{raw.checkout.amount}</span>
                <span className="font-semibold text-paper">{money(quoteMode ? quoteSubtotal : subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-paper/55">
                <span>{raw.checkout.iva}</span>
                <span className="font-semibold text-paper">{money(quoteMode ? quoteTax : tax)}</span>
              </div>
              <div className="flex items-end justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-paper/55">{raw.checkout.total}</span>
                <span className="text-2xl font-extrabold tracking-tight text-ember">{money(payable)}</span>
              </div>
            </div>

            <button type="submit" disabled={sending} className="btn-primary mt-6 w-full disabled:opacity-60">
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {raw.checkout.paying}
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  {raw.checkout.pay}
                </>
              )}
            </button>

            <p className="mt-4 text-center text-[0.65rem] leading-5 text-paper/40">{raw.checkout.terms}</p>

            <div className="mt-4 flex justify-center border-t border-white/10 pt-4">
              <Image src="/secure.svg" alt="Pago seguro" width={34} height={34} className="h-8 w-auto object-contain" />
            </div>

            <ul className="mt-4 space-y-2">
              {[raw.hero.badges[0], raw.hero.badges[1], raw.hero.badges[2]].map((badge) => (
                <li key={badge} className="flex items-center gap-2 text-[0.68rem] text-paper/50">
                  <Check className="h-3 w-3 text-ember" />
                  {badge}
                </li>
              ))}
            </ul>
          </aside>
        </form>
      </div>
    </section>
  );
}
