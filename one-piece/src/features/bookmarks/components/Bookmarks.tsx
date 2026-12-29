import { createContext, ReactNode, useContext, useState } from "react";
import { Bookmark } from "lucide-react";

const key = "grandline.saved";
function loadSaved(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value)
      ? value.filter((id) => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

const BookmarkContext = createContext<{
  saved: string[];
  toggle: (id: string) => void;
} | null>(null);

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState(loadSaved);
  const [temporary, setTemporary] = useState(false);
  const toggle = (id: string) => {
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

export function BookmarkButton({ id }: { id: string }) {
  const { saved, toggle } = useBookmarks();
  const active = saved.includes(id);
  return (
    <button
      className="action aria-pressed:bg-ink aria-pressed:text-white"
      type="button"
      aria-pressed={active}
      onClick={() => toggle(id)}
    >
      <Bookmark size={19} fill={active ? "#ffcf39" : "none"} />
      {active ? "Bookmarked" : "Bookmark"}
    </button>
  );
}
