import type { Fruit } from "../../api/interfaces";
import { useState } from "react";

const MISSING_FRUIT_SRC = "/images/missing-fruit.webp";

interface FruitArtProps {
  name: string;
  filename?: Fruit["filename"];
  className?: string;
  showCaption?: boolean;
}

export const FruitArt = ({
  name,
  filename,
  className = "h-28 w-full object-contain",
  showCaption = true,
}: FruitArtProps) => {
  const [failed, setFailed] = useState(false);
  const useFallback = !filename || failed;

  return (
    <figure className="pb-2">
      <img
        loading="lazy"
        src={useFallback ? MISSING_FRUIT_SRC : filename}
        alt={useFallback ? `${name} not available` : name}
        className={className}
        onError={() => {
          if (!useFallback) setFailed(true);
        }}
      />
      {useFallback && showCaption && (
        <figcaption className="sr-only">Image unavailable</figcaption>
      )}
    </figure>
  );
};
