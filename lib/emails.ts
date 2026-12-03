import { Resend } from "resend";
import es from "@/lib/dictionaries/es.json";
import en from "@/lib/dictionaries/en.json";
import type { Lang } from "./types";

const dictionaries = { es, en } as const;

const brand = {
  ink: "#0E1727",
  paper: "#F7F3EA",
  brand: "#E23A2E",
  ember: "#F4A259",
  muted: "#6D6A63",
  line: "#E5DED1",
};

export type ContactEmailPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  lang: Lang;
};

export type PurchaseEmailItem = {
  name: string;
  qty: number;
  price: number;
};

export type PurchaseEmailPayload = {
  customerName: string;
  email: string;
  reference: string;
  items: PurchaseEmailItem[];
  subtotal: number;
  tax: number;
  total: number;
  lang: Lang;
  kind: "cart" | "quote";
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function money(value: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function shell(title: string, body: string, footer: string): string {
  return `<!doctype html>
<html lang="es">
  <head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${escapeHtml(title)}</title></head>
  <body style="margin:0;padding:0;background:${brand.paper};font-family:Arial,Helvetica,sans-serif;color:${brand.ink};">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:${brand.paper};padding:28px 12px;">
      <tr><td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${brand.line};border-radius:18px;overflow:hidden;">
          <tr>
            <td style="background:${brand.ink};padding:24px 28px;">
              <div style="font-size:20px;font-weight:700;letter-spacing:-0.5px;color:#FFFFFF;">
                <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${brand.brand};margin-right:9px;vertical-align:middle;"></span>red innovatec
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:30px 28px;">
              <div style="width:38px;height:4px;border-radius:4px;background:${brand.brand};margin-bottom:18px;"></div>
              <h1 style="margin:0 0 14px;font-size:24px;line-height:1.15;letter-spacing:-0.6px;color:${brand.ink};">${escapeHtml(title)}</h1>
              ${body}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 28px;background:${brand.paper};border-top:1px solid ${brand.line};font-size:11px;line-height:1.6;color:${brand.muted};">
              ${escapeHtml(footer)}
            </td>
          </tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

function fieldRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:7px 0;font-size:12px;color:${brand.muted};width:120px;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:7px 0;font-size:14px;color:${brand.ink};font-weight:600;">${escapeHtml(value)}</td>
  </tr>`;
}

export function buildContactEmail(payload: ContactEmailPayload, forAdmin: boolean): string {
  const dict = dictionaries[payload.lang].emails;
  const title = forAdmin ? dict.contactAdminTitle : dict.contactClientTitle;
  const intro = forAdmin
    ? `<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:${brand.muted};">${escapeHtml(dict.contactAdminSubject)}</p>`
    : `<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:${brand.muted};">${escapeHtml(
        `${dict.greeting} ${payload.name}, ${dict.contactClientText}`,
      )}</p>`;

  const rows = [
    fieldRow(dict.fields.name, payload.name),
    fieldRow(dict.fields.email, payload.email),
    payload.phone ? fieldRow(dict.fields.phone, payload.phone) : "",
    payload.company ? fieldRow(dict.fields.company, payload.company) : "",
  ].join("");

  const message = `<div style="margin-top:18px;padding:16px;border-radius:12px;background:${brand.paper};border:1px solid ${brand.line};">
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.4px;color:${brand.muted};margin-bottom:8px;">${escapeHtml(dict.fields.message)}</div>
    <div style="font-size:14px;line-height:1.7;color:${brand.ink};white-space:pre-wrap;">${escapeHtml(payload.message)}</div>
  </div>`;

  const body = `${intro}
    <table width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    ${message}`;

  return shell(title, body, dict.footer);
}

export function buildPurchaseEmail(payload: PurchaseEmailPayload, forAdmin: boolean): string {
  const dict = dictionaries[payload.lang].emails;
  const title = forAdmin ? dict.purchaseAdminTitle : dict.purchaseClientTitle;
  const intro = forAdmin
    ? `<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:${brand.muted};">${escapeHtml(dict.customer)}: <strong>${escapeHtml(payload.customerName)}</strong> · ${escapeHtml(payload.email)}</p>`
    : `<p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:${brand.muted};">${escapeHtml(
        `${dict.greeting} ${payload.customerName}, ${dict.purchaseText}`,
      )}</p>`;

  const itemRows = payload.items
    .map(
      (item) => `<tr>
        <td style="padding:10px 0;border-bottom:1px solid ${brand.line};font-size:13px;color:${brand.ink};">${escapeHtml(item.name)} <span style="color:${brand.muted};">× ${item.qty}</span></td>
        <td style="padding:10px 0;border-bottom:1px solid ${brand.line};text-align:right;font-size:13px;font-weight:700;color:${brand.ink};">${money(item.price)}</td>
      </tr>`,
    )
    .join("");

  const body = `${intro}
    <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:${brand.muted};margin-bottom:8px;">${escapeHtml(dict.orderSummary)}</div>
    <table width="100%" cellpadding="0" cellspacing="0">${itemRows}</table>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;">
      <tr><td style="padding:4px 0;font-size:13px;color:${brand.muted};">${escapeHtml(dict.subtotal)}</td><td style="padding:4px 0;text-align:right;font-size:13px;color:${brand.ink};">${money(payload.subtotal)}</td></tr>
      <tr><td style="padding:4px 0;font-size:13px;color:${brand.muted};">${escapeHtml(dict.tax)}</td><td style="padding:4px 0;text-align:right;font-size:13px;color:${brand.ink};">${money(payload.tax)}</td></tr>
      <tr><td style="padding:10px 0 0;font-size:15px;font-weight:800;color:${brand.ink};">${escapeHtml(dict.total)}</td><td style="padding:10px 0 0;text-align:right;font-size:18px;font-weight:800;color:${brand.brand};">${money(payload.total)} MXN</td></tr>
    </table>
    <div style="margin-top:18px;padding:14px 16px;border-radius:12px;background:${brand.paper};border:1px solid ${brand.line};font-size:12px;line-height:1.7;color:${brand.muted};">
      <strong style="color:${brand.ink};">${escapeHtml(dict.transaction)}:</strong> ${escapeHtml(payload.reference)}<br />
      <strong style="color:${brand.ink};">${escapeHtml(dict.date)}:</strong> ${new Intl.DateTimeFormat("es-MX", {
        dateStyle: "long",
        timeStyle: "short",
      }).format(new Date())}<br />
      ${payload.kind === "quote" ? `${escapeHtml(dict.quote)}: ${escapeHtml(payload.reference)}` : ""}
    </div>
    <p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:${brand.muted};">${escapeHtml(dict.thanks)}</p>`;

  return shell(title, body, dict.footer);
}

async function sendOne(options: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[email] RESEND_API_KEY is not configured; message skipped.");
    return false;
  }
  try {
    const resend = new Resend(apiKey);
    const from = process.env.EMAIL_FROM || "Red Innovatec <no-reply@redinnovatec.com.mx>";
    const result = await resend.emails.send({
      from,
      to: options.to,
      subject: options.subject,
      html: options.html,
    });
    return !result.error;
  } catch (error) {
    console.error("[email] send failed", error);
    return false;
  }
}

export async function sendContactEmails(payload: ContactEmailPayload): Promise<{ client: boolean; admin: boolean }> {
  const dict = dictionaries[payload.lang].emails;
  const adminEmail = process.env.ADMIN_EMAIL;
  const client = await sendOne({
    to: payload.email,
    subject: dict.contactClientSubject,
    html: buildContactEmail(payload, false),
  });
  const admin = adminEmail
    ? await sendOne({
        to: adminEmail,
        subject: dict.contactAdminSubject,
        html: buildContactEmail(payload, true),
      })
    : false;
  return { client, admin };
}

export async function sendPurchaseEmails(payload: PurchaseEmailPayload): Promise<{ client: boolean; admin: boolean }> {
  const dict = dictionaries[payload.lang].emails;
  const adminEmail = process.env.ADMIN_EMAIL;
  const client = await sendOne({
    to: payload.email,
    subject: dict.purchaseClientSubject,
    html: buildPurchaseEmail(payload, false),
  });
  const admin = adminEmail
    ? await sendOne({
        to: adminEmail,
        subject: dict.purchaseAdminSubject,
        html: buildPurchaseEmail(payload, true),
      })
    : false;
  return { client, admin };
}
