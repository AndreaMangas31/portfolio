import { Ship } from "lucide-react";
import { useState } from "react";

interface ShipArtProps {
  id: number;
  thumbnail?: boolean;
}

export function ShipArt({ id, thumbnail = false }: ShipArtProps) {
  const [failed, setFailed] = useState(false);

  if (id !== 1 || failed) {
    return <Ship size={thumbnail ? 24 : 100} aria-hidden="true" />;
  }

  return (
    <img
      src="/images/background.webp"
      alt={thumbnail ? "" : "Going Merry"}
      loading={thumbnail ? "lazy" : "eager"}
      className={
        thumbnail
          ? "size-12 rounded-lg object-cover object-right"
          : "h-80 w-full object-cover object-right"
      }
      onError={() => setFailed(true)}
    />
  );
}
