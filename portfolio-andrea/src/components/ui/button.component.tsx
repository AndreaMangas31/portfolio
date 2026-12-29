import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import { IconSvg, Icon, IconName } from "./icon.component";
import { interactive, transitionBase } from "./styles";
import { cx, externalProps } from "../../utils/generalFunctions.utils";

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

const buttonSizes = {
  default: {
    button: "h-[54px] gap-[21px] px-[25px] compact:h-12 compact:gap-3 compact:px-[19px] compact:text-[15px]",
    icon: "h-[19px] w-[19px]",
  },
  small: {
    button: "h-11 gap-[13px] px-5 text-[15px] compact:h-10 compact:px-3.5 compact:text-[14px]",
    icon: "h-[19px] w-[19px] single:w-[15px]",
  },
} as const;

interface LinkButtonProps extends AnchorProps {
  icon?: IconName;
  size?: keyof typeof buttonSizes;
}

/** Dark pill button. Always a link. */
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
    className={cx(
      interactive,
      transitionBase,
      "inline-flex items-center rounded-[50px] bg-ink font-bold tracking-[-0.025em] text-contrast hover:-translate-y-0.5 hover:bg-brand",
      buttonSizes[size].button,
      className,
    )}
  >
    {children} {icon && <Icon name={icon} className={buttonSizes[size].icon} />}
  </a>
);

const iconBox = cx(interactive, transitionBase, "inline-flex h-[22px] w-[22px] flex-none items-center justify-center");

interface IconLinkProps extends AnchorProps {
  icon: IconName;
  label: string;
}

/** Icon-only link, the label is required for screen readers. */
export const IconLink = ({ icon, label, className, href, ...rest }: IconLinkProps) => (
  <a
    href={href}
    aria-label={label}
    {...externalProps(href)}
    {...rest}
    className={cx(iconBox, className)}
  >
    <IconSvg name={icon} />
  </a>
);

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  label: string;
}

/** Icon-only button, the label is required for screen readers. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({ icon, label, className, ...rest }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={label}
    {...rest}
    className={cx(iconBox, className)}
  >
    <IconSvg name={icon} />
  </button>
));
IconButton.displayName = "IconButton";
