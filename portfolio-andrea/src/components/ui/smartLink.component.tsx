import { AnchorHTMLAttributes, forwardRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { externalProps } from "../../utils/generalFunctions.utils";

export interface DetailLocationState {
  /** true when the detail was opened from home: closing = history back. */
  fromHome?: boolean;
}

interface SmartLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/** One link for everything: "#section" anchor, "/route" detail (router, no scroll jump) or "https://…" in a new tab. */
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
