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
        canvas: "rgb(var(--gvs-bg-canvas-rgb) / <alpha-value>)",
        pure: "rgb(var(--gvs-bg-pure-rgb) / <alpha-value>)",
        mist: "rgb(var(--gvs-bg-mist-rgb) / <alpha-value>)",
        forest: "rgb(var(--gvs-forest-rgb) / <alpha-value>)",
        emerald: "rgb(var(--gvs-emerald-rgb) / <alpha-value>)",
        leaf: "rgb(var(--gvs-leaf-rgb) / <alpha-value>)",
        mint: "rgb(var(--gvs-mint-rgb) / <alpha-value>)",
        ink: "rgb(var(--gvs-ink-rgb) / <alpha-value>)",
        "slate-sage": "rgb(var(--gvs-slate-sage-rgb) / <alpha-value>)",
        hairline: "var(--gvs-border)",
        "hairline-strong": "var(--gvs-border-strong)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "system-ui", "sans-serif"],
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
