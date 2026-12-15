import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#070708",
          900: "#0B0B0D",
          850: "#111114",
          800: "#16161A",
          700: "#222228",
        },
        gold: {
          200: "#F1DFB6",
          300: "#E4C88B",
          400: "#D6B272",
          500: "#C29B56",
          600: "#9E7B3E",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gold-radial":
          "radial-gradient(circle at center, rgba(214, 178, 114, 0.14) 0%, rgba(7, 7, 8, 0) 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
