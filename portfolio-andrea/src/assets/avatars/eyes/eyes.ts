import { AvatarName } from "../avatars";

// layers cut from the hero avatars so the irises can move:
// sclera = eye w/o iris, iris = iris + pupil + highlight, lid = original w/ the eye opening cut out
const files = import.meta.glob<string>("./*.webp", { eager: true, import: "default" });

export interface EyeLayers {
  /** Where the eye sits, in % of its avatar. */
  box: string;
  /** Less room on a side (iris already in the corner), as a share of the box width. */
  reach?: { left?: number; right?: number };
  sclera: string;
  iris: string;
  lid: string;
}

const eye = (name: string, box: string, reach?: EyeLayers["reach"]): EyeLayers => ({
  box,
  reach,
  sclera: files[`./${name}-sclera.webp`],
  iris: files[`./${name}-iris.webp`],
  lid: files[`./${name}-lid.webp`],
});

/** Eye layers per avatar (only the hero looks have them). */
export const avatarEyes: Partial<Record<AvatarName, EyeLayers[]>> = {
  cto: [
    eye("cto-left", "left-[45.96%] top-[27.189%] w-[8.003%] h-[6.172%]"),
    eye("cto-right", "left-[58.155%] top-[24.52%] w-[5.64%] h-[6.505%]", { left: 0.025 }),
  ],
  dev: [
    eye("dev-left", "left-[35.008%] top-[49.841%] w-[14.274%] h-[11.085%]"),
    eye("dev-right", "left-[58.373%] top-[48.166%] w-[13.397%] h-[12.121%]"),
  ],
  play: [
    eye("play-left", "left-[45.96%] top-[27.189%] w-[8.003%] h-[6.172%]"),
    eye("play-right", "left-[58.079%] top-[24.604%] w-[5.64%] h-[6.505%]", { left: 0.025 }),
  ],
};
