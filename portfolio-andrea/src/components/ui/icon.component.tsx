// Stroke icons from the design (24×24). Glyph = bare svg, Icon = svg inside an <i>.
import { cx } from "../../utils/generalFunctions.utils";

const glyphs = {
  pause: "M8 5v14M16 5v14",
  play: "M6 4l13 8L6 20z",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  game: "M8 6h8c3 0 4 2 5 6l1 5c.3 2-2 3-3.5 1.5L15 15H9l-3.5 3.5C4 20 1.5 19 2 16l1-5q1-5 5-5Zm-2 5h4M8 9v4m7-1h.1m2-2h.1",
  ne: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-7-7 7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  term: "m4 5 7 7-7 7m9-1h7",
  download: "M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5",
  bag: "M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M2 11q10 6 20 0M12 13v3",
  code: "m7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18",
  max: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
  menu: "M2 7h20M2 16h20",
  x: "M5 5l14 14m0-14L5 19",
  plus: "M4 12h16M12 4v16",
  git: "M9 22v-3.1c-4.1 1.2-4.1-1.9-5.8-2.4m12 5.5v-3.9c0-1.2-.4-1.9-1-2.3 3.4-.4 6.8-1.7 6.8-7a5.5 5.5 0 0 0-1.6-3.7A5 5 0 0 0 19.2 2c-1.6-.3-3.8 1.2-3.8 1.2a13 13 0 0 0-6.8 0S6.4 1.7 4.8 2a5 5 0 0 0-.2 3.1A5.5 5.5 0 0 0 3 8.8c0 5.3 3.4 6.6 6.8 7-.6.5-.8 1.2-.8 2.3v1",
  in: "M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM7 10v7m0-10v-.2M11.5 17v-7m0 3c0-4 6-4 6 .3V17",
} as const;

export type IconName = keyof typeof glyphs;

interface IconProps {
  name: IconName;
  className?: string;
}

export const Glyph = ({ name, className }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.85}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={glyphs[name]} />
  </svg>
);

/** 22px box by default; pass className to resize it. */
export const Icon = ({ name, className }: IconProps) => (
  <i aria-hidden="true" className={cx("inline-flex h-[22px] w-[22px] flex-none items-center justify-center", className)}>
    <Glyph name={name} className="h-full w-full" />
  </i>
);
