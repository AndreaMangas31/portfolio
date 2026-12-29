export function normalize(value: string) {
  return value
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const portraitFolders = [
  "luffy",
  "zoro",
  "nami",
  "usopp",
  "sanji",
  "chopper",
  "robin",
  "franky",
  "brook",
  "jinbe",
  "zeus",
] as const;

export type PortraitFolder = (typeof portraitFolders)[number];
export type CharacterPose = "idle" | "attack";

export function getFolderName(apiName: string): PortraitFolder | undefined {
  const name = apiName.toLowerCase();
  return portraitFolders.find((folder) => name.includes(folder));
}

export function getCharacterArtPath(
  apiName: string,
  pose: CharacterPose
): string | null {
  const folder = getFolderName(apiName);
  if (!folder) return null;
  const filePose = pose === "idle" ? "iddle" : "attack";
  return `/images/characters/${folder}/${folder}-${filePose}.webp`;
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function displayValue(value: string | null | undefined): string {
  return value && value.trim() ? value : "Unknown";
}

export function isYonkoCrew(flag: boolean | string | undefined): boolean {
  return flag === true || flag === "true";
}

export const characterName = (name: string) =>
  name
    .replace(/^Monkey D Luffy$/, "Monkey D. Luffy")
    .replace("Tony-Tony", "Tony Tony");

export function formatBounty(bounty: string | null | undefined) {
  if (!bounty) return "No bounty";
  const digits = bounty.replace(/[.,\s]/g, "");
  return /^\d+$/.test(digits)
    ? Number(digits).toLocaleString("en-US") + " berries"
    : bounty;
}
export const boatName = (name: string) =>
  name === "Vogue Merry" ? "Going Merry" : name;
