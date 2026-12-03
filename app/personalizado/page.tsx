import type { Metadata } from "next";
import QuoteView from "@/components/QuoteView";

export const metadata: Metadata = {
  title: "Pagar cotización",
  description: "Liquida tu cotización de forma segura con Etomin.",
};

export default function QuotePage() {
  return <QuoteView />;
}
