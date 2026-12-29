import { panel } from "../styles";
import { useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Character, STRAW_HAT_CREW_ID } from "../../api/interfaces";
import { CharacterDescription } from "../../features/character/components/CharacterDescription";
import { portraitStyles } from "../../features/character/components/portraitStyles";
import { characterName, displayValue, getInitials } from "../../shared/helpers";
import { CharacterThumbnail } from "../media/CharacterThumbnail";
import { CharacterArt } from "../media/CharacterArt";

export const CharacterCard = ({ character }: { character: Character }) => {
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const style = portraitStyles(character.name);
  const to = "/character/" + character.id;

  if (!style || (character.crew && character.crew.id !== STRAW_HAT_CREW_ID)) {
    return (
      <Link to={to} className={`${panel} flex items-center gap-3 hover:border-ink`}>
        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-orange-100 font-bold">
          <CharacterThumbnail
            name={character.name}
            fallback={getInitials(character.name)}
          />
        </span>
        <span className="min-w-0 break-words">
          <b>{characterName(character.name)}</b>
          <small className="block text-sm">{displayValue(character.job)}</small>
        </span>
      </Link>
    );
  }

  return (
    <div
      className="portrait relative isolate aspect-[.77] rounded-xl"
      style={style}
      data-ready={ready || undefined}
      data-active={hovered || pinned || undefined}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <Link
        to={to}
        className="absolute inset-0 focus-visible:outline-offset-[-4px]"
      >
        <span className="absolute inset-0 overflow-hidden rounded-xl">
          <CharacterArt name={character.name} alt="" className="idle" />
        </span>
        <CharacterArt
          name={character.name}
          alt=""
          pose="attack"
          className="attack"
          onLoad={() => setReady(true)}
        />
        <CharacterDescription character={character} />
      </Link>
      <button
        type="button"
        className="pose-toggle absolute right-1 top-1 grid size-11 place-items-center rounded-full bg-ink/70 text-white aria-pressed:bg-gold aria-pressed:text-ink"
        aria-label={"Toggle pose and stats for " + character.name}
        aria-pressed={pinned}
        onClick={() => setPinned(!pinned)}
      >
        <RefreshCw size={19} aria-hidden="true" />
      </button>
    </div>
  );
};
