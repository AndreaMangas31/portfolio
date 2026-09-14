import { Link, useParams } from "react-router-dom";
import { useGetCharacterById } from "../features/character/hooks/useGetCharacterById";
import { useGetHakisByCharacter } from "../features/haki/hooks/useGetHakisByCharacter";
import { CharacterArt } from "../ui/media/CharacterArt";
import { FruitArt } from "../ui/media/FruitArt";
import { ErrorState } from "../ui/states/errorState";
import { PageLoadingState } from "../ui/states/loadingState";
import { displayValue, isYonkoCrew } from "../shared/helpers";

export const CharacterDetailPage = () => {
  const { id } = useParams();
  const { data: character, isLoading, error } = useGetCharacterById(id);
  const { data: hakis } = useGetHakisByCharacter(character?.id);

  if (isLoading) return <PageLoadingState />;
  if (error) return <ErrorState error={error} />;
  if (!character) {
    return (
      <ErrorState error={new Error("This character could not be found.")} />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-oceanBlue-900 to-oceanBlue-700">
      <Link
        to="/"
        className="fixed top-24 left-6 z-40 flex items-center gap-2 px-4 py-2 text-white
          bg-oceanBlue-800/80 hover:bg-oceanBlue-700 rounded-lg backdrop-blur-sm
          transform transition-all duration-300 hover:scale-105 hover:shadow-lg
          border border-white/20"
      >
        ← Return
      </Link>
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative rounded-lg overflow-hidden mb-8 min-h-[40vh] flex items-end">
          <div className="absolute inset-0 bg-black/20 z-10" />
          <div className="flex w-full justify-end relative z-0">
            <CharacterArt
              name={character.name}
              pose="attack"
              alt={`${character.name} pose`}
              className="w-[55%] sm:w-[40%] max-h-[50vh] object-contain object-bottom"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 z-20 p-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
              {character.name}
            </h1>
            <p className="text-xl text-white/90">
              {displayValue(character.job)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          <section className="flex flex-col gap-4 bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-oceanBlue-800">
              Basic Information
            </h2>
            <InfoItem label="Size" value={character.size} />
            <InfoItem label="Age" value={character.age} />
            <InfoItem label="Birthday" value={character.birthday} />
            <InfoItem label="Bounty" value={character.bounty} />
            <InfoItem label="Status" value={character.status} />
          </section>

          <section className="flex flex-col gap-4 bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-oceanBlue-800">
              Crew Details
            </h2>
            {character.crew ? (
              <div className="space-y-4">
                <InfoItem label="Crew Name" value={character.crew.name} />
                <InfoItem label="Position" value={character.job} />
                <InfoItem
                  label="Roman name"
                  value={character.crew.roman_name}
                />
                {character.crew.description && (
                  <div className="mt-4">
                    <h3 className="text-oceanBlue-600/80 text-sm mb-2">
                      Description
                    </h3>
                    <p className="text-oceanBlue-800 leading-relaxed">
                      {character.crew.description}
                    </p>
                  </div>
                )}
                {isYonkoCrew(character.crew.is_yonko) && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-customRed-500 text-white">
                    Yonko Crew
                  </span>
                )}
                <Link
                  to={`/crew/${character.crew.id}`}
                  className="inline-block text-oceanBlue-600 font-semibold hover:underline"
                >
                  View crew →
                </Link>
              </div>
            ) : (
              <InfoItem label="Crew Name" value="None" />
            )}
          </section>

          <section className="flex flex-col gap-4 bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-oceanBlue-800">
              Devil Fruit
            </h2>
            {character.fruit ? (
              <div className="space-y-4">
                <FruitArt
                  name={character.fruit.name}
                  filename={character.fruit.filename}
                  className="h-28 w-full object-contain"
                />
                <InfoItem label="Name" value={character.fruit.name} />
                <InfoItem label="Type" value={character.fruit.type} />
                {character.fruit.description && (
                  <div className="mt-4">
                    <h3 className="text-oceanBlue-600/80 text-sm mb-2">
                      Powers
                    </h3>
                    <p className="text-oceanBlue-800 leading-relaxed">
                      {character.fruit.description}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <InfoItem label="Name" value="None" />
            )}
          </section>

          <section className="flex flex-col gap-4 bg-white rounded-lg p-6">
            <h2 className="text-2xl font-bold text-oceanBlue-800">Haki</h2>
            {hakis && hakis.length > 0 ? (
              <ul className="space-y-3">
                {hakis.map((haki) => (
                  <li key={haki.id}>
                    <p className="text-lg text-oceanBlue-800 font-medium">
                      {haki.name}
                    </p>
                    <p className="text-sm text-oceanBlue-600">
                      {haki.awaken ? "Awakened" : "Not awakened"}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <InfoItem label="Known haki" value="None recorded" />
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) => (
  <div>
    <p className="text-sm font-medium text-oceanBlue-600/70">{label}</p>
    <span className="mt-1 text-lg text-oceanBlue-800">
      {displayValue(value)}
    </span>
  </div>
);
