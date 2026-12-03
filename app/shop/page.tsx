import type { Metadata } from "next";
import ShopView from "@/components/ShopView";

export const metadata: Metadata = {
  title: "Catálogo de servicios",
  description:
    "Once sistemas de automatización empresarial con IA. Precios netos en MXN; el IVA se agrega en el checkout.",
};

export default function ShopPage() {
  return <ShopView />;
}
