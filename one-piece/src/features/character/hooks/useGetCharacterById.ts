import { useQuery, UseQueryResult } from "react-query";
import { getJson } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Character } from "../../../api/interfaces";

export const useGetCharacterById = (
  id: string | undefined
): UseQueryResult<Character> => {
  return useQuery(
    ["character", id],
    () => getJson<Character>(apiRoute.characters.byId(id as string)),
    { enabled: Boolean(id) }
  );
};
