import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FBF8F3",
          100: "#F5EFE6",
          200: "#EBE0D0",
        },
        coffee: {
          50: "#F0E4D6",
          100: "#D9BFA3",
          200: "#C9A87C",
          400: "#8D6E63",
          600: "#5D4037",
          800: "#3E2723",
          900: "#2A1A14",
        },
      },
      fontFamily: {
        sans: ["var(--font-prompt)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
