import { normalize } from "../../shared/helpers";
import { columns, portraits, sheets } from "./portraits";

const baseUrl =
  "https://hlryizauzapedkefdviw.supabase.co/storage/v1/object/public/characters/";
const byName = new Map(
  portraits.map(([key, file], index) => [key, { file, index }])
);

export function portraitUrl(name: string): string | undefined {
  const match = byName.get(normalize(name));
  return match && baseUrl + match.file;
}

export function thumbnailTile(name: string) {
  const match = byName.get(normalize(name));
  if (!match) return;
  const cell = match.index % (columns * columns);
  const src = sheets[Math.floor(match.index / (columns * columns))];
  if (!src) return;
  return {
    src,
    style: {
      width: columns * 100 + "%",
      left: -(cell % columns) * 100 + "%",
      top: -Math.floor(cell / columns) * 100 + "%",
    },
  };
}
