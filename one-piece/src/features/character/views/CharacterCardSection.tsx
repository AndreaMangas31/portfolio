import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { STRAW_HAT_CREW_ID } from "../../../api/interfaces";
import { useGetCharactersByCrew } from "../hooks/useGetCharactersByCrew";
import { CharacterCard } from "../../../ui/cards/CharacterCard";
import { EmptyState } from "../../../ui/states/emptyState";
import { ErrorState } from "../../../ui/states/errorState";
import { LoadingState } from "../../../ui/states/loadingState";

export const CharacterCardSection = () => {
  const {
    data: mugiwaraCharacters,
    isLoading,
    error,
  } = useGetCharactersByCrew(STRAW_HAT_CREW_ID);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      if (emblaApi.scrollProgress() > 0.02) setShowHint(false);
    };
    emblaApi.on("select", onSelect);
    emblaApi.on("scroll", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("scroll", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="crew"
      className="relative px-4 sm:px-8 lg:px-16 py-16 bg-oceanBlue-700"
    >
      <div className="flex items-end justify-between gap-4 mb-8">
        <h2 className="text-white text-3xl uppercase font-bold">
          Mugiwara Crew
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            className="px-3 py-2 rounded-lg bg-oceanBlue-800 text-white border border-white/20 hover:bg-oceanBlue-600"
            aria-label="Previous crew members"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="px-3 py-2 rounded-lg bg-oceanBlue-800 text-white border border-white/20 hover:bg-oceanBlue-600"
            aria-label="Next crew members"
          >
            ›
          </button>
        </div>
      </div>

      {isLoading && <LoadingState label="Loading the crew..." />}
      {error ? <ErrorState error={error} compact /> : null}
      {!isLoading && !error && !mugiwaraCharacters?.length && (
        <EmptyState message="No crew members found." />
      )}

      {mugiwaraCharacters && mugiwaraCharacters.length > 0 && (
        <div className="relative">
          <div className="overflow-hidden crew-scroll pt-40" ref={emblaRef}>
            <div className="flex gap-4 items-end pb-8">
              {mugiwaraCharacters.map((character) => (
                <div className="flex-[0_0_18rem]" key={character.id}>
                  <CharacterCard character={character} />
                </div>
              ))}
            </div>
          </div>
          {showHint && (
            <p className="absolute bottom-0 right-4 text-white font-semibold pointer-events-none">
              Scroll to see more &gt; &gt;
            </p>
          )}
        </div>
      )}
    </section>
  );
};
