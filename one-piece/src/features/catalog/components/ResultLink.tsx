import { panel } from "../../../ui/styles";
import { Anchor, Cherry, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { boatName, characterName, displayValue } from "../../../shared/helpers";
import { CharacterThumbnail } from "../../../ui/media/CharacterThumbnail";
import { ShipArt } from "../../../ui/media/ShipArt";
import { entryPath, Entry } from "../hooks/useCatalog";

export function ResultLink({ entry }: { entry: Entry }) {
  const { kind, item } = entry;
  const Icon = {
    characters: null,
    fruits: Cherry,
    crews: Users,
    ships: null,
  }[kind];
  const color = {
    characters: "bg-orange-100",
    fruits: "bg-purple-100",
    ships: "bg-oceanBlue-100",
    crews: "bg-amber-100",
  }[kind];
  const label =
    kind === "characters"
      ? item.job
      : kind === "crews"
        ? item.roman_name
        : kind === "ships"
          ? item.crew?.name || item.type
          : item.type;
  return (
    <Link
      to={entryPath(entry)}
      className={`${panel} flex min-w-0 items-center gap-3 hover:border-ink`}
    >
      <span
        className={
          "grid size-12 shrink-0 place-items-center rounded-lg " + color
        }
      >
        {kind === "characters" ? (
          <CharacterThumbnail
            name={item.name}
            fallback={<Anchor aria-hidden="true" />}
          />
        ) : Icon ? (
          <Icon aria-hidden="true" />
        ) : (
          <ShipArt id={item.id} thumbnail />
        )}
      </span>
      <span className="min-w-0 break-words">
        <b>
          {kind === "ships" ? boatName(item.name) : characterName(item.name)}
        </b>
        <small className="block text-sm text-slate-600">
          {displayValue(label)}
        </small>
      </span>
    </Link>
  );
}
