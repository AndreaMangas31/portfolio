import { pageWidth } from "./styles";
import { Bookmark, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useBookmarks } from "../features/bookmarks/components/Bookmarks";
import { sections, parseSection } from "../features/catalog/hooks/useCatalog";
import { SearchDialog } from "../features/catalog/components/SearchDialog";

export const Header = () => {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const tab = parseSection(params.get("tab"));
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const { saved } = useBookmarks();
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (
        event.key !== "/" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.target instanceof HTMLInputElement
      )
        return;
      event.preventDefault();
      setOpen(false);
      setSearch(true);
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target))
        setOpen(false);
    }
    document.addEventListener("keydown", keydown);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  return (
    <>
      <header
        className={
          home
            ? "absolute inset-x-0 top-0 z-30 bg-black/25 text-white backdrop-blur-md [text-shadow:0_1px_4px_#0009]"
            : "sticky top-0 z-30 border-b border-ink/15 bg-paper/85 backdrop-blur-md"
        }
      >
        <nav
          ref={nav}
          className={`${pageWidth} relative flex h-[var(--bar)] items-center justify-between`}
          aria-label="Main"
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            aria-label="One Piece home"
          >
            <img
              className="w-[116px] drop-shadow-[0_1px_0_white] sm:w-[clamp(132px,11.3vw,175px)]"
              src="/images/logo.png"
              alt="One Piece"
            />
          </Link>
          <div
            id="navigation"
            className={
              (open ? "grid" : "hidden") +
              " absolute right-0 top-full min-w-52 rounded-xl bg-paper p-4 font-bold text-ink shadow-lg [text-shadow:none] min-[850px]:static min-[850px]:flex min-[850px]:gap-[2.4vw] min-[850px]:bg-transparent min-[850px]:p-0 min-[850px]:text-inherit min-[850px]:shadow-none min-[850px]:[text-shadow:inherit]"
            }
          >
            {(["all", "characters", "crews", "fruits", "ships"] as const).map(
              (key) => (
                <Link
                  key={key}
                  to={key === "all" ? "/explore" : "/explore?tab=" + key}
                  aria-current={
                    pathname === "/explore" && tab === key ? "page" : undefined
                  }
                  className="py-2 hover:underline aria-[current=page]:underline decoration-gold decoration-[3px] underline-offset-8"
                  onClick={() => setOpen(false)}
                >
                  {sections[key]}
                </Link>
              )
            )}
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <button
              type="button"
              aria-label="Search the explorer"
              onClick={() => {
                setOpen(false);
                setSearch(true);
              }}
              className="flex items-center gap-2 rounded-full border-current/40 p-2.5 font-bold sm:border xl:px-4"
            >
              <Search size={20} />
              <span className="hidden pr-5 xl:inline">Search</span>
              <kbd className="hidden rounded border border-current/40 px-1.5 text-sm xl:inline">
                /
              </kbd>
            </button>
            <Link
              className="p-2"
              to="/explore?tab=saved"
              aria-label="Bookmarks"
              onClick={() => setOpen(false)}
            >
              <Bookmark className={saved.length ? "fill-gold" : ""} />
            </Link>
            <button
              type="button"
              className="p-2 min-[850px]:hidden"
              aria-label="Toggle navigation"
              aria-expanded={open}
              aria-controls="navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>
      {search && <SearchDialog close={() => setSearch(false)} />}
    </>
  );
};
