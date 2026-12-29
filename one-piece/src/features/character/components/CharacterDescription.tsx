import { comic } from "../../../ui/styles";
import { Character } from "../../../api/interfaces";
import {
  characterName,
  displayValue,
  formatBounty,
} from "../../../shared/helpers";

export const CharacterDescription = ({
  character,
}: {
  character: Character;
}) => (
  <div className="caption absolute inset-x-0 bottom-0 text-center font-extrabold leading-tight text-white">
    <h3 className={`${comic} text-[clamp(1rem,12cqw,2.1rem)] leading-none`}>
      {characterName(character.name)}
    </h3>
    <p className="mt-1 text-[clamp(.8rem,7cqw,1.15rem)]">
      {displayValue(character.job)}
    </p>
    <div className="stats">
      <div className="overflow-hidden text-[clamp(.72rem,6.6cqw,1.1rem)]">
        <p className="mb-1 mt-2 text-gold">{formatBounty(character.bounty)}</p>
        <p>Height {displayValue(character.size)}</p>
      </div>
    </div>
  </div>
);
