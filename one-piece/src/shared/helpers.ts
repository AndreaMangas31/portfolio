const mugiwarasMap: Record<string, string> = {
  luffy: "luffy",
  zoro: "zoro",
  nami: "nami",
  usopp: "usopp",
  sanji: "sanji",
  chopper: "chopper",
  robin: "robin",
  franky: "franky",
  brook: "brook",
  jinbe: "jinbe",
  zeus: "zeus",
};

export type CharacterPose = "idle" | "attack";

export function getFolderName(apiName: string): string {
  const lowerCaseName = apiName.toLowerCase();
  for (const key of Object.keys(mugiwarasMap)) {
    if (lowerCaseName.includes(key)) {
      return mugiwarasMap[key];
    }
  }
  return "";
}

export function getCharacterArtPath(
  apiName: string,
  pose: CharacterPose
): string | null {
  const folder = getFolderName(apiName);
  if (!folder) return null;
  const filePose = pose === "idle" ? "iddle" : "attack";
  return `/images/characters/${folder}/${folder}-${filePose}.png`;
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

export function formatBounty(bounty: string | null) {
  if (!bounty) return "No bounty";
  const digits = bounty.replace(/[.,\s]/g, "");
  return /^\d+$/.test(digits)
    ? Number(digits).toLocaleString("en-US") + " berries"
    : bounty;
}
export const boatName = (name: string) =>
  name === "Vogue Merry" ? "Going Merry" : name;
