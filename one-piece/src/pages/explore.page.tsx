import { useEffect, useState } from "react";
import { FRUIT_TYPES } from "../api/interfaces";
import { useSearchCharacters } from "../features/character/hooks/useSearchCharacters";
import { useGetYonkoCrews } from "../features/crew/hooks/useGetYonkoCrews";
import { useGetFruitsByType } from "../features/fruit/hooks/useGetFruitsByType";
import { useInfiniteSlice } from "../features/fruit/hooks/useInfiniteSlice";
import { CharacterCard } from "../ui/cards/CharacterCard";
import { CrewCard } from "../ui/cards/CrewCard";
import { FruitCard } from "../ui/cards/FruitCard";
import { InfiniteScrollSentinel } from "../ui/infiniteScrollSentinel";
import { EmptyState } from "../ui/states/emptyState";
import { ErrorState } from "../ui/states/errorState";
import { LoadingState } from "../ui/states/loadingState";

export const ExplorePage = () => {
  const [query, setQuery] = useState("");
  const [fruitType, setFruitType] = useState<string>(FRUIT_TYPES[0]);
  const debouncedQuery = useDebouncedValue(query, 350);

  const {
    data: characters,
    isLoading: searching,
    isFetching,
    error: searchError,
  } = useSearchCharacters(debouncedQuery);
  const {
    data: yonkoCrews,
    isLoading: loadingCrews,
    error: crewsError,
  } = useGetYonkoCrews();
  const {
    data: fruits,
    isLoading: loadingFruits,
    error: fruitsError,
  } = useGetFruitsByType(fruitType);
  const { visibleItems, hasMore, loadMore, visibleCount, total } =
    useInfiniteSlice(fruits, fruitType);

  const isSearchActive = debouncedQuery.trim().length >= 2;
  const showSearchEmpty =
    isSearchActive &&
    !searching &&
    !isFetching &&
    !searchError &&
    (characters?.length ?? 0) === 0;

  return (
    <div className="min-h-screen bg-oceanBlue-700 text-white px-4 sm:px-8 lg:px-16 py-12">
      <h1 className="text-4xl font-extrabold uppercase mb-2">Explore</h1>
      <p className="text-white/80 mb-10 max-w-2xl">
        Search the Grand Line for characters, Yonko crews, and Devil Fruits.
      </p>

      <section className="mb-16">
        <h2 className="text-2xl font-bold uppercase mb-4">Characters</h2>
        <label className="block mb-6">
          <span className="sr-only">Search characters by name</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name (e.g. Luffy)"
            className="w-full max-w-xl rounded-lg px-4 py-3 text-oceanBlue-900 placeholder:text-oceanBlue-400"
          />
        </label>
        {!isSearchActive && (
          <p className="text-white/70">Type at least two letters to search.</p>
        )}
        {isSearchActive && (searching || isFetching) && (
          <LoadingState label="Searching characters..." />
        )}
        {searchError ? <ErrorState error={searchError} compact /> : null}
        {showSearchEmpty && (
          <EmptyState message="No characters match that name." />
        )}
        {characters && characters.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                variant="grid"
              />
            ))}
          </div>
        )}
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold uppercase mb-6">Yonko Crews</h2>
        {loadingCrews && <LoadingState label="Loading Yonko crews..." />}
        {crewsError ? <ErrorState error={crewsError} compact /> : null}
        {!loadingCrews && !crewsError && !yonkoCrews?.length && (
          <EmptyState message="No Yonko crews found." />
        )}
        {yonkoCrews && yonkoCrews.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {yonkoCrews.map((crew) => (
              <CrewCard key={crew.id} crew={crew} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold uppercase mb-4">Devil Fruits</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {FRUIT_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFruitType(type)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                fruitType === type
                  ? "bg-white text-oceanBlue-800 border-white"
                  : "bg-transparent text-white border-white/40 hover:border-white"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        {loadingFruits && <LoadingState label="Loading Devil Fruits..." />}
        {fruitsError ? <ErrorState error={fruitsError} compact /> : null}
        {!loadingFruits && !fruitsError && !fruits?.length && (
          <EmptyState message="No fruits found for this type." />
        )}
        {fruits && fruits.length > 0 && (
          <>
            <p className="text-white/70 mb-4">
              Showing {visibleCount} of {total}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleItems.map((fruit) => (
                <FruitCard key={fruit.id} fruit={fruit} />
              ))}
              <InfiniteScrollSentinel
                hasMore={hasMore}
                onLoadMore={loadMore}
                loadedCount={visibleCount}
              />
            </div>
          </>
        )}
      </section>
    </div>
  );
};

const useDebouncedValue = (value: string, delay: number) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handle = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(handle);
  }, [value, delay]);

  return debounced;
};
