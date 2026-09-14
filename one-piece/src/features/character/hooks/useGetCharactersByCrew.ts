import { useQuery, UseQueryResult } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Character } from "../../../api/interfaces";

export const useGetCharactersByCrew = (
  crewId: string | number | undefined
): UseQueryResult<Character[]> => {
  return useQuery(
    ["characters", "crew", crewId],
    () =>
      getList<Character>(
        apiRoute.characters.byCrew(crewId as string | number)
      ),
    { enabled: Boolean(crewId) }
  );
};
