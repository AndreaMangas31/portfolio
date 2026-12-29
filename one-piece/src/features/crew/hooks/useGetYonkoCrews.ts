import { useQuery } from "react-query";
import { getList } from "../../../api/apiClient";
import { apiRoute } from "../../../api/apiRoute";
import { Crew } from "../../../api/interfaces";

export const useGetYonkoCrews = () => {
  return useQuery<Crew[], Error>(["crews", "yonko"], () =>
    getList<Crew>(apiRoute.crews.yonko)
  );
};
