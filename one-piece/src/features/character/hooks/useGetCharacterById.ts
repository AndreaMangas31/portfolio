import { useQuery } from "react-query";
import { getJson, requireId } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Character } from "../../../api/interfaces";

export const useGetCharacterById = (id: string | undefined) => {
  return useQuery<Character, Error>(
    ["character", id],
    () => getJson<Character>(apiRoute.characters.byId(requireId(id))),
    { enabled: Boolean(id) }
  );
};
