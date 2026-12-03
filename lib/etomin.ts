type EtominCustomer = {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion: string;
  direccion2?: string;
  ciudad: string;
  estado: string;
  pais?: string;
  cp: string;
  empresa?: string;
};

export type EtominPaymentInput = {
  amount: number;
  reference: string;
  cardData: {
    number: string;
    name: string;
    month: string;
    year: string;
    cvv: string;
  };
  customer: EtominCustomer;
  ip?: string;
};

export type EtominResult =
  | {
      success: true;
      transactionId: string;
      reference: string;
      status: string;
      raw: unknown;
    }
  | {
      success: false;
      code: "CONFIG" | "AUTH" | "TOKENIZE" | "DECLINED" | "ERROR";
      message: string;
      status?: string;
    };

async function readJson(response: Response): Promise<Record<string, unknown>> {
  try {
    return (await response.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function pickString(
  source: Record<string, unknown>,
  ...keys: string[]
): string | undefined {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.length > 0) return value;
  }
  return undefined;
}

export async function processEtominPayment(input: EtominPaymentInput): Promise<EtominResult> {
  const user = process.env.ETOMIN_USER;
  const password = process.env.ETOMIN_PASSWORD;
  const baseUrl = (process.env.ETOMIN_BASE_URL || "https://pagos.etomin.com/api/v1").replace(/\/+$/, "");

  if (!user || !password) {
    return {
      success: false,
      code: "CONFIG",
      message: "La pasarela de pago no está configurada.",
    };
  }

  const signal = AbortSignal.timeout(25000);

  try {
    const authResponse = await fetch(`${baseUrl}/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user, password }),
      signal,
      cache: "no-store",
    });
    const authData = await readJson(authResponse);
    if (!authResponse.ok) {
      return {
        success: false,
        code: "AUTH",
        message: pickString(authData, "message", "error") || "No se pudo autenticar con la pasarela.",
      };
    }
    const authToken = pickString(authData, "authToken", "token");
    if (!authToken) {
      return { success: false, code: "AUTH", message: "La pasarela no devolvió un token de acceso." };
    }

    const tokenResponse = await fetch(`${baseUrl}/card/tokenizer`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        cardData: {
          cardNumber: input.cardData.number.replace(/\s/g, ""),
          cardholderName: input.cardData.name,
          expirationYear: input.cardData.year.startsWith("20")
            ? input.cardData.year
            : `20${input.cardData.year}`,
          expirationMonth: input.cardData.month.padStart(2, "0"),
        },
      }),
      signal,
      cache: "no-store",
    });
    const tokenData = await readJson(tokenResponse);
    if (!tokenResponse.ok) {
      return {
        success: false,
        code: "TOKENIZE",
        message: pickString(tokenData, "message", "error") || "No se pudo validar la tarjeta.",
      };
    }
    const cardToken = pickString(tokenData, "cardNumberToken", "token");
    if (!cardToken) {
      return { success: false, code: "TOKENIZE", message: "La pasarela no devolvió el token de la tarjeta." };
    }

    const saleResponse = await fetch(`${baseUrl}/sale`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        amount: Number(input.amount.toFixed(2)),
        currency: "484",
        reference: input.reference,
        customerInformation: {
          firstName: input.customer.nombre.trim() || "Cliente",
          lastName: input.customer.apellido.trim() || "Red Innovatec",
          middleName: "",
          email: input.customer.email.trim(),
          phone1: input.customer.telefono.trim(),
          address1: input.customer.direccion.trim(),
          address2: input.customer.direccion2?.trim() || "",
          city: input.customer.ciudad.trim(),
          state: input.customer.estado.trim(),
          postalCode: input.customer.cp.trim(),
          country: input.customer.pais || "MX",
          company: input.customer.empresa?.trim() || "",
          ip: input.ip || "127.0.0.1",
        },
        cardData: {
          cardNumberToken: cardToken,
          cvv: input.cardData.cvv,
        },
      }),
      signal,
      cache: "no-store",
    });

    const saleData = await readJson(saleResponse);
    const nested =
      saleData.data && typeof saleData.data === "object"
        ? (saleData.data as Record<string, unknown>)
        : {};
    const status = pickString(saleData, "status") || pickString(nested, "status") || "";
    const transactionId =
      pickString(saleData, "orderId", "transactionId") ||
      pickString(nested, "orderId", "transactionId") ||
      input.reference;
    const reference =
      pickString(saleData, "reference") || pickString(nested, "reference") || input.reference;

    if (status.toUpperCase() === "APPROVED") {
      return { success: true, transactionId, reference, status, raw: saleData };
    }

    return {
      success: false,
      code: "DECLINED",
      status: status || "DECLINED",
      message:
        pickString(saleData, "message", "error") ||
        pickString(nested, "message", "error") ||
        "La transacción fue rechazada.",
    };
  } catch (error) {
    console.error("[etomin] payment error", error);
    return {
      success: false,
      code: "ERROR",
      message: "No fue posible comunicarse con la pasarela de pago.",
    };
  }
}
