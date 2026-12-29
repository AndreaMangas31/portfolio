import type { CSSProperties } from "react";
import { getFolderName, type PortraitFolder } from "../../../shared/helpers";

// Width and left are percentages of the card width. For the idle portrait,
// top is a percentage of the card height. Attack art is aligned by its
// first visible pixel, subtracting transparent padding in card-width units.
type Crop = [width: number, left: number, top: number];
type PortraitStyle = CSSProperties & {
  "--tone": string;
  "--width": `${number}%`;
  "--left": `${number}%`;
  "--top": `${number}%`;
  "--attack-width": `${number}%`;
  "--attack-left": `${number}%`;
  "--attack-padding": `${number}cqw`;
};
const crops: Record<PortraitFolder, [tone: string, idle: Crop, attack: Crop]> =
  {
    luffy: ["#ef473b", [208, -52, -31], [124, -10, 0]],
    zoro: ["#42ad84", [238, -46, 1], [129, -15, 0]],
    nami: ["#ff963c", [187, -24, -6], [123, -14, 0]],
    usopp: ["#f9be34", [160, -45, -6], [120, -8, 0]],
    sanji: ["#509ce3", [187, -19, -3], [102, 1, 3]],
    chopper: ["#ef779c", [134, -17, -10], [104, -2, 1]],
    robin: ["#a787d7", [184, -37, -11], [124, -20, 0]],
    franky: ["#03baca", [225, -63, 3], [111, -3, 3]],
    brook: ["#9e83cc", [205, -53, -10], [145, -4, 5]],
    jinbe: ["#2e9cc0", [225, -52, 0], [112, -5, 0]],
    zeus: ["#89a6eb", [110, -5, 2], [101, -1, 0]],
  };

export function portraitStyles(name: string): PortraitStyle | undefined {
  const folder = getFolderName(name);
  if (!folder) return;
  const [tone, [width, left, top], [attackWidth, attackLeft, paddingTop]] =
    crops[folder];
  return {
    "--tone": tone,
    "--width": `${width}%`,
    "--left": `${left}%`,
    "--top": `${top}%`,
    "--attack-width": `${attackWidth}%`,
    "--attack-left": `${attackLeft}%`,
    "--attack-padding": `${paddingTop}cqw`,
  };
}
