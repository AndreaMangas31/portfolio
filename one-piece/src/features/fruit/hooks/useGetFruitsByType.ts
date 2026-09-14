import { useMemo } from "react";
import { useGetFruits } from "./useGetFruits";

export const useGetFruitsByType = (type: string | null) => {
  const query = useGetFruits();
  const fruits = useMemo(() => {
    if (!type || !query.data) return [];
    return query.data.filter((fruit) => fruit.type === type);
  }, [query.data, type]);

  return { ...query, data: fruits };
};
