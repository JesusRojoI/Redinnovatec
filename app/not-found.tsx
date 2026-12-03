import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="mx-auto flex max-w-2xl flex-col items-center rounded-[2.4rem] border border-ink/10 bg-white/50 px-6 py-16 text-center">
        <p className="font-display text-7xl font-semibold tracking-tighter text-brand/25 sm:text-8xl">404</p>
        <h1 className="display mt-4 text-3xl sm:text-4xl">Esta página no está en el flujo</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          El enlace que buscas no existe o cambió de lugar. Vuelve al catálogo para encontrar el servicio que necesitas.
        </p>
        <Link href="/shop" className="btn-primary mt-7">
          Ver catálogo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
