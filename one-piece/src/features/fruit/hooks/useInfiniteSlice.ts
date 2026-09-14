import { useCallback, useEffect, useState } from "react";

const PAGE_SIZE = 12;

export const useInfiniteSlice = <T,>(items: T[] | undefined, resetKey: string) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const list = items ?? [];

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [resetKey]);

  const loadMore = useCallback(() => {
    setVisibleCount((current) => Math.min(current + PAGE_SIZE, list.length));
  }, [list.length]);

  const visibleItems = list.slice(0, visibleCount);
  const hasMore = visibleCount < list.length;

  return { visibleItems, hasMore, loadMore, visibleCount, total: list.length };
};
