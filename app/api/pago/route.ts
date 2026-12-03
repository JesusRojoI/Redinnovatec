import { NextResponse } from "next/server";
import { processEtominPayment } from "@/lib/etomin";
import { sendPurchaseEmails } from "@/lib/emails";
import { products } from "@/lib/products";
import { IVA_RATE, roundMoney } from "@/lib/format";
import es from "@/lib/dictionaries/es.json";
import en from "@/lib/dictionaries/en.json";
import type { Lang } from "@/lib/types";

const dictionaries = { es, en } as const;

type IncomingItem = { slug?: string; qty?: number };

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lang: Lang = body.lang === "en" ? "en" : "es";
    const kind: "cart" | "quote" = body.kind === "quote" ? "quote" : "cart";
    const customer = body.customer || {};
    const card = body.cardData || {};

    if (!card.number || !card.name || !card.cvv) {
      return NextResponse.json(
        { success: false, message: "Faltan datos de la tarjeta." },
        { status: 400 },
      );
    }

    const requiredCustomer = ["nombre", "apellido", "email", "telefono", "direccion", "ciudad", "estado", "cp"];
    const missingCustomer = requiredCustomer.filter((field) => !String(customer[field] || "").trim());
    if (missingCustomer.length > 0) {
      return NextResponse.json(
        { success: false, message: "Faltan datos de facturación." },
        { status: 400 },
      );
    }

    let subtotal = 0;
    let tax = 0;
    let total = 0;
    let reference = "";
    let emailItems: { name: string; qty: number; price: number }[] = [];

    if (kind === "quote") {
      const quoteAmount = roundMoney(Number(body.quoteAmount));
      const quoteId = String(body.quoteId || "").trim();
      if (!quoteId || !Number.isFinite(quoteAmount) || quoteAmount <= 0) {
        return NextResponse.json(
          { success: false, message: "La cotización no es válida." },
          { status: 400 },
        );
      }
      subtotal = quoteAmount;
      tax = roundMoney(subtotal * IVA_RATE);
      total = roundMoney(subtotal + tax);
      reference = quoteId;
      emailItems = [
        {
          name: `${dictionaries[lang].emails.quote} ${quoteId}`,
          qty: 1,
          price: subtotal,
        },
      ];
    } else {
      const incoming: IncomingItem[] = Array.isArray(body.items) ? body.items : [];
      const validated = incoming
        .map((item) => {
          const product = products.find((entry) => entry.slug === item.slug);
          const qty = Math.max(1, Math.min(20, Number(item.qty) || 1));
          return product ? { product, qty } : null;
        })
        .filter((item): item is { product: (typeof products)[number]; qty: number } => Boolean(item));

      if (validated.length === 0) {
        return NextResponse.json(
          { success: false, message: "El carrito está vacío." },
          { status: 400 },
        );
      }

      subtotal = roundMoney(validated.reduce((sum, item) => sum + item.product.price * item.qty, 0));
      tax = roundMoney(subtotal * IVA_RATE);
      total = roundMoney(subtotal + tax);
      reference = `RI-${Date.now().toString(36).toUpperCase()}`;
      emailItems = validated.map((item) => ({
        name: item.product.title,
        qty: item.qty,
        price: roundMoney(item.product.price * item.qty),
      }));
    }

    if (total <= 0) {
      return NextResponse.json(
        { success: false, message: "El total debe ser mayor a cero." },
        { status: 400 },
      );
    }

    const expiry = String(card.expiry || "").replace(/\s/g, "");
    const expiryMatch = expiry.match(/^(\d{1,2})\/?(\d{2})$/);
    const month = card.month ? String(card.month) : expiryMatch?.[1];
    const year = card.year ? String(card.year) : expiryMatch?.[2];

    if (!month || !year) {
      return NextResponse.json(
        { success: false, message: "La fecha de vencimiento no es válida." },
        { status: 400 },
      );
    }

    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "127.0.0.1";

    const payment = await processEtominPayment({
      amount: total,
      reference,
      cardData: {
        number: String(card.number),
        name: String(card.name),
        month,
        year,
        cvv: String(card.cvv),
      },
      customer: {
        nombre: String(customer.nombre || ""),
        apellido: String(customer.apellido || ""),
        email: String(customer.email || ""),
        telefono: String(customer.telefono || ""),
        direccion: String(customer.direccion || ""),
        direccion2: String(customer.direccion2 || ""),
        ciudad: String(customer.ciudad || ""),
        estado: String(customer.estado || ""),
        pais: String(customer.pais || "MX"),
        cp: String(customer.cp || ""),
        empresa: String(customer.empresa || ""),
      },
      ip,
    });

    if (!payment.success) {
      const status =
        payment.code === "CONFIG" ? 503 : payment.code === "DECLINED" ? 402 : 502;
      return NextResponse.json(
        {
          success: false,
          code: payment.code,
          status: payment.status || "ERROR",
          message: payment.message,
        },
        { status },
      );
    }

    const emails = await sendPurchaseEmails({
      customerName: `${customer.nombre} ${customer.apellido}`.trim(),
      email: String(customer.email),
      reference: payment.reference,
      items: emailItems,
      subtotal,
      tax,
      total,
      lang,
      kind,
    });

    return NextResponse.json({
      success: true,
      transactionId: payment.transactionId,
      reference: payment.reference,
      total,
      emailDelivered: emails.client || emails.admin,
    });
  } catch (error) {
    console.error("[pago] error", error);
    return NextResponse.json(
      { success: false, message: "Error procesando el pago." },
      { status: 500 },
    );
  }
}
