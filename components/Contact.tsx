"use client";

import { useState, type FormEvent } from "react";
import AnimatedSection from "./AnimatedSection";

interface FormState {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

const INITIAL_STATE: FormState = {
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  asunto: "",
  mensaje: "",
};

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validación de campos requeridos antes de enviar
    const allFilled = Object.values(form).every((value) => value.trim() !== "");
    if (!allFilled) {
      setStatus("error");
      setErrorMsg("Por favor completá todos los campos.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setForm(INITIAL_STATE);
      } else {
        setStatus("error");
        setErrorMsg(
          data.error ?? "No se pudo enviar la consulta. Intentá nuevamente."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Error de conexión. Verificá tu internet e intentá de nuevo.");
    }
  };

  const inputClasses =
    "w-full border border-carbon/20 bg-white px-4 py-3 text-carbon placeholder-carbon/40 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

  return (
    <AnimatedSection
      id="contacto"
      className="flex min-h-screen items-center bg-cream py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="eyebrow mb-4">Estamos para ayudarte</p>
          <h2 className="gold-underline gold-underline-center inline-block font-display text-4xl font-medium text-carbon sm:text-5xl">
            Contactanos
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Columna izquierda: formulario */}
          <div className="border border-carbon/10 bg-white p-8 shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nombre"
                    className="mb-1.5 block text-sm font-medium text-carbon"
                  >
                    Nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label
                    htmlFor="apellido"
                    className="mb-1.5 block text-sm font-medium text-carbon"
                  >
                    Apellido
                  </label>
                  <input
                    id="apellido"
                    name="apellido"
                    type="text"
                    value={form.apellido}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="Tu apellido"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-carbon"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="telefono"
                    className="mb-1.5 block text-sm font-medium text-carbon"
                  >
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="+54 9 11 ..."
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="asunto"
                  className="mb-1.5 block text-sm font-medium text-carbon"
                >
                  Asunto
                </label>
                <input
                  id="asunto"
                  name="asunto"
                  type="text"
                  value={form.asunto}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                  placeholder="Motivo de tu consulta"
                />
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-1.5 block text-sm font-medium text-carbon"
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={form.mensaje}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${inputClasses} resize-y`}
                  placeholder="Contanos tu caso..."
                />
              </div>

              {/* Mensajes de estado */}
              {status === "success" && (
                <p className="border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                  ¡Gracias! Tu consulta fue enviada. Te responderemos a la
                  brevedad.
                </p>
              )}
              {status === "error" && (
                <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-carbon transition-all hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <svg
                      className="h-5 w-5 animate-spin text-carbon"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Enviando...
                  </>
                ) : (
                  "Enviar consulta"
                )}
              </button>
            </form>
          </div>

          {/* Columna derecha: mapa + datos de contacto */}
          <div className="space-y-6">
            {/* Google Maps embed.
                // TODO: reemplazar src con el embed de la dirección real del estudio */}
            <div className="overflow-hidden border border-carbon/10 shadow-sm">
              <iframe
                title="Ubicación del estudio Noemi Legales"
                src="https://www.google.com/maps?q=Buenos+Aires,+Argentina&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Datos de contacto. // TODO: reemplazar con los datos reales del cliente */}
            <div className="border border-carbon/10 bg-white p-8 shadow-sm">
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="mt-0.5 text-gold">
                    {/* Ícono: ubicación */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-carbon">
                      Dirección
                    </p>
                    {/* // TODO: reemplazar con la dirección real */}
                    <p className="text-carbon/65">
                      Av. Corrientes 1234, Buenos Aires, Argentina
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="mt-0.5 text-gold">
                    {/* Ícono: teléfono */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-carbon">Teléfono</p>
                    {/* // TODO: reemplazar con el teléfono real */}
                    <a
                      href="https://wa.me/5491100000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-carbon/65 transition-colors hover:text-gold"
                    >
                      +54 9 11 0000 0000
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="mt-0.5 text-gold">
                    {/* Ícono: email */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-carbon">Email</p>
                    {/* // TODO: reemplazar con el email real */}
                    <a
                      href="mailto:contacto@noemilegales.com.ar"
                      className="text-carbon/65 transition-colors hover:text-gold"
                    >
                      contacto@noemilegales.com.ar
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
