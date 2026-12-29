import { interactive } from "../ui/styles";
import { cx } from "../../utils/generalFunctions.utils";

const PETALS = [0, 45, 90, 135];

interface LogoProps {
  label?: string;
  className?: string;
  bloomClassName?: string;
}

/** «andrea.» logo, the flower spins on hover. */
export const Logo = ({ label, className, bloomClassName }: LogoProps) => (
  <a
    className={cx(
      interactive,
      "group flex items-center gap-2.5 single:gap-1.5 text-[29px] font-bold leading-none tracking-[-0.075em] compact:text-[26px] tight:text-[23px] single:text-[24px]",
      className,
    )}
    href="#home"
    aria-label={label}
  >
    <span
      className={cx(
        "grid h-[34px] w-[34px] rotate-[12deg] place-items-center transition-transform duration-[650ms] ease-[ease] group-hover:rotate-[102deg] single:h-[26px] single:w-[26px]",
        bloomClassName,
      )}
      aria-hidden="true"
    >
      {PETALS.map((deg) => (
        <span
          key={deg}
          className="[font-size:inherit] h-[34px] w-[7px] rounded-[6px] bg-brand [grid-area:1/1] single:h-[26px] single:w-[5.5px]"
          style={{ transform: `rotate(${deg}deg)` }}
        />
      ))}
    </span>
    {/* font:inherit so old global span styles can't touch it */}
    <span className="[font:inherit]">
      andrea<span className="text-pop">.</span>
    </span>
  </a>
);
