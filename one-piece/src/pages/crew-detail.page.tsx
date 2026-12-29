import { comic, pageWidth } from "../ui/styles";
import { Link, useParams } from "react-router-dom";
import { BookmarkButton } from "../features/bookmarks/components/Bookmarks";
import { ResultLink } from "../features/catalog/components/ResultLink";
import { useGetCharactersByCrew } from "../features/character/hooks/useGetCharactersByCrew";
import { useGetBoatsByCrew } from "../features/crew/hooks/useGetBoatsByCrew";
import { useGetCrewById } from "../features/crew/hooks/useGetCrewById";
import { CharacterCard } from "../ui/cards/CharacterCard";
import { EmptyState } from "../ui/states/emptyState";
import { ErrorState } from "../ui/states/errorState";
import { LoadingState, PageLoadingState } from "../ui/states/loadingState";
import { displayValue, isYonkoCrew, formatBounty } from "../shared/helpers";

export const CrewDetailPage = () => {
  const { id } = useParams();
  const { data: crew, isLoading, error } = useGetCrewById(id);
  const members = useGetCharactersByCrew(id);
  const boats = useGetBoatsByCrew(id);
  if (isLoading) return <PageLoadingState />;
  if (error || !crew)
    return (
      <ErrorState error={error ?? new Error("This crew could not be found.")} />
    );
  return (
    <article className={`${pageWidth} space-y-10 py-10`}>
      <Link to="/explore?tab=crews" className="font-bold underline">
        Back to crews
      </Link>
      <header className="space-y-5">
        <h1 className={`${comic} text-5xl lg:text-7xl`}>{crew.name}</h1>
        <p>
          {crew.roman_name}
          {isYonkoCrew(crew.is_yonko) && " · Yonko Crew"}
        </p>
        {crew.description && <p>{crew.description}</p>}
        <dl className="flex flex-wrap gap-6">
          <div>
            <dt>Status</dt>
            <dd className="font-bold">{displayValue(crew.status)}</dd>
          </div>
          <div>
            <dt>Members</dt>
            <dd className="font-bold">{displayValue(crew.number)}</dd>
          </div>
          <div>
            <dt>Total bounty</dt>
            <dd className="font-bold">{formatBounty(crew.total_prime)}</dd>
          </div>
        </dl>
        <BookmarkButton id={`crews/${crew.id}`} />
      </header>
      <section className="grid gap-5">
        <h2 className={`${comic} text-4xl`}>Members</h2>
        {members.isLoading ? (
          <LoadingState label="Loading members…" />
        ) : members.error ? (
          <ErrorState compact error={members.error} />
        ) : !members.data?.length ? (
          <EmptyState message="No members found." />
        ) : (
          <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {members.data.map((character) => (
              <CharacterCard character={character} key={character.id} />
            ))}
          </div>
        )}
      </section>
      <section className="grid gap-5">
        <h2 className={`${comic} text-4xl`}>Ships</h2>
        {boats.isLoading ? (
          <LoadingState label="Loading ships…" />
        ) : boats.error ? (
          <ErrorState compact error={boats.error} />
        ) : !boats.data?.length ? (
          <EmptyState message="No ships recorded for this crew." />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boats.data.map((item) => (
              <ResultLink entry={{ kind: "ships", item }} key={item.id} />
            ))}
          </div>
        )}
      </section>
    </article>
  );
};
