import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f0ff",
          100: "#ece0ff",
          200: "#d9c2ff",
          300: "#c6a3ff",
          400: "#b385ff",
          500: "#9f66ff",
          600: "#7f52cc",
          700: "#5f3d99",
          800: "#402966",
          900: "#201433"
        }
      }
    },
  },
  plugins: [],
} satisfies Config;
