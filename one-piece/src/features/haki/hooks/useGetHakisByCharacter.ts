import { useQuery, UseQueryResult } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { CharacterHaki, Haki } from "../../../api/interfaces";

export const useGetHakisByCharacter = (
  characterId: string | number | undefined
): UseQueryResult<Haki[]> => {
  return useQuery(
    ["hakis", "character", characterId],
    async () => {
      const entries = await getList<CharacterHaki>(
        apiRoute.hakis.byCharacter(characterId as string | number)
      );
      return entries.map((entry) => entry.haki);
    },
    { enabled: Boolean(characterId) }
  );
};
