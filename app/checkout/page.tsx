import type { Metadata } from "next";
import CheckoutView from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: "Finalizar compra",
  description: "Completa tus datos y paga de forma segura con Etomin.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
