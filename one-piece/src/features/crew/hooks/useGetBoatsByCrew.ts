import { useQuery, UseQueryResult } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Boat } from "../../../api/interfaces";

export const useGetBoatsByCrew = (
  crewId: string | number | undefined
): UseQueryResult<Boat[]> => {
  return useQuery(
    ["boats", "crew", crewId],
    () => getList<Boat>(apiRoute.boats.byCrew(crewId as string | number)),
    { enabled: Boolean(crewId) }
  );
};
