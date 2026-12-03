# Red Innovatec — Sitio web

Sitio de automatización empresarial con IA construido con Next.js 14 (App Router), Tailwind CSS y TypeScript. Incluye catálogo de servicios, carrito, pago con Etomin, correos transaccionales con Resend y contenido bilingüe español/inglés.

## Requisitos

- Node.js 20.9 o superior (requisito de Next.js 16)
- npm 10 o superior

## Instalación

```bash
npm install
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores:

```env
ETOMIN_USER=
ETOMIN_PASSWORD=
ETOMIN_BASE_URL=
RESEND_API_KEY=
EMAIL_FROM=
ADMIN_EMAIL=
NEXT_PUBLIC_SITE_URL=
```

- `ETOMIN_BASE_URL` usa `https://pagos.etomin.com/api/v1` si se deja vacío.
- `EMAIL_FROM` usa un remitente de respaldo si se deja vacío.
- `NEXT_PUBLIC_SITE_URL` usa `https://redinnovatec.com.mx` si se deja vacío.
- Sin credenciales de Etomin, el checkout responde con un aviso amable y no procesa cargos.
- Sin `RESEND_API_KEY`, los correos se omiten y el sitio sigue funcionando.

## Scripts

```bash
npm run dev    # desarrollo en http://localhost:4017
npm run build  # compilación de producción
npm run start  # producción en http://localhost:4017
npm run lint   # verificación de tipos
```

## Estructura

- `app/` — páginas, rutas API, metadatos, sitemap y robots.
- `components/` — interfaz, carrito, i18n, checkout y formularios.
- `lib/` — productos, diccionarios ES/EN, integración Etomin, correos y utilidades.
- `public/` — logo, imágenes locales y logotipos de pago (Visa, Mastercard, Etomin y pago seguro).

## Flujo de pago

1. El carrito guarda los servicios en `localStorage`.
2. `POST /api/pago` recalcula subtotal, IVA (16 %) y total en el servidor.
3. Se autentica con Etomin, se tokeniza la tarjeta y se ejecuta la venta.
4. Si el estado es `APPROVED`, se envían los correos y se muestra la confirmación.

Las cotizaciones se liquidan desde `/personalizado`: el cliente captura el ID y el monto neto acordado, y el sitio agrega el IVA correspondiente.

## Imágenes

Las fotografías locales de `public/images/` provienen de Unsplash y se usan bajo la licencia de Unsplash. Los logotipos de pago fueron proporcionados por el cliente.
