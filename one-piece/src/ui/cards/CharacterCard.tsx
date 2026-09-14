import { Link } from "react-router-dom";
import { Character } from "../../api/interfaces";
import { CharacterDescription } from "../../features/character/components/CharacterDescription";
import { displayValue } from "../../shared/helpers";
import { CharacterArt } from "../media/CharacterArt";

interface CharacterCardProps {
  character: Character;
  variant?: "hero" | "grid";
}

export const CharacterCard = ({
  character,
  variant = "hero",
}: CharacterCardProps) => {
  if (variant === "grid") {
    return (
      <Link
        to={`/character/${character.id}`}
        className="group flex flex-col rounded-lg bg-white overflow-hidden shadow hover:shadow-xl transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-oceanBlue-400"
      >
        <CharacterArt
          name={character.name}
          pose="idle"
          alt={character.name}
          className="h-56 w-full object-cover object-top"
        />
        <div className="p-4 text-oceanBlue-800">
          <h3 className="font-bold text-lg truncate">{character.name}</h3>
          <p className="text-sm text-oceanBlue-600">
            {displayValue(character.job)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/character/${character.id}`}
      id={"card_" + character.name}
      className="group relative flex flex-col shadow justify-center items-center rounded-md bg-gradient-to-t from-oceanBlue-400 min-w-72 min-h-80 hover:from-oceanBlue-600 hover:min-h-72 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <CharacterArt
        name={character.name}
        pose="idle"
        alt={`${character.name} idle pose`}
        className="absolute group-hover:hidden bottom-0 z-[1] h-[420px] object-cover object-top"
      />
      <CharacterArt
        name={character.name}
        pose="attack"
        alt={`${character.name} attack pose`}
        className="absolute hidden group-hover:block bottom-0 z-[1] h-[420px] object-cover object-top"
      />
      <CharacterDescription character={character} />
    </Link>
  );
};
