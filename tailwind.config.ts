import type { Config } from "tailwindcss";

/**
 * Identidade HD (dez/2026): chapa pintada, aço galvanizado, cinza do estúdio das
 * fotos e o laranja do puxador HD.
 *
 * Os nomes "slate" e "cyan" foram mantidos para não reescrever as páginas: a escala
 * slate está INVERTIDA (950 = fundo claro, 50 = texto escuro) e cyan é o laranja HD.
 */
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          50: "#121B25",
          100: "#1B2733",
          200: "#263442",
          300: "#364553",
          400: "#4A5967",
          500: "#5E6D7A",
          600: "#8693A0",
          700: "#B9C4CC",
          800: "#D3DBE0",
          900: "#FFFFFF",
          950: "#EDF1F3",
        },
        cyan: { 50: "#7A2B05", 100: "#8F3406", 200: "#9C3907", 300: "#B24209", 400: "#C64A0B", 500: "#E4570C", 600: "#EE7736", 700: "#F3A077" },
        estudio: { claro: "#8A96A2", DEFAULT: "#5B6976", escuro: "#33404C", fundo: "#222D38" },
        emerald: { 50: "#0A4F35", 200: "#0B5C3E", 300: "#0C6847", 400: "#0E7550", 500: "#0F7F57", 600: "#B7DDCC" },
        amber: { 300: "#7A4A00", 400: "#8A5300" },
        orange: { 400: "#B24209", 500: "#C64A0B", 950: "#EDF1F3" },
        rose: { 300: "#A81E38" },
        sky: { 300: "#1F5F8B", 500: "#1F5F8B" },
      },
      fontFamily: { sans: ["var(--font-archivo)", "system-ui", "sans-serif"] },
      fontSize: { xs: ["0.875rem", "1.45"], sm: ["1rem", "1.6"], base: ["1.0625rem", "1.6"] },
      borderRadius: { xl: "6px", "2xl": "8px", "3xl": "8px" },
      maxWidth: { "6xl": "76rem" },
      keyframes: { marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } } },
      animation: { marquee: "marquee 40s linear infinite", "marquee-fast": "marquee 25s linear infinite" },
    },
  },
  plugins: [],
};

export default config;
