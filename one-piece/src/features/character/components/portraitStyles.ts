import type { CSSProperties } from "react";
import { getFolderName } from "../../../shared/helpers";

// Width and left are percentages of the card width. For the idle portrait,
// top is a percentage of the card height. Attack art is aligned by its
// first visible pixel, subtracting any transparent padding in card-width units.
type Crop = [number, number, number];
const crops: Record<string, [string, Crop, Crop]> = {
  luffy: ["#ef473b", [208, -52, -31], [124, -10, 0]],
  zoro: ["#42ad84", [238, -46, 1], [129, -15, 0]],
  nami: ["#ff963c", [187, -24, -6], [123, -14, 0]],
  usopp: ["#f9be34", [160, -45, -6], [120, -8, 0]],
  sanji: ["#509ce3", [187, -19, -3], [111, -6, 3]],
  chopper: ["#ef779c", [134, -17, -10], [110, -5, 1]],
  robin: ["#a787d7", [184, -37, -11], [124, -20, 0]],
  franky: ["#03baca", [225, -63, 3], [111, -3, 3]],
  brook: ["#9e83cc", [205, -53, -10], [150, -18, 5]],
  jinbe: ["#2e9cc0", [225, -52, 0], [112, -5, 0]],
  zeus: ["#89a6eb", [110, -5, 2], [101, -1, 0]],
};

export function portraitStyles(name: string) {
  const crop = crops[getFolderName(name)];
  if (!crop) return;
  const [tone, [width, left, top], [attackWidth, attackLeft, paddingTop]] =
    crop;
  return {
    "--tone": tone,
    "--width": width + "%",
    "--left": left + "%",
    "--top": top + "%",
    "--attack-width": attackWidth + "%",
    "--attack-left": attackLeft + "%",
    "--attack-padding": paddingTop + "cqw",
  } as CSSProperties;
}
