import { comic, pageWidth } from "../../../ui/styles";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { STRAW_HAT_CREW_ID } from "../../../api/interfaces";
import { useGetCharactersByCrew } from "../hooks/useGetCharactersByCrew";
import { CharacterCard } from "../../../ui/cards/CharacterCard";
import { EmptyState } from "../../../ui/states/emptyState";
import { ErrorState } from "../../../ui/states/errorState";
import { LoadingState } from "../../../ui/states/loadingState";

export const CharacterCardSection = () => {
  const {
    data: members,
    isLoading,
    error,
  } = useGetCharactersByCrew(STRAW_HAT_CREW_ID);
  const [ref, carousel] = useEmblaCarousel({
    align: "start",
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  return (
    <section
      id="crew"
      className={`${pageWidth} flex flex-col gap-3 pt-9 lg:pt-12`}
      aria-labelledby="crew-title"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="crew-title"
          className={`${comic} flex items-center gap-2 leading-none text-[clamp(1.45rem,6.6vw,2.1rem)] sm:gap-4 lg:text-[clamp(2.4rem,3.55vw,3.8rem)]`}
        >
          <img src="/images/hat.svg" alt="" className="w-[1.35em]" />
          Straw Hat Crew
        </h2>
        <div className="flex items-center gap-5">
          <Link
            to={"/crew/" + STRAW_HAT_CREW_ID}
            className="hidden border-b-2 border-ink font-bold hover:text-customRed-700 sm:block"
          >
            View crew
          </Link>
          {members?.length ? (
            <div className="flex gap-2">
              {[ChevronLeft, ChevronRight].map((Icon, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    i ? carousel?.scrollNext() : carousel?.scrollPrev()
                  }
                  className="grid size-9 place-items-center rounded-full border border-ink hover:bg-ink hover:text-white sm:size-10"
                  aria-label={i ? "Next crew members" : "Previous crew members"}
                >
                  <Icon size={20} aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      {isLoading && <LoadingState label="Loading the crew..." />}
      {error ? <ErrorState error={error} compact /> : null}
      {!isLoading && !error && !members?.length && (
        <EmptyState message="No crew members found." />
      )}
      {members?.length ? (
        <div ref={ref} className="overflow-hidden">
          <div className="-ml-3 flex touch-pan-y sm:-ml-5">
            {members.map((character) => (
              <div
                key={character.id}
                className="min-w-0 shrink-0 basis-1/2 pl-3 sm:basis-1/3 sm:pl-5 md:basis-1/4 xl:basis-1/5"
              >
                <CharacterCard character={character} />
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
};
