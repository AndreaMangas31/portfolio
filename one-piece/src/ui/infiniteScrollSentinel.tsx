import { useEffect, useRef } from "react";

interface InfiniteScrollSentinelProps {
  hasMore: boolean;
  onLoadMore: () => void;
  loadedCount: number;
}

export const InfiniteScrollSentinel = ({
  hasMore,
  onLoadMore,
  loadedCount,
}: InfiniteScrollSentinelProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMore) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onLoadMore();
      },
      { rootMargin: "200px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore, loadedCount]);

  if (!hasMore) return null;

  return (
    <div
      ref={ref}
      className="col-span-full flex justify-center py-4"
      aria-hidden
    >
      <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-white" />
    </div>
  );
};
