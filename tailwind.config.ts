import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "background-dark": "#050816",
        "card-dark": "#0f172a",
        "accent": "#38bdf8",
        "accent-soft": "#0ea5e9"
      },
      boxShadow: {
        "soft-xl": "0 25px 50px -12px rgba(15, 23, 42, 0.9)"
      }
    }
  },
  plugins: []
};

export default config;

