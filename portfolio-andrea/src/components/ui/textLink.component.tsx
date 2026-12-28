import { AnchorHTMLAttributes } from "react";
import { Icon, IconName } from "./icon.component";
import { cx, externalProps } from "../../utils/generalFunctions.utils";

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: IconName;
}

/** Enlace subrayado en negrita (`.textLink`) con icono opcional a la derecha. */
export const TextLink = ({ icon, className, children, href, ...rest }: TextLinkProps) => (
  <a
    href={href}
    {...externalProps(href)}
    {...rest}
    className={cx("textLink", className)}
  >
    {children} {icon && <Icon name={icon} />}
  </a>
);
