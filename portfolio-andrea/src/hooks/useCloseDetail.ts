import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DetailLocationState } from "../components/ui/smartLink.component";

/**
 * Cierra una ficha de detalle. Si se abrió desde la portada vuelve atrás (el botón Atrás
 * del navegador hace lo mismo); si se entró directo por URL, sustituye la ruta por la portada.
 */
export function useCloseDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  return useCallback(() => {
    if ((location.state as DetailLocationState | null)?.fromHome) navigate(-1);
    else navigate("/", { replace: true, preventScrollReset: true });
  }, [location.state, navigate]);
}
