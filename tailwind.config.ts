import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#D4AF37",
          black: "#0A0A0A",
        },
      },
      boxShadow: {
        "gold-glow": "0 0 0 1px rgba(212, 175, 55, 0.14), 0 16px 40px rgba(212, 175, 55, 0.12)",
        "glass-soft": "0 18px 50px rgba(10, 10, 10, 0.24)",
      },
      backgroundImage: {
        "club-aurora":
          "radial-gradient(circle at top left, rgba(212, 175, 55, 0.22), transparent 34%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.1), transparent 26%)",
      },
      keyframes: {
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "1" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 8s linear infinite",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
      },
    },
  },
  plugins: [
    plugin(({ addComponents, theme }) => {
      addComponents({
        ".glass-panel": {
          position: "relative",
          overflow: "hidden",
          borderRadius: theme("borderRadius.3xl"),
          border: "0.5px solid rgba(255, 255, 255, 0.1)",
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.06))",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: theme("boxShadow.glass-soft"),
        },
        ".glass-panel::before": {
          content: '""',
          position: "absolute",
          inset: "0",
          padding: "0.5px",
          borderRadius: "inherit",
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.1), rgba(212, 175, 55, 0.16))",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          pointerEvents: "none",
        },
        ".hairline-border": {
          border: "0.5px solid rgba(255, 255, 255, 0.1)",
        },
      });
    }),
  ],
};

export default config;
