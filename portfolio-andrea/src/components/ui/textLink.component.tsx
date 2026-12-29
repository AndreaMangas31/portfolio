import { AnchorHTMLAttributes } from "react";
import { Icon, IconName } from "./icon.component";
import { interactive, transitionBase } from "./styles";
import { cx, externalProps } from "../../utils/generalFunctions.utils";

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: IconName;
}

/** Bold underlined link with an optional icon on the right. */
export const TextLink = ({ icon, className, children, href, ...rest }: TextLinkProps) => (
  <a
    href={href}
    {...externalProps(href)}
    {...rest}
    className={cx(
      interactive,
      transitionBase,
      // pt instead of mt: only the bottom border shows, so it looks the same
      "flex pt-[30px] w-fit items-center gap-[14px] border-b border-b-current pb-1 font-bold tracking-[-0.02em] hover:gap-[19px] hover:text-brand",
      className,
    )}
  >
    {children} {icon && <Icon name={icon} className="h-[17px] w-[17px]" />}
  </a>
);
