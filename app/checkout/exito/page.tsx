import type { Metadata } from "next";
import SuccessView from "@/components/SuccessView";

export const metadata: Metadata = {
  title: "Pago recibido",
  description: "Confirmación de pago de Red Innovatec.",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return <SuccessView />;
}
