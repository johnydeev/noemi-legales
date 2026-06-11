"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface Service {
  title: string;
  description: string;
  icon: ReactNode;
}

// Áreas de práctica. // TODO: reemplazar con contenido del cliente
const SERVICES: Service[] = [
  {
    title: "Derecho de Familia",
    description:
      "Divorcios, alimentos, régimen de comunicación y cuidado personal. Acompañamiento humano en cada etapa del proceso.",
    icon: (
      // Ícono: familia / personas
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.4}
        stroke="currentColor"
        className="h-7 w-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
        />
      </svg>
    ),
  },
  {
    title: "Niñez y Adolescencia",
    description:
      "Protección integral de los derechos de niñas, niños y adolescentes. Su interés superior como prioridad en cada decisión.",
    icon: (
      // Ícono: protección / corazón
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.4}
        stroke="currentColor"
        className="h-7 w-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
        />
      </svg>
    ),
  },
  {
    title: "Sucesiones y Herencias",
    description:
      "Tramitación de sucesiones, declaratoria de herederos y partición de bienes. Orden y claridad en momentos difíciles.",
    icon: (
      // Ícono: documento / sucesión
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.4}
        stroke="currentColor"
        className="h-7 w-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
        />
      </svg>
    ),
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      id="servicios"
      className="flex min-h-screen items-center bg-cream py-24"
      ref={ref}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="eyebrow mb-4">En qué podemos ayudarte</p>
          <h2 className="gold-underline gold-underline-center inline-block font-display text-4xl font-medium text-carbon sm:text-5xl">
            Áreas de Práctica
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.15, // stagger entre cards
              }}
              className="group relative overflow-hidden border border-carbon/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl"
            >
              {/* Regla dorada superior que crece en hover */}
              <span className="absolute left-0 top-0 h-0.5 w-12 bg-gold transition-all duration-300 group-hover:w-full" />

              <div className="mb-6 flex items-center justify-between">
                <span className="text-gold">{service.icon}</span>
                <span className="font-display text-3xl font-medium text-carbon/15">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mb-3 font-display text-2xl font-semibold text-carbon">
                {service.title}
              </h3>
              <p className="leading-relaxed text-carbon/65">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
