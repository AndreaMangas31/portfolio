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

export function useCatalog(section: Section) {
  const all = section === "all" || section === "saved";
  const characters = useQuery(
    ["characters", "all"],
    () => getList<Character>(apiRoute.characters.all),
    { enabled: all || section === "characters" }
  );
  const crews = useQuery(
    ["crews", "all"],
    () => getList<Crew>(apiRoute.crews.all),
    { enabled: all || section === "crews" }
  );
  const fruits = useGetFruits(all || section === "fruits");
  const ships = useQuery(
    ["boats", "all"],
    () => getList<Boat>(apiRoute.boats.all),
    { enabled: all || section === "ships" }
  );
  const queries = { characters, crews, fruits, ships };
  const entries: Entry[] = [];
  const errors: unknown[] = [];
  let loading = false;
  for (const kind of Object.keys(queries) as (keyof typeof queries)[]) {
    if (!all && section !== kind) continue;
    const query = queries[kind];
    if (query.error) errors.push(query.error);
    loading ||= query.isLoading;
    for (const item of query.data ?? []) entries.push({ kind, item } as Entry);
  }
  return { entries, loading, error: errors[0] };
}
