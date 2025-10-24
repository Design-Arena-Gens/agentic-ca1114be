import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0A1F44",
          light: "#1B2F5B",
        },
        accent: {
          DEFAULT: "#C89B3C",
          light: "#E3B85D",
        },
        muted: "#E5E7EB",
      },
      backgroundImage: {
        "hero-overlay":
          "linear-gradient(135deg, rgba(10,31,68,0.85) 0%, rgba(12,44,72,0.75) 40%, rgba(200,155,60,0.65) 100%)",
      },
      boxShadow: {
        elevated: "0 20px 45px -20px rgba(10, 31, 68, 0.45)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
