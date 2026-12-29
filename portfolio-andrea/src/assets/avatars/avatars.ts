import cto from "./cto.webp";
import dev from "./dev.webp";
import intro from "./intro.webp";
import lead from "./lead.webp";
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

// 3D portraits w/ real sizes, so the layout doesn't jump
export const avatars = {
  cto: { src: cto, width: 1312, height: 1199, alt: "Me holding my silver laptop" },
  dev: { src: dev, width: 1254, height: 1254, alt: "Me peeking over a laptop" },
  intro: { src: intro, width: 1254, height: 1254, alt: "Me presenting my career" },
  lead: { src: lead, width: 1254, height: 1254, alt: "Me taking notes with a notebook and pencil in hand" },
  play: { src: play, width: 1312, height: 1199, alt: "Me in a green sweater with headphones and a controller" },
  teacher: { src: teacher, width: 1312, height: 1199, alt: "Me holding a book and pointing at a light bulb" },
  wave: { src: wave, width: 1312, height: 1199, alt: "Me waving with a mug in my hand" },
} satisfies Record<string, AvatarImage>;

export type AvatarName = keyof typeof avatars;
