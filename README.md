# Noemi Legales — Landing Page

Landing page one-page para el estudio jurídico **Noemi Legales** (especializado en derecho de familia), construida con **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** y **Nodemailer**.

## Requisitos

- Node.js 18.18+ (recomendado 20+)
- npm

## Puesta en marcha

```bash
npm install
cp .env.local.example .env.local   # completá tus credenciales de Gmail
npm run dev                        # http://localhost:3000
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build de producción |
| `npm run lint` | ESLint |

## Variables de entorno

Definidas en `.env.local` (ver `.env.local.example`):

- `GMAIL_USER` — correo del estudio que envía y recibe las consultas.
- `GMAIL_APP_PASSWORD` — **contraseña de aplicación** de Gmail (no la contraseña normal). Se genera en: Cuenta de Google → Seguridad → Verificación en 2 pasos → Contraseñas de aplicación.

El formulario de contacto hace POST a `/api/contact`, que envía el mail vía Nodemailer.

## Deploy en Vercel

1. Subí el repositorio a GitHub.
2. Importalo en [Vercel](https://vercel.com) (detecta Next.js automáticamente).
3. Cargá `GMAIL_USER` y `GMAIL_APP_PASSWORD` en **Project Settings → Environment Variables**.
4. Deploy.

## Personalización (lo que reemplaza el cliente)

Buscá los comentarios `// TODO:` en el código. Los principales puntos a reemplazar:

- **Logo / imágenes**: `Hero.tsx` (fondo) y `About.tsx` (foto del estudio) usan placeholders.
- **Áreas de práctica**: textos en `components/Services.tsx`.
- **Texto institucional**: `components/About.tsx`.
- **Mapa**: en `components/Contact.tsx`, reemplazar el `src` del iframe por el embed real de la dirección.
- **Datos de contacto** (dirección, teléfono, email): `components/Contact.tsx`.
- **WhatsApp**: número en `components/ui/WhatsAppButton.tsx` y en `components/Contact.tsx` (placeholder `+54 9 11 0000 0000`).

## Paleta de marca

- Negro carbón `#1A1A1A` · Dorado `#C9A84C` · Crema cálida `#F7F5F0`
- Definida en `tailwind.config.ts` como `carbon`, `gold`, `cream`.

## Documentación

- **`CLAUDE.md`** — contexto resumido del proyecto para Claude Code (auto-cargado).
- **`docs/progreso.md`** — historial de features, cambios y decisiones.
- **`README.md`** (este archivo) — instalación, uso y deploy.
