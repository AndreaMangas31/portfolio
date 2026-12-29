import { action, comic, pageWidth } from "../../../ui/styles";
import { Ship } from "lucide-react";
import { Link } from "react-router-dom";
import { STRAW_HAT_CREW_ID } from "../../../api/interfaces";
import { useGetBoatsByCrew } from "../hooks/useGetBoatsByCrew";
import { boatName } from "../../../shared/helpers";
import { EmptyState } from "../../../ui/states/emptyState";
import { ErrorState } from "../../../ui/states/errorState";
import { LoadingState } from "../../../ui/states/loadingState";

export const BoatSection = () => {
  const {
    data: boats,
    isLoading,
    error,
  } = useGetBoatsByCrew(STRAW_HAT_CREW_ID);
  const boat = boats?.[0];
  return (
    <section className={`${pageWidth} pb-16`}>
      {isLoading && <LoadingState label="Loading the ship..." />}
      {error ? <ErrorState error={error} compact /> : null}
      {!isLoading && !error && !boat && (
        <EmptyState message="No ship found for this crew." />
      )}
      {boat && (
        <div className="overflow-hidden rounded-2xl bg-ink bg-[url(/images/background.webp)] bg-cover bg-[position:76%_center]">
          <div className="flex flex-col items-start gap-6 bg-gradient-to-t from-ink via-ink/80 p-7 pt-48 text-white sm:bg-gradient-to-r sm:p-[6%]">
            <h2 className={`${comic} text-4xl sm:text-5xl`}>
              {boatName(boat.name)}
            </h2>
            <p className="max-w-md text-lg">
              {boat.description ||
                (boat.id === 1
                  ? "From the East Blue to the skies above Jaya, the Straw Hats’ first ship carried them farther than anyone imagined."
                  : boat.roman_name)}
            </p>
            <Link className={action} to={"/ship/" + boat.id}>
              <Ship />
              Meet the ship
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};
