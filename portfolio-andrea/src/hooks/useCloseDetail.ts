import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DetailLocationState } from "../components/ui/smartLink.component";

/** Closes a detail: history back if it came from home, otherwise replace the route with "/". */
export function useCloseDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  return useCallback(() => {
    if ((location.state as DetailLocationState | null)?.fromHome) navigate(-1);
    else navigate("/", { replace: true, preventScrollReset: true });
  }, [location.state, navigate]);
}
