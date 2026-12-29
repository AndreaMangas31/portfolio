import { useQuery } from "react-query";
import { getJson, requireId } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Crew } from "../../../api/interfaces";

export const useGetCrewById = (id: string | undefined) => {
  return useQuery<Crew, Error>(
    ["crew", id],
    () => getJson<Crew>(apiRoute.crews.byId(requireId(id))),
    { enabled: Boolean(id) }
  );
};
