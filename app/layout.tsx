import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CartProvider } from "@/components/CartProvider";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://redinnovatec.com.mx";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Red Innovatec — Automatización empresarial con IA",
    template: "%s — Red Innovatec",
  },
  description:
    "Infraestructura de automatización empresarial con IA: clasificación de solicitudes, integración de herramientas y orquestación de procesos internos.",
  keywords: [
    "automatización empresarial",
    "inteligencia artificial",
    "orquestación de procesos",
    "integración de herramientas",
    "Red Innovatec",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    alternateLocale: ["en_US"],
    siteName: "Red Innovatec",
    title: "Red Innovatec — Automatización empresarial con IA",
    description:
      "Clasificación de solicitudes, integración de herramientas y orquestación de procesos internos para una operación que avanza sola.",
    images: [{ url: "/images/hero.webp", width: 1200, height: 800, alt: "Red Innovatec" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Red Innovatec — Automatización empresarial con IA",
    description: "Infraestructura de automatización para operaciones que necesitan orden y velocidad.",
    images: ["/images/hero.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E1727",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${sora.variable} ${manrope.variable} font-body`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-paper"
        >
          Saltar al contenido
        </a>
        <LanguageProvider>
          <CartProvider>
            <Header />
            <main id="content">{children}</main>
            <Footer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
