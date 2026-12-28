import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import { Glyph, Icon, IconName } from "./icon.component";
import { cx, externalProps } from "../../utils/generalFunctions.utils";

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

interface LinkButtonProps extends AnchorProps {
  icon?: IconName;
  size?: "default" | "small";
}

/** Botón píldora oscuro del diseño (`.btn`), siempre un enlace. */
export const LinkButton = ({
  icon,
  size = "default",
  className,
  children,
  href,
  ...rest
}: LinkButtonProps) => (
  <a
    href={href}
    {...externalProps(href)}
    {...rest}
    className={cx("btn", size === "small" && "small", className)}
  >
    {children} {icon && <Icon name={icon} />}
  </a>
);

interface IconLinkProps extends AnchorProps {
  icon: IconName;
  label: string;
}

/** Enlace de solo icono con nombre accesible obligatorio. */
export const IconLink = ({ icon, label, className, href, ...rest }: IconLinkProps) => (
  <a
    href={href}
    aria-label={label}
    {...externalProps(href)}
    {...rest}
    className={cx("icon", className)}
  >
    <Glyph name={icon} />
  </a>
);

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  label: string;
}

/** Botón de solo icono con nombre accesible obligatorio. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({ icon, label, className, ...rest }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={label}
    {...rest}
    className={cx("icon", className)}
  >
    <Glyph name={icon} />
  </button>
));
IconButton.displayName = "IconButton";
