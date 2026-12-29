import { useQuery } from "react-query";
import { getList, requireId } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { CharacterHaki, Haki } from "../../../api/interfaces";

export const useGetHakisByCharacter = (
  characterId: string | number | undefined
) => {
  return useQuery<Haki[], Error>(
    ["hakis", "character", characterId],
    async () => {
      const entries = await getList<CharacterHaki>(
        apiRoute.hakis.byCharacter(requireId(characterId))
      );
      return entries.map((entry) => entry.haki);
    },
    { enabled: Boolean(characterId) }
  );
};
