import { useQuery } from "react-query";
import { getList, requireId } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Boat } from "../../../api/interfaces";

export const useGetBoatsByCrew = (crewId: string | number | undefined) => {
  return useQuery<Boat[], Error>(
    ["boats", "crew", crewId],
    () => getList<Boat>(apiRoute.boats.byCrew(requireId(crewId))),
    { enabled: Boolean(crewId) }
  );
};
