"use client";

import Link from "next/link";
import { ChevronRight, Mail, ShieldCheck } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import Reveal from "./Reveal";

type LegalSlug = "privacy" | "terms" | "refunds";

const links: { slug: LegalSlug; href: string; key: string }[] = [
  { slug: "privacy", href: "/aviso-de-privacidad", key: "footer.privacy" },
  { slug: "terms", href: "/terminos-y-condiciones", key: "footer.terms" },
  { slug: "refunds", href: "/politica-de-reembolsos", key: "footer.refunds" },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function LegalView({ page }: { page: LegalSlug }) {
  const { t, raw } = useLanguage();
  const content = raw.legal[page];

  return (
    <section className="py-10 md:py-16">
      <div className="container-x">
        <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-brand">
            {t("nav.home")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-ink">{content.title}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.65fr_0.65fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">{t("footer.legalTitle")}</p>
              <h1 className="display mt-4 max-w-3xl text-4xl text-balance sm:text-5xl">{content.title}</h1>
              <p className="mt-3 text-xs font-semibold text-muted">{raw.legal.updated}</p>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-ink/70 sm:text-base">{content.intro}</p>
            </Reveal>

            <div className="mt-10 space-y-2">
              {content.sections.map((section, index) => (
                <Reveal key={section.heading} delay={(index % 3) as 0 | 1 | 2}>
                  <article
                    id={slugify(section.heading)}
                    className="scroll-mt-28 rounded-2xl border border-ink/10 bg-white/45 p-5 transition hover:bg-white/70 sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink text-[0.62rem] font-extrabold text-paper">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                          {section.heading}
                        </h2>
                        <div className="mt-3 space-y-3">
                          {section.body.map((paragraph) => (
                            <p key={paragraph} className="text-sm leading-7 text-muted">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-[1.6rem] border border-ink/10 bg-white/55 p-5">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-muted">
                {t("footer.legalTitle")}
              </p>
              <nav className="mt-4 space-y-1">
                {links.map((link) => (
                  <Link
                    key={link.slug}
                    href={link.href}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      link.slug === page ? "bg-ink text-paper" : "text-ink/65 hover:bg-ink/5 hover:text-ink"
                    }`}
                  >
                    {t(link.key)}
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="rounded-[1.6rem] border border-ink/10 bg-paper-2/70 p-5">
              <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-muted">
                {t("footer.contactTitle")}
              </p>
              <a
                href={`mailto:${raw.announcement.email}`}
                className="mt-3 flex items-center gap-2.5 text-sm font-bold text-ink transition hover:text-brand"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Mail className="h-4 w-4" />
                </span>
                {raw.announcement.email}
              </a>
              <p className="mt-3 flex items-center gap-2 text-[0.68rem] leading-5 text-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-teal" />
                Red Innovatec
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
