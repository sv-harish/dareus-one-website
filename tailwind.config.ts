import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        white: "#12213D",
        ink: {
          950: "#F7FBFD",
          900: "#EEF7FA",
          850: "#FFFFFF",
          800: "#E6F0F5",
          750: "#D8E8EF"
        },
        bone: "#12213D",
        mist: "#31465D",
        muted: "#6C7D8E",
        volt: "#20B7D5",
        moss: "#4EAF48",
        signal: "#57B847",
        cyanmark: "#20B7D5"
      },
      fontFamily: {
        sans: [
          "Inter",
          "Geist",
          "Manrope",
          "Space Grotesk",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      },
      boxShadow: {
        cockpit: "0 24px 80px rgba(18, 33, 61, 0.13)",
        glow: "0 18px 42px rgba(32, 183, 213, 0.18)",
        gold: "0 18px 36px rgba(87, 184, 71, 0.16)"
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(18,33,61,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(18,33,61,0.06) 1px, transparent 1px)",
        "radial-soft":
          "linear-gradient(135deg, rgba(32,183,213,0.14), rgba(255,255,255,0.8) 52%, rgba(87,184,71,0.12))"
      }
    }
  },
  plugins: []
};

export default config;
