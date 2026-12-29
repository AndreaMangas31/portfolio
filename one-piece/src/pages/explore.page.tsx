import { comic, pageWidth } from "../ui/styles";
import { Search } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  FRUIT_TYPES,
  type FruitType,
  STRAW_HAT_CREW_ID,
} from "../api/interfaces";
import { useBookmarks } from "../features/bookmarks/components/Bookmarks";
import {
  entryPath,
  matches,
  parseSection,
  Section,
  sections,
  useCatalog,
  Entry,
} from "../features/catalog/hooks/useCatalog";
import { ResultLink } from "../features/catalog/components/ResultLink";
import { useInfiniteSlice } from "../features/fruit/hooks/useInfiniteSlice";
import { isYonkoCrew, normalize } from "../shared/helpers";
import { CharacterCard } from "../ui/cards/CharacterCard";
import { FruitCard } from "../ui/cards/FruitCard";
import { CrewCard } from "../ui/cards/CrewCard";
import { InfiniteScrollSentinel } from "../ui/infiniteScrollSentinel";
import { EmptyState } from "../ui/states/emptyState";
import { ErrorState } from "../ui/states/errorState";
import { LoadingState } from "../ui/states/loadingState";

type CatalogFilter =
  | "All"
  | "Straw Hats"
  | "Captains"
  | "Devil Fruit users"
  | "Yonko crews"
  | FruitType;

const filters: Partial<Record<Section, CatalogFilter[]>> = {
  characters: ["All", "Straw Hats", "Captains", "Devil Fruit users"],
  crews: ["All", "Yonko crews"],
  fruits: ["All", ...FRUIT_TYPES],
};

function included(entry: Entry, filter: CatalogFilter) {
  if (filter === "All") return true;
  switch (entry.kind) {
    case "fruits":
      return entry.item.type === filter;
    case "crews":
      return isYonkoCrew(entry.item.is_yonko);
    case "characters":
      return filter === "Straw Hats"
        ? entry.item.crew?.id === STRAW_HAT_CREW_ID
        : filter === "Captains"
          ? entry.item.job === "Captain"
          : Boolean(entry.item.fruit);
    default:
      return true;
  }
}

export const ExplorePage = () => {
  const [params] = useSearchParams();
  const section = parseSection(params.get("tab"));
  return <Catalog key={section} section={section} />;
};

function Catalog({ section }: { section: Section }) {
  const { entries, loading, error } = useCatalog(section);
  const { saved } = useBookmarks();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CatalogFilter>("All");
  const term = normalize(query);
  const results = entries.filter(
    (entry) =>
      (section !== "saved" ||
        saved.includes(`${entry.kind}/${entry.item.id}`)) &&
      included(entry, filter) &&
      matches(entry, term)
  );
  const { visibleItems, hasMore, loadMore, visibleCount } = useInfiniteSlice(
    results,
    filter + ":" + term
  );
  const isStrawHat = (entry: Entry) =>
    entry.kind === "characters" && entry.item.crew?.id === STRAW_HAT_CREW_ID;
  const crew = visibleItems.filter(isStrawHat);
  const rest = visibleItems.filter((entry) => !isStrawHat(entry));
  return (
    <div className={`${pageWidth} space-y-6 py-10`}>
      <h1 className={`${comic} text-5xl lg:text-7xl`}>
        {section === "all" ? "Explore the Grand Line" : sections[section]}
      </h1>
      {section === "all" && (
        <div className="flex flex-wrap gap-2">
          {(["characters", "crews", "fruits", "ships"] as const).map((key) => (
            <Link
              className="rounded-full border border-ink px-4 py-2 font-bold hover:bg-ink hover:text-white"
              key={key}
              to={"/explore?tab=" + key}
            >
              {sections[key]}
            </Link>
          ))}
        </div>
      )}
      <label className="flex max-w-2xl items-center gap-3 rounded-xl border border-ink/20 bg-white px-5 py-4 focus-within:ring-2 focus-within:ring-oceanBlue-600">
        <Search aria-hidden="true" />
        <input
          type="search"
          className="min-w-0 flex-1 outline-none focus-visible:outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={"Search " + sections[section]}
          placeholder="Search by name…"
        />
      </label>
      {filters[section] && (
        <div className="flex flex-wrap gap-2">
          {filters[section].map((option) => (
            <button
              type="button"
              className="rounded-full border border-ink/50 px-4 py-2 text-sm font-bold hover:border-ink aria-pressed:bg-ink aria-pressed:text-white"
              key={option}
              aria-pressed={option === filter}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      {loading && <LoadingState label="Loading the catalog…" />}
      {error ? <ErrorState error={error} compact /> : null}
      {!loading && !error && !results.length && (
        <EmptyState
          message={
            section === "saved" && !saved.length
              ? "Open a profile and use Bookmark to save it here."
              : "No results found. Try a different name or filter."
          }
        />
      )}
      {!loading && results.length > 0 && (
        <p aria-live="polite" className="text-sm font-bold">
          Showing {visibleItems.length} of {results.length}
        </p>
      )}
      {crew.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 xl:grid-cols-5">
          {crew.map(
            (entry) =>
              entry.kind === "characters" && (
                <CharacterCard key={entry.item.id} character={entry.item} />
              )
          )}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((entry) => {
          const key = entryPath(entry);
          if (entry.kind === "fruits")
            return <FruitCard key={key} fruit={entry.item} />;
          if (entry.kind === "crews")
            return <CrewCard key={key} crew={entry.item} />;
          return <ResultLink key={key} entry={entry} />;
        })}
        {!loading && (
          <InfiniteScrollSentinel
            hasMore={hasMore}
            onLoadMore={loadMore}
            loadedCount={visibleCount}
          />
        )}
      </div>
    </div>
  );
}
