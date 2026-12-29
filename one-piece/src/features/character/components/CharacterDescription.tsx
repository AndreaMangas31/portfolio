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
  <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,#06142dcc_58%,#06142d_96%)] px-[3%] pb-[6%] pt-[22%] text-center font-extrabold leading-tight text-white">
    <h3 className={`${comic} text-[clamp(1rem,12cqw,2.1rem)] leading-none`}>
      {characterName(character.name)}
    </h3>
    <p className="mt-1 text-[clamp(.8rem,7cqw,1.15rem)]">
      {displayValue(character.job)}
    </p>
    <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-200 group-data-[active]:grid-rows-[1fr] group-data-[active]:opacity-100 motion-reduce:transition-none">
      <div className="overflow-hidden text-[clamp(.72rem,6.6cqw,1.1rem)]">
        <p className="mb-1 mt-2 text-gold">{formatBounty(character.bounty)}</p>
        <p>Height {displayValue(character.size)}</p>
      </div>
    </div>
  </div>
);
