import { NextResponse } from "next/server";
import { sendContactEmails } from "@/lib/emails";
import type { Lang } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const message = String(body.message || "").trim();
    const lang: Lang = body.lang === "en" ? "en" : "es";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Nombre, correo y mensaje son obligatorios." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, message: "Correo inválido." }, { status: 400 });
    }

    if (name.length > 120 || email.length > 160 || message.length > 4000) {
      return NextResponse.json({ success: false, message: "El mensaje excede el tamaño permitido." }, { status: 400 });
    }

    const delivered = await sendContactEmails({ name, email, phone, company, message, lang });

    return NextResponse.json({
      success: true,
      delivered: delivered.client || delivered.admin,
    });
  } catch (error) {
    console.error("[contacto] error", error);
    return NextResponse.json({ success: false, message: "Error procesando la solicitud." }, { status: 500 });
  }
}
