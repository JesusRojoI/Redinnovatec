import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisa los servicios seleccionados y continúa al pago seguro.",
};

export default function CartPage() {
  return <CartView />;
}
