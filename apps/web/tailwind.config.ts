import type { Config } from "tailwindcss";

/**
 * Palette validée par le porteur le 03/12/2026 (docs/11-DECISIONS-ET-RISQUES.md, D012) :
 * fond rose très clair proche du blanc, étiquettes de série mauves, étoiles
 * décoratives gris clair/blanc. Pas de logo ni visuel officiel Bella Sara.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bellapink: {
          50: "#fffaf9",
          100: "#fdf1f2",
          200: "#fbe4e8",
          300: "#f7d2da",
          400: "#f0a8b8",
        },
        bellamauve: {
          300: "#d9c0de",
          400: "#c3a0cb",
          500: "#a97fb3",
          600: "#8d6296",
          700: "#6f4c76",
        },
        bellastar: {
          light: "#f3eef0",
          white: "#ffffff",
        },
      },
      fontFamily: {
        display: ["Georgia", "ui-serif", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
