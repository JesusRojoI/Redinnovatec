import Image from "next/image";

const logos = [
  { src: "/visa.svg", alt: "Visa", width: 64, height: 24 },
  { src: "/mastercard.svg", alt: "Mastercard", width: 54, height: 34 },
  { src: "/secure.svg", alt: "Pago seguro", width: 34, height: 34 },
];

export default function PaymentLogos({
  variant = "light",
  withLabel = false,
  showSecure = false,
}: {
  variant?: "light" | "dark";
  withLabel?: boolean;
  showSecure?: boolean;
}) {
  const visibleLogos = showSecure ? logos : logos.filter((logo) => logo.alt !== "Pago seguro");

  return (
    <div className="flex flex-wrap items-center gap-2">
      {withLabel ? (
        <span
          className={`mr-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] ${
            variant === "dark" ? "text-paper/55" : "text-muted"
          }`}
        >
          Pagos protegidos
        </span>
      ) : null}
      {visibleLogos.map((logo) => (
        <span
          key={logo.src}
          className={`flex h-8 items-center justify-center rounded-lg border px-2 ${
            variant === "dark"
              ? "border-white/10 bg-white/95"
              : "border-ink/10 bg-white/80"
          }`}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="max-h-4 w-auto object-contain"
          />
        </span>
      ))}
    </div>
  );
}
