"use client";

import { Minus, Plus } from "lucide-react";

export default function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  max = 20,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex h-12 items-center rounded-xl border border-ink/15 bg-white/70">
      <button
        type="button"
        aria-label="-"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="flex h-full w-11 items-center justify-center rounded-l-xl text-ink transition hover:bg-ink/5 disabled:opacity-30"
      >
        <Minus className="h-4 w-4" />
      </button>
      <input
        aria-label={label}
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value.replace(/\D/g, ""));
          onChange(Math.max(min, Math.min(max, next || min)));
        }}
        inputMode="numeric"
        className="h-full w-10 border-x border-ink/10 bg-transparent text-center text-sm font-bold outline-none"
      />
      <button
        type="button"
        aria-label="+"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex h-full w-11 items-center justify-center rounded-r-xl text-ink transition hover:bg-ink/5 disabled:opacity-30"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
