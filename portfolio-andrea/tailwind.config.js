/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // redesign tokens: css vars from src/index.css, so .dark swaps them for free
      colors: {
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
        desk: { raw: "(min-width: 1041px)" },
        mid: { max: "930px" },
        compact: { max: "850px" },
        midtab: { raw: "(min-width: 741px) and (max-width: 1040px)" },
        tablet: { raw: "(min-width: 741px) and (max-width: 1060px)" },
        tight: { raw: "(min-width: 741px) and (max-width: 810px)" },
        single: { max: "740px" }, // one column
        xs: { max: "390px" },
        xxs: { max: "365px" },
        tiny: { max: "359px" },
        touch: { raw: "(hover: none)" },
        hoverfx: { raw: "(min-width: 741px) and (prefers-reduced-motion: no-preference)" }, // hover-only motion
      },
      fontFamily: {
        dm: ["DM", "Arial", "sans-serif"],
        mono: ["Mono", "monospace"],
        pen: ["Pen", "cursive"],
      },
      maxWidth: {
        wrap: "1190px",
      },
      animation: {
        write: "write 0.85s steps(15, end)",
        caret: "blink 1.25s step-end infinite",
        drift: "drift 4.8s ease-in-out infinite",
        glint: "glint 4s ease-in-out infinite",
        "pop-in": "popIn 0.66s cubic-bezier(0.2, 0.8, 0.2, 1)",
        wave: "pulse 0.65s calc(-40ms * var(--step)) ease-in-out infinite alternate",
        rise: "rise 0.75s ease-out calc(13ms * var(--step)) backwards",
        "grow-bar": "grow 0.85s cubic-bezier(0.15, 0.83, 0.3, 1) calc(45ms * var(--n)) backwards",
        unveil: "unveil 0.4s ease-out",
      },
      keyframes: {
        write: { from: { clipPath: "inset(0 100% 0 0)" }, to: { clipPath: "inset(0)" } },
        blink: { "50%": { opacity: "0" } },
        drift: { "50%": { translate: "0 -7px", rotate: "4deg" } },
        glint: { "50%": { scale: "1.095", rotate: "12deg" } },
        popIn: { from: { opacity: "0.3", translate: "0 30px" } },
        pulse: { from: { transform: "scaleY(0.6)" }, to: { transform: "scaleY(1.25)" } },
        rise: { from: { transform: "scaleY(0.04)" } },
        grow: { from: { transform: "scaleX(0)" } },
        unveil: { from: { opacity: "0", translate: "0 9px" } },
      },
    },
  },
  plugins: [],
};
