import { AnchorHTMLAttributes, forwardRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { externalProps } from "../../utils/generalFunctions.utils";

export interface DetailLocationState {
  /** true si la ficha se abrió desde la portada: cerrar = volver atrás en el historial. */
  fromHome?: boolean;
}

interface SmartLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/**
 * Un solo componente para los tres tipos de enlace del portfolio:
 * - "#seccion": ancla nativa de la portada.
 * - "/ruta": ficha de detalle con React Router (sin recargar ni mover el scroll).
 * - "https://…": externo en pestaña nueva.
 */
export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(({ href, children, ...rest }, ref) => {
  const location = useLocation();
  if (href.startsWith("/")) {
    const insideDetail = location.pathname !== "/";
    const state: DetailLocationState = insideDetail
      ? (location.state as DetailLocationState | null) ?? {}
      : { fromHome: true };
    return (
      <Link ref={ref} to={href} state={state} replace={insideDetail} preventScrollReset {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href} {...externalProps(href)} {...rest}>
      {children}
    </a>
  );
});
SmartLink.displayName = "SmartLink";
