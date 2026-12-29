import { Ship } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { BookmarkButton } from "../features/bookmarks/components/Bookmarks";
import { sections, useCatalog } from "../features/catalog/hooks/useCatalog";
import { boatName, displayValue } from "../shared/helpers";
import { FruitArt } from "../ui/media/FruitArt";
import { PageLoadingState } from "../ui/states/loadingState";
import { ErrorState } from "../ui/states/errorState";

export function CatalogDetailPage({ kind }: { kind: "fruits" | "ships" }) {
  const { id } = useParams();
  const { entries, loading, error } = useCatalog(kind);
  const entry = entries.find(({ item }) => item.id === Number(id));
  if (loading) return <PageLoadingState />;
  if (error || !entry)
    return <ErrorState error={error ?? new Error("Entry not found.")} />;
  if (entry.kind !== "fruits" && entry.kind !== "ships") return null;
  const { item } = entry;
  return (
    <article className="page-width space-y-8 py-12">
      <Link to={"/explore?tab=" + kind} className="font-bold underline">
        Back to {sections[kind]}
      </Link>
      <div className="grid items-center gap-8 md:grid-cols-[36%_1fr]">
        <div className="grid min-h-64 place-items-center overflow-hidden rounded-xl bg-oceanBlue-100">
          {entry.kind === "fruits" ? (
            <FruitArt
              name={entry.item.name}
              filename={entry.item.filename}
              className="h-52 w-full object-contain"
            />
          ) : entry.item.id === 1 ? (
            <img
              className="h-80 w-full object-cover object-right"
              src="/images/background.png"
              alt="Going Merry"
            />
          ) : (
            <Ship size={100} />
          )}
        </div>
        <div className="space-y-5">
          <h1 className="comic text-5xl lg:text-6xl">
            {kind === "ships" ? boatName(item.name) : item.name}
          </h1>
          <p>
            {item.roman_name && item.roman_name + " · "}
            {displayValue(item.type)}
          </p>
          {item.description && (
            <p className="max-w-prose leading-relaxed">{item.description}</p>
          )}
          {entry.kind === "ships" && entry.item.crew && (
            <Link
              className="block font-bold underline"
              to={"/crew/" + entry.item.crew.id}
            >
              {entry.item.crew.name}
            </Link>
          )}
          <BookmarkButton id={kind + "/" + item.id} />
        </div>
      </div>
    </article>
  );
}
