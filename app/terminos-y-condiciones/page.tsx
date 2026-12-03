import type { Metadata } from "next";
import LegalView from "@/components/LegalView";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: "Términos y Condiciones de Red Innovatec — Automatización Empresarial con IA.",
};

export default function TermsPage() {
  return <LegalView page="terms" />;
}
