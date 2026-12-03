import type { Metadata } from "next";
import LegalView from "@/components/LegalView";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description: "Aviso de Privacidad de Red Innovatec — Automatización Empresarial con IA.",
};

export default function PrivacyPage() {
  return <LegalView page="privacy" />;
}
