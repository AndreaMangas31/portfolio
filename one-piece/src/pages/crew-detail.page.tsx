import { Link, useParams } from "react-router-dom";
import { useGetCharactersByCrew } from "../features/character/hooks/useGetCharactersByCrew";
import { useGetBoatsByCrew } from "../features/crew/hooks/useGetBoatsByCrew";
import { useGetCrewById } from "../features/crew/hooks/useGetCrewById";
import { CharacterCard } from "../ui/cards/CharacterCard";
import { EmptyState } from "../ui/states/emptyState";
import { ErrorState } from "../ui/states/errorState";
import { LoadingState, PageLoadingState } from "../ui/states/loadingState";
import { displayValue, isYonkoCrew } from "../shared/helpers";

export const CrewDetailPage = () => {
  const { id } = useParams();
  const { data: crew, isLoading, error } = useGetCrewById(id);
  const { data: members, isLoading: loadingMembers } =
    useGetCharactersByCrew(id);
  const { data: boats, isLoading: loadingBoats } = useGetBoatsByCrew(id);

  if (isLoading) return <PageLoadingState />;
  if (error) return <ErrorState error={error} />;
  if (!crew) {
    return <ErrorState error={new Error("This crew could not be found.")} />;
  }

  const boat = boats?.[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-oceanBlue-900 to-oceanBlue-700 text-white px-4 sm:px-8 lg:px-16 py-12">
      <Link
        to="/explore"
        className="inline-flex mb-8 px-4 py-2 rounded-lg bg-oceanBlue-800/80 border border-white/20 hover:bg-oceanBlue-700"
      >
        ← Back to Explore
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h1 className="text-4xl font-extrabold">{crew.name}</h1>
          {isYonkoCrew(crew.is_yonko) && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-customRed-500">
              Yonko Crew
            </span>
          )}
        </div>
        <p className="text-white/80 text-lg">{crew.roman_name}</p>
        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
          <div>
            <dt className="text-sm text-white/70">Status</dt>
            <dd className="text-lg">{displayValue(crew.status)}</dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Members</dt>
            <dd className="text-lg">{displayValue(crew.number)}</dd>
          </div>
          <div>
            <dt className="text-sm text-white/70">Total bounty</dt>
            <dd className="text-lg">{displayValue(crew.total_prime)}</dd>
          </div>
        </dl>
        {crew.description && (
          <p className="mt-6 max-w-3xl text-white/90 leading-relaxed">
            {crew.description}
          </p>
        )}
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-bold uppercase mb-4">Ship</h2>
        {loadingBoats && <LoadingState label="Loading ship..." />}
        {!loadingBoats && !boat && (
          <EmptyState message="No ship recorded for this crew." />
        )}
        {boat && (
          <div className="max-w-2xl rounded-xl bg-oceanBlue-900/60 border border-white/10 p-6">
            <h3 className="text-xl font-bold">{boat.name}</h3>
            {boat.roman_name && (
              <p className="text-white/70">{boat.roman_name}</p>
            )}
            <p className="mt-2">Type: {displayValue(boat.type)}</p>
            {boat.description && (
              <p className="mt-3 text-white/90 leading-relaxed">
                {boat.description}
              </p>
            )}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold uppercase mb-6">Members</h2>
        {loadingMembers && <LoadingState label="Loading members..." />}
        {!loadingMembers && !members?.length && (
          <EmptyState message="No members found." />
        )}
        {members && members.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {members.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                variant="grid"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
