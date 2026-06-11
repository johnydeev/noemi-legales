import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de marca Noemi Legales — negro carbón + dorado
        carbon: {
          DEFAULT: "#1A1A1A", // Negro carbón principal
          light: "#262626", // Variante clara (cards / placeholders sobre fondo oscuro)
          dark: "#0D0D0D", // Variante muy oscura (footer)
        },
        gold: {
          DEFAULT: "#C9A84C", // Dorado principal
          soft: "#DCC079", // Dorado suave para hovers
        },
        cream: "#F7F5F0", // Crema cálida (fondos claros, combina con el dorado)
      },
      fontFamily: {
        // Variables expuestas por next/font en layout.tsx
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.66, 0, 0, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
