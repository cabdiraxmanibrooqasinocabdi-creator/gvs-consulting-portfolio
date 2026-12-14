import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "rgb(var(--gvs-bg-primary-rgb) / <alpha-value>)",
        elevated: "rgb(var(--gvs-bg-elevated-rgb) / <alpha-value>)",
        surface: "rgb(var(--gvs-bg-secondary-rgb) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--gvs-gold-primary-rgb) / <alpha-value>)",
          highlight: "rgb(var(--gvs-gold-highlight-rgb) / <alpha-value>)",
          muted: "rgb(var(--gvs-gold-muted-rgb) / <alpha-value>)",
        },
        ivory: "rgb(var(--gvs-text-primary-rgb) / <alpha-value>)",
        stone: "rgb(var(--gvs-text-secondary-rgb) / <alpha-value>)",
        hairline: "var(--gvs-border)",
        "hairline-hover": "var(--gvs-border-hover)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        editorial: "1360px",
      },
    },
  },
  plugins: [],
};

export default config;
