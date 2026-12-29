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
  const [focused, setFocused] = useState(false);
  const active = hovered || pinned || focused;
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
    <div className="pt-[24%]">
      <div
        className="group relative isolate aspect-[.77] rounded-xl bg-[var(--tone)] [clip-path:inset(-20%_0_0_round_0_0_0.75rem_0.75rem)] [container-type:inline-size] before:absolute before:inset-0 before:rounded-[inherit] before:bg-halftone before:bg-[length:5px_5px,auto] before:[mask-image:linear-gradient(135deg,#0009,transparent_48%,#0007)]"
        style={style}
        data-active={active || undefined}
        data-swap={(ready && active) || undefined}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <Link
          to={to}
          className="absolute inset-0 focus-visible:outline-offset-[-4px]"
          onFocus={(event) =>
            setFocused(event.currentTarget.matches(":focus-visible"))
          }
          onBlur={() => setFocused(false)}
        >
          <span className="absolute inset-0 overflow-hidden rounded-xl transition-opacity duration-150 group-data-[swap]:opacity-0 motion-reduce:transition-none [&>div]:h-full [&>img]:absolute [&>img]:left-[var(--left)] [&>img]:top-[var(--top)] [&>img]:w-[var(--width)] [&>img]:max-w-none [&>img]:drop-shadow-[3px_4px_0_#121b3738]">
            <CharacterArt name={character.name} alt="" />
          </span>
          <CharacterArt
            name={character.name}
            alt=""
            pose="attack"
            className="pointer-events-none absolute left-[var(--attack-left)] top-[calc(-20cqw_-_var(--attack-padding))] w-[var(--attack-width)] max-w-none origin-[50%_35%] translate-y-[20cqw] scale-90 opacity-0 [filter:drop-shadow(0_-2px_0_white)_drop-shadow(-2px_1px_0_white)_drop-shadow(2px_1px_0_white)_drop-shadow(2px_5px_2px_#091a3540)] [transition:opacity_.16s,transform_.32s_cubic-bezier(.2,.8,.25,1.08)] group-data-[swap]:translate-y-0 group-data-[swap]:scale-100 group-data-[swap]:opacity-100 motion-reduce:transition-none"
            onLoad={() => setReady(true)}
          />
          <CharacterDescription character={character} />
        </Link>
        <button
          type="button"
          className="absolute right-1 top-1 grid size-11 place-items-center rounded-full bg-ink/70 text-white aria-pressed:bg-gold aria-pressed:text-ink [@media(hover:hover)_and_(pointer:fine)_and_(not_(any-pointer:coarse))]:hidden"
          aria-label={"Toggle pose and stats for " + character.name}
          aria-pressed={pinned}
          onClick={() => setPinned(!pinned)}
        >
          <RefreshCw size={19} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
