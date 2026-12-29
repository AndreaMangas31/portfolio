import { portraitUrl } from "../../features/character/portraitLookup";
import { useState } from "react";
import {
  CharacterPose,
  getCharacterArtPath,
  getInitials,
} from "../../shared/helpers";

interface CharacterArtProps {
  name: string;
  pose?: CharacterPose;
  className?: string;
  alt?: string;
  onLoad?: () => void;
}

export const CharacterArt = ({
  name,
  pose = "idle",
  className = "",
  alt,
  onLoad,
}: CharacterArtProps) => {
  const [failedSrc, setFailedSrc] = useState<string>();
  const src = getCharacterArtPath(name, pose) ?? portraitUrl(name);

  if (!src || src === failedSrc) {
    if (pose === "attack" && onLoad) return null;
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-b from-oceanBlue-400 to-oceanBlue-900 text-white font-extrabold tracking-wide ${className}`}
        aria-hidden={!alt}
      >
        <span className="text-4xl">{getInitials(name)}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      onLoad={onLoad}
      alt={alt ?? name}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
    />
  );
};
