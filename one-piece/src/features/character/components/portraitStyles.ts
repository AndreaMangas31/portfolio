import type { CSSProperties } from "react";
import { getFolderName } from "../../../shared/helpers";

// Width, left and top percentages compensate for the different PNG canvases.
type Crop = [number, number, number];
const crops: Record<string, [string, Crop, Crop]> = {
  luffy: ["#ef473b", [208, -52, -31], [131, -7, -2]],
  zoro: ["#42ad84", [238, -46, 1], [129, -15, -3]],
  nami: ["#ff963c", [187, -24, -6], [140, -21, -4]],
  usopp: ["#f9be34", [160, -45, -6], [177, -6, -10]],
  sanji: ["#509ce3", [187, -19, -3], [147, -54, -21]],
  chopper: ["#ef779c", [134, -17, -10], [106, -3, -5]],
  robin: ["#a787d7", [184, -37, -11], [136, -38, -2]],
  franky: ["#03baca", [225, -63, 3], [111, -3, -14]],
  brook: ["#9e83cc", [205, -53, -10], [150, -18, -4]],
  jinbe: ["#2e9cc0", [225, -52, 0], [112, -5, 0]],
  zeus: ["#89a6eb", [110, -5, 2], [101, -1, -10]],
};

export function portraitStyles(name: string) {
  const crop = crops[getFolderName(name)];
  if (!crop) return;
  const [tone, [width, left, top], [attackWidth, attackLeft, attackTop]] = crop;
  return {
    "--tone": tone,
    "--width": width + "%",
    "--left": left + "%",
    "--top": top + "%",
    "--attack-width": attackWidth + "%",
    "--attack-left": attackLeft + "%",
    "--attack-top": attackTop + "%",
  } as CSSProperties;
}
