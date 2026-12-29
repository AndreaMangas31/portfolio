import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { normalize } from "../../../shared/helpers";
import { entryPath, matches, useCatalog } from "../hooks/useCatalog";
import { ResultLink } from "./ResultLink";

export function SearchDialog({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const { entries, loading, error } = useCatalog("all");
  const term = normalize(value);
  const results = entries
    .filter((entry) => matches(entry, term))
    .slice(0, term ? 30 : 5);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label="Search the explorer"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="mx-auto mt-[8vh] w-[min(92vw,650px)] rounded-2xl bg-paper text-ink backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (results[0]) {
            navigate(entryPath(results[0]));
            close();
          }
        }}
        className="flex items-center gap-3 border-b p-4"
      >
        <Search />
        <input
          autoFocus
          aria-label="Search everything"
          placeholder="Search the Grand Line…"
          className="min-w-0 flex-1 bg-transparent p-2 [&::-webkit-search-cancel-button]:appearance-none"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="button" aria-label="Close search" onClick={close}>
          <X />
        </button>
      </form>
      <div
        className="grid max-h-[65dvh] gap-2 overflow-auto p-3"
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest("a")) close();
        }}
      >
        {loading && <p>Searching…</p>}
        {error ? <p role="alert">Some results could not be loaded.</p> : null}
        {!loading && !error && !results.length && <p>No results found.</p>}
        {results.map((entry) => (
          <ResultLink entry={entry} key={entryPath(entry)} />
        ))}
      </div>
    </dialog>
  );
}
