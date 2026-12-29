import { action } from "../../../ui/styles";
import { createContext, ReactNode, useContext, useState } from "react";
import { Bookmark } from "lucide-react";
import type { Entry } from "../../catalog/hooks/useCatalog";

type BookmarkId = `${Entry["kind"]}/${number}`;
type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

function isBookmarkId(value: JsonValue): value is BookmarkId {
  return (
    typeof value === "string" &&
    /^(characters|crews|fruits|ships)\/[1-9]\d*$/.test(value)
  );
}

const key = "grandline.saved";
function loadSaved(): BookmarkId[] {
  try {
    const value: JsonValue = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter(isBookmarkId) : [];
  } catch {
    return [];
  }
}

const BookmarkContext = createContext<{
  saved: BookmarkId[];
  toggle: (id: BookmarkId) => void;
} | null>(null);

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState(loadSaved);
  const [temporary, setTemporary] = useState(false);
  const toggle = (id: BookmarkId) => {
    const next = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  };
  return (
    <BookmarkContext.Provider value={{ saved, toggle }}>
      {children}
      {temporary && (
        <p
          role="status"
          className="fixed inset-x-0 bottom-0 z-50 bg-ink p-2 text-center text-white"
        >
          Storage unavailable. Bookmarks will only last until you reload.
        </p>
      )}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (!context) throw new Error("Missing BookmarksProvider");
  return context;
}

export function BookmarkButton({ id }: { id: BookmarkId }) {
  const { saved, toggle } = useBookmarks();
  const active = saved.includes(id);
  return (
    <button
      className={`${action} aria-pressed:bg-ink aria-pressed:text-white`}
      type="button"
      aria-pressed={active}
      onClick={() => toggle(id)}
    >
      <Bookmark size={19} className={active ? "fill-gold" : ""} />
      {active ? "Bookmarked" : "Bookmark"}
    </button>
  );
}
