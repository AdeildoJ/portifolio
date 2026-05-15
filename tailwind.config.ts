import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F172A",
          muted: "#111827",
        },
        violet: {
          tech: "#7C3AED",
          soft: "#8B5CF6",
        },
        sky: {
          accent: "#38BDF8",
          cyan: "#22D3EE",
        },
        surface: {
          light: "#F8FAFC",
          dark: "#020617",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgb(15 23 42 / 0.06), 0 8px 24px rgb(15 23 42 / 0.06)",
        "card-hover":
          "0 4px 6px rgb(15 23 42 / 0.05), 0 16px 40px rgb(124 58 237 / 0.12)",
      },
      backgroundImage: {
        "gradient-radial":
          "radial-gradient(ellipse 80% 60% at 50% -20%, rgb(124 58 237 / 0.18), transparent 55%)",
        "gradient-subtle":
          "linear-gradient(135deg, rgb(56 189 248 / 0.12) 0%, rgb(124 58 237 / 0.1) 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
