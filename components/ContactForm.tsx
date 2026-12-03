"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const { t, raw, lang } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const copy = raw.contact;

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", phone: "", company: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[26rem] flex-col items-center justify-center rounded-[1.75rem] border border-teal/25 bg-teal/5 p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold">{copy.successTitle}.</h3>
        <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{copy.success}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">
          {t("contact.formTitle")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.75rem] border border-ink/10 bg-white/60 p-5 shadow-soft md:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            {t("common.name")}
          </label>
          <input
            id="contact-name"
            className="field"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder={copy.namePlaceholder}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="label">
            {t("common.email")}
          </label>
          <input
            id="contact-email"
            type="email"
            className="field"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder={copy.emailPlaceholder}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="label">
            {t("common.phone")}
          </label>
          <input
            id="contact-phone"
            className="field"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder={copy.phonePlaceholder}
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="label">
            {raw.checkout.company}
          </label>
          <input
            id="contact-company"
            className="field"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder={copy.companyPlaceholder}
            autoComplete="organization"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="label">
          {t("common.message")}
        </label>
        <textarea
          id="contact-message"
          className="field-area"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={copy.messagePlaceholder}
          required
        />
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-xl bg-brand/10 px-4 py-3 text-sm font-semibold text-brand-dark">{copy.error}</p>
      ) : null}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[15rem] text-[0.7rem] leading-5 text-muted">{copy.privacyNote}</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {copy.sending}
            </>
          ) : (
            <>
              {copy.submit}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
