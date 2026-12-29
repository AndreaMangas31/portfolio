import { useState, type ReactNode } from "react";
import { thumbnailTile } from "../../features/character/portraitLookup";
import { getCharacterArtPath } from "../../shared/helpers";

interface CharacterThumbnailProps {
  name: string;
  fallback: ReactNode;
}

export function CharacterThumbnail({
  name,
  fallback,
}: CharacterThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const tile = thumbnailTile(name);
  const src = tile?.src ?? getCharacterArtPath(name, "idle");
  if (!src || src === failedSrc) return fallback;

  return (
    <span className="relative block size-12 overflow-hidden rounded-lg">
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={
          tile ? "absolute max-w-none" : "size-full object-cover object-top"
        }
        style={tile?.style}
        onError={() => setFailedSrc(src)}
      />
    </span>
  );
}
