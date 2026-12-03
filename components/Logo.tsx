import Image from "next/image";
import Link from "next/link";

export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link href="/" aria-label="Red Innovatec" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={variant === "light" ? "/logo-light.svg" : "/logo.svg"}
        alt="Red Innovatec"
        width={197}
        height={40}
        className="h-9 w-auto sm:h-10 md:h-11"
        preload
      />
    </Link>
  );
}
