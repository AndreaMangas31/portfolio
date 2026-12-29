import { interactive } from "../ui/styles";
import { cx } from "../../utils/generalFunctions.utils";

type LogoVariant = "dot" | "plain";

// header mark: "dot" = option a (braces + dot), "plain" = option b (braces only)
const LOGO_VARIANT: LogoVariant = "dot";

const LEFT_BRACE =
  "M129 139.8C137.5 138.9 141 143.5 141.8 150.4L143.1 161.3C144.2 170.4 140.1 175.5 131.1 177.1C116.1 179.7 111.1 190.6 113.1 204.7L114.5 215C117 234 109.9 248.8 95.7 258.9C113.3 265.4 120.5 278.1 123.1 296.5L125.6 313.2C127.7 325.6 136.5 331.6 149.7 330.2C159.2 329.2 164.5 333.9 165.5 342.7L167.1 354.6C168.2 363.4 163.4 368.1 154.1 369C113.5 374.6 89.2 362.4 84.4 326.3L81.7 305.6C80.1 294.2 73.1 286.9 62.3 285.7C55.9 285 52.3 281.2 51.4 274.8L49.3 258.5C48.5 251.6 51.5 246.8 58 244.1C69.8 239.2 73.2 230.3 71.8 217.1L70.3 204.6C65.6 166.7 87.6 144.1 129 139.8Z";
const RIGHT_BRACE =
  "M250 121.7C291 115.4 315.6 130.6 320.8 165.8L323.3 182.3C325.2 194.3 331.8 201.3 343.7 203.1C352.4 204.4 355.8 208.7 356.8 216L359.2 230.3C360.2 237 357 241.8 350.9 244.5C340.7 249 336.5 258.6 338.7 271L341 285.4C347.5 323.5 328 344.3 286 349.9C278 351.1 272.6 347 271.6 339.3L269.9 327.1C268.7 318.7 272.8 312.8 281.5 310.9C295.1 308 300 299.8 297.5 283.7L295 270C291.6 252.6 297.8 237.8 311.9 227.6C294.5 221.1 285.2 208.9 282.6 192L280.5 177.6C278.6 163.2 270.2 156 255.6 158C246.5 159.2 241.4 154.7 240.4 147L238.9 136.6C237.7 128 241.4 123 250 121.7Z";

// wink on hover, tap or keyboard focus of the link (the site's motion switch turns the transitions off)
const winkTarget =
  "group-hover:opacity-100 group-hover:delay-[65ms] group-focus-visible:opacity-100 group-focus-visible:delay-[65ms] group-active:opacity-100 group-active:delay-[65ms]";
const closeTarget =
  "group-hover:scale-y-0 group-focus-visible:scale-y-0 group-active:scale-y-0";

interface BracesLogoProps {
  variant: LogoVariant;
  className?: string;
}

/** Curly braces with a face: open eyes at rest, winks on hover/focus. Colors follow the theme. */
const BracesLogo = ({ variant, className }: BracesLogoProps) => {
  const dot = variant === "dot";
  return (
    <svg
      viewBox="0 0 320 320"
      aria-hidden="true"
      focusable="false"
      className={cx(
        "h-[34px] w-[34px] shrink-0 text-brand single:h-[26px] single:w-[26px]",
        className,
      )}
    >
      {/* the plain variant sits a bit higher in its box, so the braces stay centered */}
      <g
        transform={dot ? "translate(-44 -68)" : "translate(-44 -86)"}
        fill="currentColor"
      >
        <path d={LEFT_BRACE} />
        <path d={RIGHT_BRACE} />
        <rect
          x="142.8"
          y="215.6"
          width="37.3"
          height="64.1"
          rx="18.65"
          transform="rotate(-8.5 161.5 247.65)"
        />
        {/* scale the group, so the rect keeps its own rotate() */}
        <g
          className={cx(
            "origin-center transition-transform duration-100 ease-out [transform-box:fill-box]",
            closeTarget,
          )}
        >
          <rect
            x="216"
            y="204.6"
            width="37.3"
            height="64.1"
            rx="18.65"
            transform="rotate(-8.5 234.6 236.65)"
          />
        </g>
        <path
          d="M212 238.7C215.9 213.9 248.1 208.8 259.4 230.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="19"
          strokeLinecap="round"
          className={cx(
            "opacity-0 transition-opacity duration-[85ms]",
            winkTarget,
          )}
        />
        {dot && (
          <circle
            cx="334"
            cy="109.5"
            r="24"
            className="fill-logo-dot animate-logo-float"
          />
        )}
      </g>
    </svg>
  );
};

interface LogoProps {
  label?: string;
  className?: string;
  markClassName?: string;
}

/** «andrea.» logo with the braces mark. */
export const Logo = ({ label, className, markClassName }: LogoProps) => (
  <a
    className={cx(
      interactive,
      "group flex items-center gap-2.5 single:gap-1.5 text-[29px] font-bold leading-none tracking-[-0.075em] compact:text-[26px] tight:text-[23px] single:text-[24px]",
      className,
    )}
    href="#home"
    aria-label={label}
  >
    <BracesLogo variant={LOGO_VARIANT} className={markClassName} />
    {/* font:inherit so old global span styles can't touch it */}
    <span className="[font:inherit]">
      andrea<span className="text-pop">.</span>
    </span>
  </a>
);
