import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

// Fuente de display (serif elegante) para títulos y hero
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

// Fuente de cuerpo (sans moderna) para párrafos, botones y formularios
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noemi Legales | Estudio Jurídico en Buenos Aires",
  description:
    "Acompañamiento legal en Derecho de Familia, Niñez y Adolescencia y Sucesiones. Noemi Legales, tu estudio de confianza en Buenos Aires.",
  openGraph: {
    title: "Noemi Legales | Estudio Jurídico",
    description: "Acompañamiento legal cercano y profesional en Buenos Aires.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
