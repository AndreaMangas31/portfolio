import cto from "./cto.webp";
import dev from "./dev.webp";
import intro from "./intro.webp";
import play from "./play.webp";
import teacher from "./teacher.webp";
import wave from "./wave.webp";

export interface AvatarImage {
  src: string;
  width: number;
  height: number;
  /** Default alt, each use can override it. */
  alt: string;
}

/** Mini Andrea 3D portraits (transparent WebP) with real sizes so the layout doesn't jump. */
export const avatars = {
  cto: { src: cto, width: 1312, height: 1199, alt: "Mini Andrea with her silver laptop in her arms" },
  dev: { src: dev, width: 1254, height: 1254, alt: "Mini Andrea peeking over a laptop" },
  intro: { src: intro, width: 1254, height: 1254, alt: "Mini Andrea presenting her career" },
  play: { src: play, width: 1312, height: 1199, alt: "Mini Andrea in a green sweater with headphones and a controller" },
  teacher: { src: teacher, width: 1312, height: 1199, alt: "Andrea holding a book and pointing towards a light bulb" },
  wave: { src: wave, width: 1312, height: 1199, alt: "Andrea waving with a mug in hand" },
} satisfies Record<string, AvatarImage>;

export type AvatarName = keyof typeof avatars;
