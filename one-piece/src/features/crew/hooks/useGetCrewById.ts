import { useQuery, UseQueryResult } from "react-query";
import { getJson } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Crew } from "../../../api/interfaces";

export const useGetCrewById = (
  id: string | undefined
): UseQueryResult<Crew> => {
  return useQuery(
    ["crew", id],
    () => getJson<Crew>(apiRoute.crews.byId(id as string)),
    { enabled: Boolean(id) }
  );
};
