import type { Metadata } from "next";
import LegalView from "@/components/LegalView";

export const metadata: Metadata = {
  title: "Política de Reembolsos",
  description: "Política de Reembolsos de Red Innovatec — Automatización Empresarial con IA.",
};

export default function RefundsPage() {
  return <LegalView page="refunds" />;
}
