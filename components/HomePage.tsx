"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Check,
  CircleDot,
  Clock,
  FileCheck2,
  Filter,
  GitBranch,
  Layers,
  ListFilter,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { products } from "@/lib/products";
import { useLanguage } from "./LanguageProvider";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import PaymentLogos from "./PaymentLogos";

const capabilityIcons = [MessageSquare, ListFilter, Workflow, Filter, BellRing, GitBranch];
const trustIcons = [ShieldCheck, FileCheck2, RotateCcw];
const recommendationSlugs = [
  "microactivacion-de-respuesta-instantanea",
  "sincronizacion-total-entre-herramientas-digitales",
  "nucleo-de-operacion-inteligente-empresarial",
];

export default function HomePage() {
  const { t, raw, pick, money, lang } = useLanguage();
  const [processStep, setProcessStep] = useState(0);
  const [level, setLevel] = useState(0);
  const recommended = products.find((product) => product.slug === recommendationSlugs[level]) ?? products[0];

  const hero = raw.hero;
  const process = raw.process;
  const contact = raw.contact;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-10 pt-10 md:pb-16 md:pt-16">
        <div
          className="pointer-events-none absolute inset-0 grid-lines opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-ember/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          <div className="max-w-2xl">
            <div className="stagger">
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1 className="display mt-5 text-[3.2rem] text-balance sm:text-6xl lg:text-[5.3rem]">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink/65 sm:text-lg sm:leading-8">
                {hero.text}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/shop" className="btn-primary">
                  {hero.primary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#proceso" className="btn-outline">
                  <CircleDot className="h-4 w-4 text-brand" />
                  {hero.secondary}
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
                {hero.badges.map((badge) => (
                  <li key={badge} className="flex items-center gap-2 text-xs font-semibold text-ink/55">
                    <Check className="h-3.5 w-3.5 text-teal" />
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-[4/4.35] overflow-hidden rounded-[2.4rem] border border-ink/10 bg-ink shadow-lift sm:aspect-[4/3.5] lg:aspect-[4/4.35]">
              <Image
                src="/images/hero.webp"
                alt={hero.imageAlt}
                fill
                preload
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="object-cover saturate-[0.75]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/5" />
              <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(226,58,46,0.32),transparent_45%)]" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-ink/35 px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.17em] text-paper backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
                </span>
                {hero.floatingLabel}
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-paper">
                <div>
                  <p className="text-4xl font-extrabold tracking-tighter sm:text-5xl">{hero.floatingValue}</p>
                  <p className="mt-1 max-w-[12rem] text-xs leading-5 text-paper/65">{hero.floatingText}</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-paper/55">{hero.statLabel}</p>
                  <p className="mt-1.5 text-2xl font-extrabold tracking-tight">{hero.statValue}</p>
                  <p className="text-[0.62rem] text-paper/60">{hero.statText}</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-28 hidden w-40 rounded-2xl border border-ink/10 bg-paper p-4 shadow-soft sm:-left-6 sm:block sm:w-44">
              <div className="flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-muted">
                <Clock className="h-3.5 w-3.5 text-brand" />
                {hero.miniLabel}
              </div>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">{hero.miniValue}</p>
              <p className="text-[0.65rem] leading-4 text-muted">{hero.miniText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="ticker-mask overflow-hidden border-y border-ink/10 bg-paper-2/50">
        <div className="flex w-max animate-marquee items-center py-4">
          {[...raw.ticker.items, ...raw.ticker.items].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-7 whitespace-nowrap px-7 text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-ink/50"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-brand/70" />
            </span>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      <section className="section-y" id="capacidades">
        <div className="container-x">
          <Reveal className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="eyebrow">{raw.capabilities.kicker}</p>
              <h2 className="display mt-4 max-w-xl text-4xl sm:text-5xl">{raw.capabilities.title}</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted md:justify-self-end md:text-base">
              {raw.capabilities.lead}
            </p>
          </Reveal>

          <div className="mt-12 grid overflow-hidden rounded-[1.9rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {raw.capabilities.items.map((item, index) => {
              const Icon = capabilityIcons[index] ?? Zap;
              return (
                <Reveal key={item.title} delay={(index % 3) as 0 | 1 | 2} className="bg-paper">
                  <article className="group relative h-full p-6 transition duration-300 hover:bg-white md:p-8">
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-paper transition duration-300 group-hover:bg-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-lg font-semibold text-ink/20">0{index + 1}</span>
                    </div>
                    <h3 className="mt-7 font-display text-xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-muted">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="dark-section grain relative overflow-hidden">
        <div className="absolute inset-0 grid-lines-dark opacity-40" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10">
                <Image
                  src="/images/data.webp"
                  alt={raw.flow.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 46vw"
                  className="object-cover opacity-85 saturate-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-ink/85 via-ink/10 to-transparent" />
              </div>
              <div className="absolute -bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-soft/90 p-4 backdrop-blur-md sm:left-6 sm:right-auto sm:w-72">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember">
                  <Layers className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ember">{raw.flow.noteLabel}</p>
                  <p className="mt-0.5 text-xs leading-5 text-paper/60">{raw.flow.noteText}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={1}>
            <p className="eyebrow !text-paper/45">{raw.flow.kicker}</p>
            <h2 className="display mt-4 max-w-lg text-4xl text-paper sm:text-5xl">{raw.flow.title}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-paper/60 sm:text-base">{raw.flow.text}</p>
            <ul className="mt-8 space-y-3.5">
              {raw.flow.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-paper/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ember/15 text-ember">
                    <Check className="h-3 w-3" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PaymentLogos variant="dark" withLabel />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section id="proceso" className="section-y scroll-mt-28">
        <div className="container-x">
          <Reveal className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="eyebrow">{process.kicker}</p>
              <h2 className="display mt-4 max-w-xl text-4xl sm:text-5xl">{process.title}</h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-muted md:justify-self-end">{process.lead}</p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <Reveal>
              <div className="overflow-hidden rounded-[1.9rem] border border-ink/10 bg-ink p-2">
                {process.steps.map((step, index) => {
                  const active = processStep === index;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setProcessStep(index)}
                      onMouseEnter={() => setProcessStep(index)}
                      onFocus={() => setProcessStep(index)}
                      aria-pressed={active}
                      className={`flex w-full items-center gap-4 rounded-[1.45rem] px-4 py-5 text-left transition sm:px-5 ${
                        active ? "bg-paper text-ink" : "text-paper/65 hover:bg-white/5"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                          active ? "bg-brand text-white" : "border border-white/15 text-paper/55"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span className="font-display text-xl font-semibold tracking-tight">{step.title}</span>
                        <span
                          className={`mt-1 block text-xs leading-5 transition ${
                            active ? "text-muted" : "text-paper/40"
                          }`}
                        >
                          {step.text}
                        </span>
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition ${active ? "text-brand" : "text-paper/25"}`}
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={1} className="flex">
              <div className="relative flex h-full min-h-[24rem] w-full flex-col justify-between overflow-hidden rounded-[1.9rem] border border-ink/10 bg-paper-2/60 p-7 md:p-10">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[36px] border-brand/10" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-ember/20 blur-2xl" aria-hidden="true" />
                <div className="relative">
                  <span className="chip">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {process.hint}
                  </span>
                  <p className="mt-10 text-7xl font-extrabold tracking-tighter text-ink/10 sm:text-8xl">
                    {String(processStep + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-4 text-3xl sm:text-4xl">{process.steps[processStep].title}</h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-ink/60">
                    {process.steps[processStep].text}
                  </p>
                </div>
                <div className="relative mt-10 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  <Zap className="h-4 w-4 text-brand" />
                  Red Innovatec · AI Operations
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="pb-20 md:pb-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">{raw.team.kicker}</p>
            <h2 className="display mt-4 max-w-xl text-4xl sm:text-5xl">{raw.team.title}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">{raw.team.text}</p>
            <ul className="mt-8 space-y-3.5">
              {raw.team.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm font-medium text-ink/75">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                    <Check className="h-3 w-3" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white/50 px-4 py-2.5 text-xs font-bold">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                <Zap className="h-3 w-3" />
              </span>
              {raw.team.badge}
            </div>
          </Reveal>

          <Reveal delay={1} className="relative">
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-[2.2rem] border border-ink/10">
              <Image
                src="/images/team.webp"
                alt={raw.team.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="object-cover saturate-[0.8]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper px-4 py-3 shadow-soft sm:right-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/10 text-teal">
                <Workflow className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.15em] text-muted">{raw.team.miniLabel}</p>
                <p className="text-sm font-extrabold">{raw.team.miniValue}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Recommender */}
      <section className="relative overflow-hidden border-y border-ink/10 bg-paper-2/50 py-20 md:py-28">
        <div className="absolute inset-0 grid-lines opacity-35" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">{raw.recommender.kicker}</p>
            <h2 className="display mt-4 text-4xl text-balance sm:text-5xl">{raw.recommender.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">{raw.recommender.lead}</p>
          </Reveal>

          <Reveal delay={1} className="mx-auto mt-10 max-w-4xl">
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white/60 shadow-soft">
              <div className="border-b border-ink/10 p-5 md:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
                    {raw.recommender.levelLabel}
                  </span>
                  <span className="text-xs font-bold text-brand">{raw.recommender.levels[level]}</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label={raw.recommender.levelLabel}>
                  {raw.recommender.levels.map((label, index) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setLevel(index)}
                      aria-pressed={level === index}
                      className={`rounded-xl border px-3 py-3 text-xs font-bold transition sm:text-sm ${
                        level === index
                          ? "border-ink bg-ink text-paper shadow-md"
                          : "border-ink/10 bg-paper/60 text-ink/60 hover:border-ink/30 hover:text-ink"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <span
                    className="absolute left-0 top-0 h-full rounded-full bg-brand transition-all duration-500"
                    style={{ width: `${((level + 1) / 3) * 100}%` }}
                  />
                </div>
              </div>

              <div className="grid gap-5 p-5 md:grid-cols-[auto_1fr_auto] md:items-center md:p-7">
                <div className="relative h-24 w-full overflow-hidden rounded-2xl bg-ink md:h-24 md:w-32">
                  <Image
                    src={recommended.cover}
                    alt={recommended.title}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                </div>
                <div>
                  <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-brand">
                    {raw.recommender.recommended} · {pick(recommended.level)}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {recommended.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-xs leading-5 text-muted">{pick(recommended.tagline)}</p>
                  <p className="mt-2 text-sm font-extrabold">
                    {money(recommended.price)}{" "}
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-muted">
                      {t("common.mxn")} {t("common.iva")}
                    </span>
                  </p>
                </div>
                <Link href={`/product/${recommended.slug}`} className="btn-outline whitespace-nowrap">
                  {raw.recommender.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <p className="mt-3 text-center text-[0.68rem] text-muted">{raw.recommender.hint}</p>
          </Reveal>
        </div>
      </section>

      {/* Catalog */}
      <section id="servicios" className="section-y scroll-mt-28">
        <div className="container-x">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{raw.catalog.kicker}</p>
              <h2 className="display mt-4 max-w-2xl text-4xl sm:text-5xl">{raw.catalog.title}</h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm leading-7 text-muted">{raw.catalog.lead}</p>
              <Link href="/shop" className="link-underline mt-4 text-sm text-brand">
                {raw.catalog.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) as 0 | 1 | 2}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="confianza" className="dark-section relative scroll-mt-28 overflow-hidden">
        <div className="absolute inset-0 grid-lines-dark opacity-30" aria-hidden="true" />
        <div className="container-x relative py-20 md:py-28">
          <Reveal className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="eyebrow !text-paper/45">{raw.trust.kicker}</p>
              <h2 className="display mt-4 max-w-xl text-4xl text-paper sm:text-5xl">{raw.trust.title}</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-paper/55 md:justify-self-end">{raw.trust.lead}</p>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/10 sm:grid-cols-3">
            {raw.trust.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index as 0 | 1 | 2} className="bg-ink">
                <div className="p-6 md:p-8">
                  <p className="font-display text-5xl font-semibold tracking-tighter text-ember sm:text-6xl">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-paper/55">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {raw.trust.cards.map((card, index) => {
              const Icon = trustIcons[index] ?? ShieldCheck;
              return (
                <Reveal key={card.title} delay={index as 0 | 1 | 2}>
                  <article className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 transition hover:border-ember/30 hover:bg-white/[0.06]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember/10 text-ember">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-paper">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-paper/55">{card.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-y">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.4rem] bg-ink px-6 py-12 text-paper md:px-12 md:py-16 lg:px-16">
              <div className="absolute inset-0 grid-lines-dark opacity-40" aria-hidden="true" />
              <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/30 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-ember/10 blur-3xl" aria-hidden="true" />
              <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                <div>
                  <p className="eyebrow !text-paper/45">{raw.catalog.kicker}</p>
                  <h2 className="display mt-4 max-w-2xl text-4xl text-balance text-paper sm:text-5xl lg:text-6xl">
                    {raw.finalCta.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-paper/60 sm:text-base">{raw.finalCta.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/shop" className="btn-light">
                      {raw.finalCta.primary}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="#contacto" className="btn border border-white/20 text-paper hover:bg-white/10">
                      {raw.finalCta.secondary}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.17em] text-ember">
                    <Lock className="h-3.5 w-3.5" />
                    {raw.finalCta.quoteTitle}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-paper/60">{raw.finalCta.quoteText}</p>
                  <Link href="/personalizado" className="link-underline mt-5 text-sm text-paper">
                    {raw.finalCta.quoteCta}
                    <ArrowRight className="h-4 w-4 text-ember" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="scroll-mt-28 pb-20 md:pb-28">
        <div className="container-x">
          <Reveal className="grid gap-10 rounded-[2.2rem] border border-ink/10 bg-white/35 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
            <div className="flex flex-col">
              <p className="eyebrow">{contact.kicker}</p>
              <h2 className="display mt-4 max-w-lg text-4xl sm:text-5xl">{contact.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base">{contact.lead}</p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${raw.announcement.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper/70 p-4 transition hover:border-brand/30 hover:bg-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">
                      {contact.emailLabel}
                    </span>
                    <span className="text-sm font-bold">{raw.announcement.email}</span>
                  </span>
                </a>
                <a
                  href={`tel:${raw.announcement.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper/70 p-4 transition hover:border-brand/30 hover:bg-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">
                      {contact.phoneLabel}
                    </span>
                    <span className="text-sm font-bold">{raw.announcement.phone}</span>
                  </span>
                </a>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper/70 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ember/15 text-ink">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted">
                        {contact.hoursLabel}
                      </p>
                      <p className="text-xs font-semibold">{raw.announcement.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper/70 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink/5 text-ink">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted">
                        {lang === "es" ? "Oficina" : "Office"}
                      </p>
                      <p className="text-xs font-semibold">Ciudad de México</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 hidden items-center gap-3 text-xs text-muted md:flex">
                <ShieldCheck className="h-4 w-4 text-teal" />
                {t("common.taxNote")}
              </div>
            </div>

            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
