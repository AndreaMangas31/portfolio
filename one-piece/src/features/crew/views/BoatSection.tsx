import { STRAW_HAT_CREW_ID } from "../../../api/interfaces";
import { useGetBoatsByCrew } from "../hooks/useGetBoatsByCrew";
import { displayValue } from "../../../shared/helpers";
import { EmptyState } from "../../../ui/states/emptyState";
import { ErrorState } from "../../../ui/states/errorState";
import { LoadingState } from "../../../ui/states/loadingState";

export const BoatSection = () => {
  const { data: boats, isLoading, error } = useGetBoatsByCrew(STRAW_HAT_CREW_ID);
  const boat = boats?.[0];

  return (
    <section className="bg-oceanBlue-800 px-4 sm:px-8 lg:px-16 py-16 text-white">
      <h2 className="text-3xl uppercase font-bold mb-8">The Ship</h2>
      {isLoading && <LoadingState label="Loading the ship..." />}
      {error ? <ErrorState error={error} compact /> : null}
      {!isLoading && !error && !boat && (
        <EmptyState message="No ship found for this crew." />
      )}
      {boat && (
        <div className="max-w-3xl rounded-xl bg-oceanBlue-900/60 border border-white/10 p-8">
          <h3 className="text-2xl font-bold">{boat.name}</h3>
          {boat.roman_name && (
            <p className="text-white/70 mt-1">{boat.roman_name}</p>
          )}
          <p className="mt-4 text-lg">
            <span className="font-semibold">Type:</span>{" "}
            {displayValue(boat.type)}
          </p>
          {boat.description && (
            <p className="mt-4 text-white/90 leading-relaxed">
              {boat.description}
            </p>
          )}
        </div>
      )}
    </section>
  );
};
