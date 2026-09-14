import { useQuery, UseQueryResult } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Character } from "../../../api/interfaces";

export const useSearchCharacters = (
  name: string
): UseQueryResult<Character[]> => {
  const trimmed = name.trim();
  return useQuery(
    ["characters", "search", trimmed],
    () =>
      getList<Character>(apiRoute.characters.search, {
        params: { name: trimmed },
      }),
    { enabled: trimmed.length >= 2 }
  );
};
