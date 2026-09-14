import { useQuery, UseQueryResult } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Crew } from "../../../api/interfaces";

export const useGetYonkoCrews = (): UseQueryResult<Crew[]> => {
  return useQuery(["crews", "yonko"], () => getList<Crew>(apiRoute.crews.yonko));
};
