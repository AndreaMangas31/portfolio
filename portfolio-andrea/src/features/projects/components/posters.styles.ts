import { PosterKind } from "../services/interfaces";

// Poster art is pure css, sized in cqw so it scales with the card (the poster is a container).

/** Background per poster (the box itself lives in ProjectCard / ProjectDetail). */
export const posterClasses: Record<PosterKind, string> = {
  voice: "bg-[image:radial-gradient(at_23%_12%,#f4eaff,transparent_58%),linear-gradient(120deg,#d2befe,#a6a6f1)]",
  trend: "bg-[image:radial-gradient(ellipse_at_25%_80%,#d1fe95,transparent_66%),linear-gradient(125deg,#a4e7d0,#48bb9f)]",
  pirate:
    "bg-[image:repeating-radial-gradient(ellipse_at_30%_20%,transparent_0_5cqw,#fff2_5.1cqw_5.32cqw,transparent_5.4cqw_7cqw),linear-gradient(125deg,#96ddf5,#5298df)] [transform:translateZ(0)]",
  math: "gap-[1.6cqw] bg-[image:radial-gradient(ellipse_at_50%_20%,#fff0c1,#ffc2a2)]",
};

/** Poster box shared by the card and the detail. */
export const posterBox =
  "relative isolate flex aspect-[1.75] items-center justify-center overflow-hidden rounded-[22px] [container-type:inline-size] single:rounded-[17px]";
