import { useQuery } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import {
  STRAW_HAT_CREW_ID,
  type Boat,
  type Character,
  type Crew,
  type Fruit,
} from "../../../api/interfaces";
import { boatName } from "../../../shared/helpers";
import { useGetFruits } from "../../fruit/hooks/useGetFruits";

export const sections = {
  all: "Explore",
  characters: "Characters",
  crews: "Crews",
  fruits: "Devil Fruits",
  ships: "Ships",
  saved: "Bookmarks",
};
export type Section = keyof typeof sections;
function isSection(value: string): value is Section {
  return Object.prototype.hasOwnProperty.call(sections, value);
}

export function parseSection(value: string | null): Section {
  return value !== null && isSection(value) ? value : "all";
}

export type Entry =
  | { kind: "characters"; item: Character }
  | { kind: "crews"; item: Crew }
  | { kind: "fruits"; item: Fruit }
  | { kind: "ships"; item: Boat };

export function entryPath({ kind, item }: Entry) {
  return "/" + kind.slice(0, -1) + "/" + item.id;
}
export function normalize(value: string) {
  return value
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}
export function matches({ kind, item }: Entry, term: string) {
  return (
    (kind === "crews" &&
      item.id === STRAW_HAT_CREW_ID &&
      "strawhatcrew".includes(term)) ||
    (kind === "ships" && normalize(boatName(item.name)).includes(term)) ||
    normalize(item.name).includes(term) ||
    ("roman_name" in item && normalize(item.roman_name ?? "").includes(term))
  );
}

interface CatalogResult {
  entries: Entry[];
  loading: boolean;
  error: Error | null;
}

export function useCatalog(section: Section): CatalogResult {
  const all = section === "all" || section === "saved";
  const characters = useQuery<Character[], Error>(
    ["characters", "all"],
    () => getList<Character>(apiRoute.characters.all),
    { enabled: all || section === "characters" }
  );
  const crews = useQuery<Crew[], Error>(
    ["crews", "all"],
    () => getList<Crew>(apiRoute.crews.all),
    { enabled: all || section === "crews" }
  );
  const fruits = useGetFruits(all || section === "fruits");
  const ships = useQuery<Boat[], Error>(
    ["boats", "all"],
    () => getList<Boat>(apiRoute.boats.all),
    { enabled: all || section === "ships" }
  );
  const queries = { characters, crews, fruits, ships };
  const active = all ? Object.values(queries) : [queries[section]];
  const entries: Entry[] = [];

  if (all || section === "characters") {
    for (const item of characters.data ?? [])
      entries.push({ kind: "characters", item });
  }
  if (all || section === "crews") {
    for (const item of crews.data ?? []) entries.push({ kind: "crews", item });
  }
  if (all || section === "fruits") {
    for (const item of fruits.data ?? [])
      entries.push({ kind: "fruits", item });
  }
  if (all || section === "ships") {
    for (const item of ships.data ?? []) entries.push({ kind: "ships", item });
  }

  return {
    entries,
    loading: active.some((query) => query.isLoading),
    error: active.find((query) => query.error)?.error ?? null,
  };
}
