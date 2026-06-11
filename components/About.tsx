"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const VALUES = ["Cercanía", "Confidencialidad", "Compromiso"];

export default function About() {
  return (
    <AnimatedSection
      id="nosotros"
      className="flex min-h-screen items-center bg-carbon py-24 text-cream"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Columna izquierda: foto del estudio (invertida respecto al layout clásico) */}
          <div className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md overflow-hidden border border-gold/60 bg-cream shadow-xl shadow-black/40">
              <Image
                src="/noemi.jpg"
                alt="Noemi, titular del estudio Noemi Legales"
                width={1068}
                height={972}
                className="block h-auto w-full"
                priority
              />
            </div>
          </div>

          {/* Columna derecha: texto institucional */}
          <div className="order-1 lg:order-2">
            <p className="eyebrow mb-4">Nuestro estudio</p>
            <h2 className="gold-underline font-display text-4xl font-medium sm:text-5xl">
              Quiénes Somos
            </h2>

            {/* // TODO: reemplazar con contenido del cliente */}
            <p className="mt-8 text-lg leading-relaxed text-cream/75">
              Noemi Legales es un estudio jurídico dedicado al derecho de
              familia, con una mirada humana y cercana. Entendemos que detrás de
              cada expediente hay personas: por eso acompañamos cada caso con
              escucha, confidencialidad y compromiso, buscando siempre
              soluciones que cuiden lo que más importa.
            </p>

            {/* Valores en chips dorados */}
            <div className="mt-8 flex flex-wrap gap-3">
              {VALUES.map((value) => (
                <span
                  key={value}
                  className="border border-gold/40 bg-gold/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
