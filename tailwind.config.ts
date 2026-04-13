import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f2f9f3",
          100: "#ddf2e0",
          500: "#41a25f",
          700: "#2f7e49"
        },
        soil: {
          100: "#f7efe7",
          300: "#e5c9ad",
          500: "#b48156"
        },
        sky: {
          100: "#e8f5ff",
          400: "#7fc8f8"
        }
      },
      boxShadow: {
        soft: "0 10px 35px -15px rgba(55, 84, 170, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
