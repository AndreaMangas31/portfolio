/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { comic: ["Bangers", "Impact", "sans-serif"] },
      backgroundImage: {
        // Comic halftone dots plus a soft burst, used behind portraits.
        halftone:
          "radial-gradient(#040f31a6 0.9px, transparent 1.5px), repeating-conic-gradient(from 13deg at 54% 68%, #fff4 0deg, transparent 6deg 18deg)",
      },
      colors: {
        ink: "#0c1b31",
        paper: "#fbf6e9",
        gold: "#ffcf39",
        oceanBlue: {
          50: "#f0f9ff",
          100: "#e0f2ff",
          200: "#bae6ff",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
        customRed: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
        },
      },
    },
  },
  plugins: [],
};
