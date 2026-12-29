import { useQuery } from "react-query";
import { getList, requireId } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Character } from "../../../api/interfaces";

export const useGetCharactersByCrew = (crewId: string | number | undefined) => {
  return useQuery<Character[], Error>(
    ["characters", "crew", crewId],
    () => getList<Character>(apiRoute.characters.byCrew(requireId(crewId))),
    { enabled: Boolean(crewId) }
  );
};
