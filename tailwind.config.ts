import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          night: "#0A192F",
          electric: "#1E90FF",
          soft: "#AAB9D6"
        }
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(30, 144, 255, 0.35)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(30, 144, 255, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 144, 255, 0.12) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;