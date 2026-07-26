import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E14",
          soft: "#12161F",
          line: "rgba(245,243,238,0.08)",
        },
        paper: "#F5F3EE",
        muted: "#A8A29E",
        marigold: {
          DEFAULT: "#FFB020",
          soft: "#FFD180",
        },
        magenta: {
          DEFAULT: "#FF3D81",
          soft: "#FF7AAE",
        },
        teal: {
          DEFAULT: "#2DD4BF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "grain": "url('/grain.svg')",
        "hero-glow":
          "radial-gradient(60% 50% at 50% 0%, rgba(255,61,129,0.20) 0%, rgba(255,176,32,0.08) 35%, rgba(11,14,20,0) 70%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "caption-pop": {
          "0%": { transform: "scale(0.9)", opacity: "0.4" },
          "60%": { transform: "scale(1.06)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "caption-pop": "caption-pop 0.35s cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [],
};

export default config;
