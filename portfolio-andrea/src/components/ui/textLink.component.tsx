import { AnchorHTMLAttributes } from "react";
import { Icon, IconName } from "./icon.component";
import { SmartLink } from "./smartLink.component";
import { transitionBase } from "./styles";
import { cx } from "../../utils/generalFunctions.utils";

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  icon?: IconName;
}

/** Bold underlined link with an optional icon. Works for anchors, details and external links. */
export const TextLink = ({ icon, className, children, href, ...rest }: TextLinkProps) => (
  <SmartLink
    href={href}
    {...rest}
    className={cx(
      transitionBase,
      // pt instead of mt: only the bottom border shows, so it looks the same
      "flex pt-[30px] w-fit items-center gap-[14px] border-b border-b-current pb-1 font-bold tracking-[-0.02em] hover:gap-[19px] hover:text-brand",
      className,
    )}
  >
    {children} {icon && <Icon name={icon} className="h-[17px] w-[17px]" />}
  </SmartLink>
);
