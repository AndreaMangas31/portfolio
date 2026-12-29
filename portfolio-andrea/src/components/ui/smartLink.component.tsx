import { AnchorHTMLAttributes, forwardRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { interactive } from "./styles";
import { cx, externalProps } from "../../utils/generalFunctions.utils";

export interface DetailLocationState {
  /** true when the detail was opened from home: closing = history back. */
  fromHome?: boolean;
}

interface SmartLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/** One link for everything: "#section" anchor, "/route" detail (router, no scroll jump) or "https://…" in a new tab. */
export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(({ href, children, className, ...rest }, ref) => {
  const classes = cx(interactive, className);
  const location = useLocation();
  if (href.startsWith("/")) {
    const insideDetail = location.pathname !== "/";
    const state: DetailLocationState = insideDetail
      ? (location.state as DetailLocationState | null) ?? {}
      : { fromHome: true };
    return (
      <Link ref={ref} to={href} state={state} replace={insideDetail} preventScrollReset {...rest} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href} {...externalProps(href)} {...rest} className={classes}>
      {children}
    </a>
  );
});
SmartLink.displayName = "SmartLink";
