/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // redesign tokens: css vars from src/index.css, so .dark swaps them for free
      colors: {
        "dark-background": "#18171c",
        ink: "var(--ink)",
        soft: "var(--soft)",
        brand: "var(--green)",
        pop: "var(--pop)",
        line: "var(--line)",
        paper: "var(--paper)",
        card: "var(--card)",
        wash: "var(--wash)",
        peach: "var(--peach)",
        contrast: "var(--contrast)",
        deep: "var(--dark)",
      },
      // design breakpoints (max-width, like the original css). Order matters: later ones win.
      screens: {
        narrow: { max: "1100px" },
        compact: { max: "850px" },
        tablet: { raw: "(min-width: 741px) and (max-width: 1060px)" },
        tight: { raw: "(min-width: 741px) and (max-width: 810px)" },
        single: { max: "740px" }, // one column
        xs: { max: "390px" },
        xxs: { max: "365px" },
        touch: { raw: "(hover: none)" },
        hoverfx: { raw: "(min-width: 741px) and (prefers-reduced-motion: no-preference)" }, // hover-only motion
      },
      fontFamily: {
        dm: ["DM", "Arial", "sans-serif"],
        mono: ["Mono", "monospace"],
        pen: ["Pen", "cursive"],
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        heading: ['"Momo Trust Display"', "sans-serif"],
      },
      maxWidth: {
        wrap: "1190px",
        "8xl": "96rem",
        "9xl": "112rem",
      },
      animation: {
        // redesign
        write: "write 0.85s steps(15, end)",
        caret: "blink 1.25s step-end infinite",
        drift: "drift 4.8s ease-in-out infinite",
        glint: "glint 4s ease-in-out infinite",
        "pop-in": "popIn 0.66s cubic-bezier(0.2, 0.8, 0.2, 1)",
        wave: "pulse 0.65s calc(-40ms * var(--step)) ease-in-out infinite alternate",
        rise: "rise 0.75s ease-out calc(13ms * var(--step)) backwards",
        // old portfolio
        fadeIn: "fadeIn 1s ease-in-out forwards",
        grow: "grow 0.5s ease-in-out forwards",
        typing: "typing 3s steps(20, end) forwards", // Add forwards to ensure it stays visible after animation
        blink: "0.5s step-end infinite",
        bounce: "bounce 1s ease-out",
        bounceOnce: "bounceOnce 1s ease-out forwards",
      },
      keyframes: {
        // redesign
        write: { from: { clipPath: "inset(0 100% 0 0)" }, to: { clipPath: "inset(0)" } },
        drift: { "50%": { translate: "0 -7px", rotate: "4deg" } },
        glint: { "50%": { scale: "1.095", rotate: "12deg" } },
        popIn: { from: { opacity: "0.3", translate: "0 30px" } },
        pulse: { from: { transform: "scaleY(0.6)" }, to: { transform: "scaleY(1.25)" } },
        rise: { from: { transform: "scaleY(0.04)" } },
        // old portfolio
        fadeIn: {
          "0%": { opacity: 0, visibility: "hidden" },
          "100%": { opacity: 1, visibility: "visible" },
        },
        grow: {
          "0%": { transform: "scale(0.8)", opacity: 0, visibility: "hidden" },
          "100%": {
            transform: "scale(1)",
            opacity: 1,
            visibility: "visible",
          },
        },
        typing: {
          "0%": {
            width: "0%",
            opacity: 1,
            visibility: "hidden",
          }, // Start completely hidden
          "100%": {
            width: "100%",
            opacity: 1,
            visibility: "visible",
          }, // End fully visible
        },
        blink: { "50%": { opacity: "0" } },
        bounce: {
          "0%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-15px)", // Move up by 15px
          },
          "100%": {
            transform: "translateY(0)", // Return to the original position
          },
          bounceOnce: {
            "0%": {
              transform: "translateY(0)", // Initial position
            },
            "50%": {
              transform: "translateY(-15px)", // Move up by 15px
            },
            "100%": {
              transform: "translateY(0)", // Return to the original position
            },
          },
        },
      },
    },
  },
  plugins: [],
};
