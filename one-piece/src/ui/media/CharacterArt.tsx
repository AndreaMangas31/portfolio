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
}

export const CharacterArt = ({
  name,
  pose = "idle",
  className = "",
  alt,
}: CharacterArtProps) => {
  const [failed, setFailed] = useState(false);
  const src = getCharacterArtPath(name, pose);

  if (!src || failed) {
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
      alt={alt ?? name}
      className={className}
      onError={() => setFailed(true)}
    />
  );
};
