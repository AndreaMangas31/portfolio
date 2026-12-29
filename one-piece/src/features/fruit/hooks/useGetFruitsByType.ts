import type { FruitType } from "../../../api/interfaces";
import { useMemo } from "react";
import { useGetFruits } from "./useGetFruits";

export const useGetFruitsByType = (type: FruitType | null) => {
  const query = useGetFruits();
  const fruits = useMemo(() => {
    if (!type || !query.data) return [];
    return query.data.filter((fruit) => fruit.type === type);
  }, [query.data, type]);

  return { ...query, data: fruits };
};
