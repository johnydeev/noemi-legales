"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Fondo: gradiente negro carbón.
          // TODO: insertar imagen real de fondo (ej: <Image fill /> con overlay carbón encima) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-carbon via-carbon to-black" />

      {/* Textura decorativa sutil (radial dorado tenue, centrado arriba) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.12),transparent_60%)]" />

      <div className="mx-auto w-full max-w-3xl px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Eyebrow con reglas doradas a los lados */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8 flex items-center justify-center gap-4"
          >
            <span className="h-px w-10 bg-gold/50" />
            <span className="eyebrow">Estudio Jurídico · Buenos Aires</span>
            <span className="h-px w-10 bg-gold/50" />
          </motion.div>

          <h1 className="font-display text-4xl font-medium leading-[1.1] text-cream sm:text-5xl lg:text-6xl">
            Acompañamiento legal para las{" "}
            <span className="italic text-gold">decisiones que más importan</span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-cream/75">
            Estudio especializado en Derecho de Familia, Niñez y Adolescencia y
            Sucesiones. Cercanía, claridad y compromiso en cada caso.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-carbon shadow-lg shadow-gold/20 transition-all hover:bg-gold-soft hover:shadow-gold/40"
            >
              Consultar ahora
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 border border-gold/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:border-gold hover:text-gold"
            >
              Áreas de práctica
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-gold/50 p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-gold" />
        </motion.div>
      </div>
    </section>
  );
}
