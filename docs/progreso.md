# Progreso — Noemi Legales

> Historial de features, cambios y decisiones del proyecto.
> Formato: lo más reciente arriba. Cada entrada lleva fecha y tipo (`feat`, `fix`, `docs`, `chore`).

---

## 2026-06-11 — WhatsApp real + mensaje pre-cargado

**Tipo:** `feat`
**Estado:** ✅ Build limpio

### Resumen
Se cargó el número de WhatsApp real del estudio y un mensaje inicial pre-escrito en el chat.

### Cambios
- Número: `+54 9 11 4170 9024` → `wa.me/5491141709024`.
- Mensaje inicial vía `?text=Hola%2C%20quiero%20m%C3%A1s%20info` ("Hola, quiero más info").
- `components/ui/WhatsAppButton.tsx` y `components/Contact.tsx` actualizados (se quitaron los `// TODO`
  y el placeholder `5491100000000` / `+54 9 11 0000 0000`).

### Verificación
- `npm run build` → compila sin errores.
- Sin referencias al placeholder viejo; ambos links con número + mensaje.

---

## 2026-06-11 — Redes sociales en el footer

**Tipo:** `feat`
**Estado:** ✅ Build limpio

### Resumen
Se agregaron íconos de redes sociales (Instagram, Facebook, TikTok) al footer.

### Cambios
- `components/Footer.tsx` → nueva fila de íconos circulares con hover dorado.
  - Instagram → URL real (`instagram.com/noerodriguez.abogada`).
  - Facebook y TikTok → `href="#"` con `// TODO` (pendiente la URL real del cliente).
  - Todos con `target="_blank"`, `rel="noopener noreferrer"` y `aria-label`.

### Verificación
- `npm run build` → compila sin errores.
- HTML renderizado: aparecen los `aria-label` de Instagram, Facebook y TikTok; link de IG correcto.

---

## 2026-06-11 — Foto real en Nosotros + logo más grueso

**Tipo:** `feat`
**Estado:** ✅ Build limpio

### Resumen
Se reemplazó el placeholder de imagen de la sección Nosotros por una foto real
de la titular, y se aumentó el grosor del wordmark "Noemi Legales".

### Cambios
- `public/noemi.jpg` → foto agregada (1068×972).
- `components/About.tsx` → placeholder reemplazado por `next/image` (`/noemi.jpg`,
  marco con borde dorado, `priority`, optimización automática de Next). Se quitó el `// TODO` de imagen.
- `components/Navbar.tsx` y `components/Footer.tsx` → logo de `font-semibold` (600) a `font-bold` (700).
  (Cormorant Garamond ya carga el peso 700 en `app/layout.tsx`.)

### Verificación
- `npm run build` → compila sin errores.
- `/noemi.jpg` responde HTTP 200 y se sirve vía `/_next/image` (optimizada).

---

## 2026-06-09 — Secciones a pantalla completa

**Tipo:** `feat`
**Estado:** ✅ Build limpio

### Resumen
Se igualaron las secciones Servicios, Nosotros y Contacto al Hero: ahora cada una
ocupa el 100% del alto del viewport, con el contenido centrado verticalmente.

### Cambios
- `components/Services.tsx` → `<section>` con `flex min-h-screen items-center`; contenedor interno `w-full`.
- `components/About.tsx` → `AnimatedSection` con `flex min-h-screen items-center`; contenedor interno `w-full`.
- `components/Contact.tsx` → `AnimatedSection` con `flex min-h-screen items-center`; contenedor interno `w-full`.
- Se reemplazó el `py-28` por `py-24` para dar aire al centrado vertical.

### Verificación
- `npm run build` → compila sin errores.
- HTML renderizado: las 4 secciones (`inicio`, `servicios`, `nosotros`, `contacto`) tienen `min-h-screen`.

---

## 2026-06-08 — Scaffold inicial (rebrand de Boco Legales)

**Tipo:** `feat`
**Estado:** ✅ Funcionando (build limpio, dev server OK)

### Resumen
Creación de la landing page one-page del estudio jurídico **Noemi Legales**, especializado en
derecho de familia. Nació como **rebrand** del proyecto `boco-legales`: se reutilizó la arquitectura
(Next.js 15 + Tailwind v3 + Framer Motion + Nodemailer) y se rehizo toda la identidad visual y el contenido.

### Decisiones de marca
- **Paleta:** negro carbón `#1A1A1A` + dorado `#C9A84C` + crema cálida `#F7F5F0`.
  Objetivo: presencia, seriedad y elegancia (look más "lujo/editorial" que el azul marino de Boco).
- **Tipografía:** Cormorant Garamond (serif de display) + Manrope (sans de cuerpo),
  distinta de la de Boco (Playfair + Inter) para diferenciar la identidad.
- **Áreas de práctica:** Derecho de Familia · Niñez y Adolescencia · Sucesiones y Herencias.
- **Tratamiento visual diferenciado** respecto de Boco:
  - Hero **centrado** (Boco era alineado a la izquierda), con eyebrow entre reglas doradas y CTA doble.
  - Cards de servicios con numeración serif `01/02/03` y regla dorada superior que crece en hover.
  - Sección About con layout **invertido** (imagen a la izquierda) y valores cálidos.
  - Bordes rectos finos (en vez de esquinas muy redondeadas) y rótulos `eyebrow` con tracking amplio.

### Cambios respecto del código base (Boco)
- `tailwind.config.ts` — tokens `carbon` / `gold` / `cream` + fuentes `display`/`sans` apuntando a las nuevas variables.
- `app/layout.tsx` — fuentes Cormorant Garamond + Manrope; metadata SEO de Noemi Legales.
- `app/globals.css` — body en crema/carbón; utilidad nueva `.eyebrow`; `.gold-underline` más fina.
- `components/*` — todos reescritos con la nueva paleta, copy y tratamiento visual.
- `app/api/contact/route.ts` — plantilla del mail con marca y colores de Noemi (asunto `[Noemi Legales] Consulta: ...`).
- Docs (`CLAUDE.md`, `README.md`, `.env.local.example`) adaptadas.

### Contacto
- Datos de contacto y WhatsApp dejados como **placeholders con `// TODO:`**
  (WhatsApp `+54 9 11 0000 0000`, email `contacto@noemilegales.com.ar`, dirección y mapa genéricos).

### Verificación
- `npm install` → 0 vulnerabilidades (hereda nodemailer 8 + override de postcss de Boco).
- `npm run build` → compila sin errores ni warnings.
- Homepage `HTTP 200`, `lang="es"`, todas las secciones renderizan.
- API `/api/contact`: valida campos y maneja config faltante (igual que Boco).

### Pendientes (lado cliente)
- [ ] Crear `.env.local` con credenciales reales de Gmail.
- [ ] Reemplazar placeholders `// TODO:` (logo, imágenes, datos de contacto, WhatsApp, mapa).
- [ ] Deploy en Vercel + cargar env vars.

---

## Plantilla para nuevas entradas

```markdown
## YYYY-MM-DD — Título corto

**Tipo:** feat | fix | docs | chore
**Estado:** ✅ / 🚧 / ❌

### Resumen
Qué se hizo y por qué.

### Cambios
- Archivo/componente afectado → qué cambió.

### Verificación
- Cómo se probó.
```
