"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import PaymentLogos from "./PaymentLogos";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t, raw } = useLanguage();

  return (
    <footer className="dark-section relative overflow-hidden">
      <div className="absolute inset-0 grid-lines-dark opacity-30" aria-hidden="true" />
      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-sm text-sm leading-6 text-paper/60">{t("footer.description")}</p>
            <div className="mt-7">
              <PaymentLogos variant="dark" withLabel showSecure />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-paper/45">
              {t("footer.servicesTitle")}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-paper/75">
              <li>
                <Link href="/shop" className="transition hover:text-ember">
                  {t("footer.catalog")}
                </Link>
              </li>
              <li>
                <Link href="/#proceso" className="transition hover:text-ember">
                  {t("footer.process")}
                </Link>
              </li>
              <li>
                <Link href="/#confianza" className="transition hover:text-ember">
                  {t("footer.trust")}
                </Link>
              </li>
              <li>
                <Link href="/#contacto" className="transition hover:text-ember">
                  {t("footer.contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-paper/45">
              {t("footer.legalTitle")}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-paper/75">
              <li>
                <Link href="/aviso-de-privacidad" className="transition hover:text-ember">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones" className="transition hover:text-ember">
                  {t("footer.terms")}
                </Link>
              </li>
              <li>
                <Link href="/politica-de-reembolsos" className="transition hover:text-ember">
                  {t("footer.refunds")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-paper/45">
              {t("footer.contactTitle")}
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-paper/75">
              <li>
                <a href={`mailto:${raw.announcement.email}`} className="flex items-start gap-3 transition hover:text-ember">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  {raw.announcement.email}
                </a>
              </li>
              <li>
                <a href={`tel:${raw.announcement.phone.replace(/\s/g, "")}`} className="flex items-start gap-3 transition hover:text-ember">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  {raw.announcement.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                <span>Av. Insurgentes Sur 1602, Piso 9, Benito Juárez, CDMX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-paper/45 md:flex-row md:items-center md:justify-between">
          <p>{t("footer.copyright")}</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>{t("footer.payments")}</span>
            <span>{t("footer.made")}</span>
            <Link href="/personalizado" className="inline-flex items-center gap-1 text-paper/70 transition hover:text-ember">
              {t("finalCta.quoteCta")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
