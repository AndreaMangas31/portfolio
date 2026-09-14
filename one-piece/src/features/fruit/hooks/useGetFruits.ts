import { useQuery, UseQueryResult } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Fruit } from "../../../api/interfaces";

export const useGetFruits = (): UseQueryResult<Fruit[]> => {
  return useQuery(["fruits"], () => getList<Fruit>(apiRoute.fruits.all));
};
