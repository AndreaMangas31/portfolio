import { Character } from "../../../api/interfaces";
import { displayValue } from "../../../shared/helpers";

interface CharacterDescriptionProps {
  character: Character;
}

export const CharacterDescription = ({
  character,
}: CharacterDescriptionProps) => {
  return (
    <div className="flex flex-col gap-2 p-2 px-4 z-10 absolute bottom-0 bg-gradient-to-t from-oceanBlue-900 from-40% text-white w-full rounded-b-md h-20 group-hover:h-44 overflow-hidden transition-all">
      <span className="uppercase text-2xl font-extrabold truncate">
        {character.name}
      </span>
      <div className="text-lg hidden group-hover:flex flex-col">
        <span>
          <span className="font-bold pr-2">Position:</span>
          {displayValue(character.job)}
        </span>
        <span>
          <span className="font-bold pr-2">Bounty:</span>
          {displayValue(character.bounty)} Berries
        </span>
        <span>
          <span className="font-bold pr-2">Height:</span>
          {displayValue(character.size)}
        </span>
      </div>
    </div>
  );
};
