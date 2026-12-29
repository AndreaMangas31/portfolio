import { comic, pageWidth } from "../ui/styles";
import { Link, useParams } from "react-router-dom";
import { BookmarkButton } from "../features/bookmarks/components/Bookmarks";
import { useGetCharacterById } from "../features/character/hooks/useGetCharacterById";
import { useGetHakisByCharacter } from "../features/haki/hooks/useGetHakisByCharacter";
import { CharacterArt } from "../ui/media/CharacterArt";
import { FruitCard } from "../ui/cards/FruitCard";
import { CrewCard } from "../ui/cards/CrewCard";
import { ErrorState } from "../ui/states/errorState";
import { PageLoadingState } from "../ui/states/loadingState";
import { characterName, displayValue, formatBounty } from "../shared/helpers";

export const CharacterDetailPage = () => {
  const { id } = useParams();
  const { data: character, isLoading, error } = useGetCharacterById(id);
  const {
    data: hakis,
    isLoading: loadingHaki,
    error: hakiError,
  } = useGetHakisByCharacter(character?.id);
  if (isLoading) return <PageLoadingState />;
  if (error || !character)
    return (
      <ErrorState
        error={error ?? new Error("This character could not be found.")}
      />
    );
  const facts: [label: string, value: string | null | undefined][] = [
    ["Role", character.job],
    ["Age", character.age?.replace(/ ans?$/, "")],
    ["Height", character.size],
    ["Birthday", character.birthday],
    ["Status", character.status],
    ["Bounty", formatBounty(character.bounty)],
  ];
  return (
    <article className={`${pageWidth} space-y-8 py-10`}>
      <Link to="/explore?tab=characters" className="font-bold underline">
        Back to characters
      </Link>
      <div className="grid items-center gap-8 md:grid-cols-[36%_1fr]">
        <div className="overflow-hidden rounded-2xl bg-orange-100">
          <CharacterArt
            name={character.name}
            pose="attack"
            className="h-[clamp(280px,34vw,520px)] w-full object-contain p-4"
          />
        </div>
        <div className="space-y-6">
          <h1 className={`${comic} text-5xl lg:text-7xl`}>
            {characterName(character.name)}
          </h1>
          <dl className="flex flex-wrap gap-x-8 gap-y-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate-600">{label}</dt>
                <dd className="font-bold">{displayValue(value)}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-1">
            <h2 className="text-sm text-slate-600">Haki</h2>
            {loadingHaki ? (
              "Loading…"
            ) : hakiError ? (
              "Haki data unavailable"
            ) : hakis?.length ? (
              <ul className="font-bold">
                {hakis.map((haki) => (
                  <li key={haki.id}>
                    {haki.name} · {haki.awaken ? "Awakened" : "Not awakened"}
                  </li>
                ))}
              </ul>
            ) : (
              "None recorded"
            )}
          </div>
          <BookmarkButton id={`characters/${character.id}`} />
        </div>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <section className="grid gap-4">
          <h2 className={`${comic} text-3xl`}>Crew</h2>
          {character.crew ? (
            <CrewCard crew={character.crew} />
          ) : (
            <p>None recorded</p>
          )}
        </section>
        <section className="grid gap-4">
          <h2 className={`${comic} text-3xl`}>Devil Fruit</h2>
          {character.fruit ? (
            <FruitCard fruit={character.fruit} />
          ) : (
            <p>None recorded</p>
          )}
        </section>
      </div>
    </article>
  );
};
