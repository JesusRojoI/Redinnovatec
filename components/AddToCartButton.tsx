"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";

export default function AddToCartButton({
  slug,
  qty = 1,
  compact = false,
  className = "",
}: {
  slug: string;
  qty?: number;
  compact?: boolean;
  className?: string;
}) {
  const { addItem } = useCart();
  const { t } = useLanguage();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleClick() {
    addItem(slug, qty);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2200);
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={t("common.addToCart")}
        className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-bold transition ${
          added
            ? "border-teal bg-teal text-white"
            : "border-ink/15 bg-white/70 text-ink hover:border-brand hover:bg-brand hover:text-white"
        } ${className}`}
      >
        {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        <span>{added ? t("common.addedToCart") : t("common.addToCart")}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn-primary w-full ${className}`}
    >
      {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      {added ? t("product.added") : t("product.add")}
    </button>
  );
}
