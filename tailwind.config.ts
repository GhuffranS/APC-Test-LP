import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#f9c349",
          navy: "#003388",
          ink: "#0b1530",
          mist: "#f8f9fc",
          slate: "#51607d"
        }
      },
      boxShadow: {
        "glass-soft":
          "0 1px 0 rgba(255,255,255,0.25) inset, 0 14px 36px rgba(0,51,136,0.10), 0 2px 8px rgba(17,24,39,0.08)",
        "brand-card":
          "0 20px 60px rgba(0,51,136,0.12), 0 8px 24px rgba(249,195,73,0.13)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
