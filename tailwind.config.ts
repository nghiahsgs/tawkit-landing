import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        paper: "#F4F1EA",
        "paper-deep": "#EBE6D9",
        ink: "#111111",
        "ink-soft": "#2A2A2A",
        muted: "#6B6B6B",
        rule: "#1A1A1A",
        "accent-lime": "#C6F24E",
        "accent-lime-ink": "#0E1A00",
        "flag-red": "#D8321E",
        "code-bg": "#0E0E0E",
        "code-fg": "#F4F1EA",
        "code-comment": "#7A7A7A",
        "code-lime": "#C6F24E",
      },
      letterSpacing: {
        "widest-2": "0.16em",
        "widest-3": "0.2em",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "swipe-in": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        blink: "blink 1s steps(1) infinite",
        "swipe-in": "swipe-in 120ms cubic-bezier(0.2,0.8,0.2,1) forwards",
      },
    },
  },
  plugins: [],
};
export default config;
