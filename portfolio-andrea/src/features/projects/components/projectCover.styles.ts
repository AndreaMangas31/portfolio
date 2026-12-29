import { ProjectCoverKind } from "../services/interfaces";

// Poster art is pure css, sized in cqw so it scales with the card (the poster is a container).

/** Background per poster (the box itself lives in ProjectCard / ProjectDetail). */
export const projectCoverClasses: Record<ProjectCoverKind, string> = {
  voice: "bg-[image:radial-gradient(at_23%_12%,theme(colors.poster-voice-bg-glow),transparent_58%),linear-gradient(120deg,theme(colors.poster-voice-bg),theme(colors.poster-voice-bg-end))]",
  trend: "bg-[image:radial-gradient(ellipse_at_25%_80%,theme(colors.poster-trend-bg-glow),transparent_66%),linear-gradient(125deg,theme(colors.poster-trend-bg),theme(colors.poster-trend-bg-end))]",
  pirate:
    "bg-[image:repeating-radial-gradient(ellipse_at_30%_20%,transparent_0_5cqw,theme(colors.white-13)_5.1cqw_5.32cqw,transparent_5.4cqw_7cqw),linear-gradient(125deg,theme(colors.poster-pirate-bg),theme(colors.poster-pirate-bg-end))] [transform:translateZ(0)]",
  math: "gap-[1.6cqw] bg-[image:radial-gradient(ellipse_at_50%_20%,theme(colors.poster-math-bg),theme(colors.poster-math-bg-end))]",
};

/** Poster box shared by the card and the detail. */
export const projectCoverBox =
  "relative isolate flex aspect-[1.75] items-center justify-center overflow-hidden rounded-[22px] [container-type:inline-size] single:rounded-[17px]";
