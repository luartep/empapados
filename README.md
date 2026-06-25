# Empapados — Menú Digital

Menú digital mobile-first para Empapados, con carrito de compras y pedido directo por WhatsApp.

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- lucide-react (iconos)

## Cómo correrlo en local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Cómo subirlo a Vercel

**Opción A — desde GitHub (recomendada):**

1. Sube esta carpeta completa a un repo nuevo en GitHub.
2. Entra a [vercel.com](https://vercel.com), click en "Add New Project".
3. Conecta el repo. Vercel detecta Next.js automáticamente — no hay que tocar nada en la configuración de build.
4. Click en "Deploy".

**Opción B — desde la terminal con Vercel CLI:**

```bash
npm install -g vercel
vercel
```

Sigue las preguntas en pantalla (acepta los valores por defecto). Al final te entrega una URL pública.

## Dónde editar cosas

- **Productos, precios, categorías:** todo está en `app/page.tsx`, en el array `menuData` (y `categories` para las categorías). Es texto plano, no hace falta tocar nada más.
- **Número de WhatsApp:** constante `WHATSAPP_NUMBER` en `app/page.tsx`.
- **Imágenes de productos:** reemplaza `public/images/placeholder.svg` por fotos reales. Si quieres una imagen distinta por producto, sube los archivos a `public/images/` y cambia el `src` del `<img>` correspondiente en `app/page.tsx`.
- **Logo:** agrega tu logo en `public/logo.png` si quieres mostrarlo en el navbar en vez del texto.
- **Colores:** los valores hex (`#FF00C8`, `#FFEA00`, `#0A0A0A`) están directamente en las clases de Tailwind dentro de `app/page.tsx`.
