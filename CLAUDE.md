# CLAUDE.md — Noemi Legales

Contexto para Claude Code al trabajar en este proyecto. Mantener **conciso**;
el detalle e historial va en `docs/progreso.md`.

## Qué es

Landing page one-page para el estudio jurídico **Noemi Legales** (especializado en derecho de familia).
Lista para deploy en Vercel. Nació como rebrand del proyecto `boco-legales`.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS **v3** (`tailwind.config.ts` + `postcss.config.mjs` clásico — NO migrar a v4 sin avisar)
- Framer Motion (animaciones al scroll)
- Nodemailer (envío de mails en `app/api/contact/route.ts`, runtime `nodejs`)
- Fuentes: Cormorant Garamond (títulos, serif) + Manrope (cuerpo) vía `next/font`

## Comandos

```bash
npm run dev      # dev server (usa 3002+ si el 3000 está ocupado por otro proyecto del portafolio)
npm run build    # build de producción (debe pasar sin errores ni warnings)
npm run lint     # ESLint
```

## Arquitectura

- `app/layout.tsx` — fuentes + metadata SEO.
- `app/page.tsx` — ensambla las secciones en orden.
- `app/globals.css` — Tailwind + utilidades (`gold-underline`, `eyebrow`, scroll suave).
- `app/api/contact/route.ts` — endpoint del formulario (Nodemailer/Gmail).
- `components/` — un archivo por sección (Navbar, Hero, Services, About, Contact, Footer).
  - `components/AnimatedSection.tsx` — wrapper de animación reutilizable (useInView, once, 0.15).
  - `components/ui/WhatsAppButton.tsx` — botón flotante.

## Paleta de marca (en `tailwind.config.ts`)

`carbon #1A1A1A` · `gold #C9A84C` · `cream #F7F5F0`
Usar las clases semánticas (`bg-carbon`, `text-gold`, `bg-cream`), no hardcodear hex en componentes nuevos.

## Áreas de práctica (en `components/Services.tsx`)

Derecho de Familia · Niñez y Adolescencia · Sucesiones y Herencias.

## Variables de entorno

`.env.local` (ver `.env.local.example`):
- `GMAIL_USER` — correo que envía/recibe consultas.
- `GMAIL_APP_PASSWORD` — contraseña de aplicación de Gmail (no la normal).

## Convenciones del proyecto

- Todo contenido provisorio lleva comentario `// TODO:` (logo, imágenes, áreas, mapa, datos de contacto, WhatsApp).
- Español rioplatense en los textos de UI.
- **Al cerrar una feature o hacer un cambio relevante, registrar la entrada en `docs/progreso.md`** (lo más reciente arriba).

## Estado actual

✅ Scaffold completo y funcionando. Pendiente lado cliente: credenciales Gmail, reemplazo de placeholders, deploy.
Ver detalle en `docs/progreso.md`.
