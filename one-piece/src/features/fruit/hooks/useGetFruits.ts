import { useQuery } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Fruit } from "../../../api/interfaces";

export const useGetFruits = (enabled = true) => {
  return useQuery<Fruit[], Error>(
    ["fruits"],
    () => getList<Fruit>(apiRoute.fruits.all),
    { enabled }
  );
};
