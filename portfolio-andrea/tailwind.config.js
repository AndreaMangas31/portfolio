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
        // fixed colors from the redesign art (same in light and dark)
        // shared
        "focus": "#5995ff",
        "menu-shadow": "#17281f0a",
        "overlay": "#081a13ac",
        "dialog-close": "#183025",
        "dialog-close-shadow": "#1112",
        "white-33": "#fff5",
        "white-60": "#fff9",
        "white-53": "#fff8",
        "white-13": "#fff2",
        "black": "#000",
        "black-27": "#0004",
        // about art
        "about-bg": "#ffdbc1",
        "about-sun": "#ffab72",
        "about-sun-end": "#ffcba1",
        "about-note": "#65381f",
        // hero window + scenes
        "hero-glow": "#6addac1f",
        "scene-peach": "#ffdabd",
        "scene-peach-sun": "#ffba8d",
        "scene-mint": "#c4efda",
        "scene-mint-sun": "#efffc7",
        "scene-mint-sun-end": "#abeea680",
        "scene-lilac": "#dcdafc",
        "scene-lilac-sun": "#fff3ca",
        "window-border": "#183b2938",
        "window-shadow": "#182e232e",
        "window-edge": "#152c210b",
        "window-title": "#294536",
        "window-red": "#ff8569",
        "window-yellow": "#ffc44f",
        "window-green": "#67c88b",
        "portrait-shadow": "#39311e12",
        "white": "#fff",
        "badge-end": "#fbfbef",
        "badge-ink": "#163d31",
        "badge-shade": "#aba8952b",
        "badge-edge": "#d9dccd",
        "badge-shadow": "#204a352b",
        "spark": "#ffb258",
        "spark-stroke": "#ffcd83",
        "spark-shadow": "#d47e24",
        "spark-glow": "#8e571732",
        "picker-border": "#102f221c",
        "picker-ink": "#152e25",
        "picker-shadow": "#1937291f",
        "picker-shadow-soft": "#1937290f",
        "picker-hover": "#f0f3ed",
        "picker-active": "#153129",
        "picker-active-text": "#b5ffcc",
        // project posters
        "poster-voice-bar": "#1e3358b3",
        "poster-voice-bar-end": "#1e33584d",
        "poster-voice-shine": "#dfe6f0b3",
        "poster-voice-orb-1": "#263a5e",
        "poster-voice-orb-2": "#1e3358",
        "poster-voice-orb-3": "#14243f",
        "poster-voice-orb-4": "#0f1a2e",
        "poster-voice-shadow": "#1e335866",
        "poster-voice-halo": "#7fb3e059",
        "poster-voice-rim": "#8fb4e033",
        "poster-voice-eye": "#f8fbff",
        "poster-voice-eye-glow": "#dceeffb3",
        "poster-voice-ink": "#1e3358b8",
        "poster-trend-dot": "#a5baff",
        "poster-trend-panel": "#131e20",
        "poster-trend-shadow": "#1422293d",
        "poster-trend-star": "#b4ff9b",
        "poster-trend-live": "#b1edc1",
        "poster-trend-muted": "#b0beb9",
        "poster-trend-bar": "#c9ff82",
        "poster-trend-bar-end": "#4fd8b6",
        "poster-math-tile": "#faf5eb",
        "poster-math-ink": "#224d43",
        "poster-math-tile-edge": "#e3c9ac",
        "poster-math-shadow": "#91332f26",
        "poster-math-sign": "#773b20",
        "poster-math-tile-green": "#99dfbc",
        "poster-math-tile-green-edge": "#72b99c",
        "poster-math-tile-lilac": "#bdabfc",
        "poster-math-lilac-ink": "#362a58",
        "poster-math-lilac-edge": "#9688d7",
        "poster-voice-bg-glow": "#fbfdff",
        "poster-voice-bg": "#f2f7fc",
        "poster-voice-bg-end": "#e3eefb",
        "poster-trend-bg-glow": "#d1fe95",
        "poster-trend-bg": "#a4e7d0",
        "poster-trend-bg-end": "#48bb9f",
        "poster-math-bg": "#fff0c1",
        "poster-math-bg-end": "#ffc2a2",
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
