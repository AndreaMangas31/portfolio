import { HTMLAttributes, ReactNode } from "react";
import { pageContainer } from "./styles";
import { cx } from "../../utils/generalFunctions.utils";

/** Small mono caps label with the «//» prefix. */
export const SectionLabel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div
    className={cx(
      "flex items-center gap-[9px] font-mono text-[13px] font-normal uppercase tracking-[0.085em] text-brand single:text-[11px]",
      "before:pr-0.5 before:text-[16px] before:tracking-[-0.12em] before:text-pop before:content-['//']",
      className,
    )}
  >
    {children}
  </div>
);

interface SectionTitleProps {
  children: ReactNode;
  /** Green highlighted bit, optional. */
  highlight?: ReactNode;
  /** Puts the highlight on a new line. */
  breakBefore?: boolean;
  className?: string;
  highlightClassName?: string;
}

export const SectionTitle = ({ children, highlight, breakBefore, className, highlightClassName }: SectionTitleProps) => (
  <h2
    className={cx(
      // relative/left + pt instead of margins: same spot, no margin
      "relative left-[-0.044em] pt-[17px] text-[length:clamp(50px,5vw,76px)] font-bold leading-[1.03] tracking-[-0.07em]",
      "single:pt-3 single:text-[length:clamp(38px,10.4vw,55px)]",
      className,
    )}
  >
    {children}
    {highlight && (
      <>
        {breakBefore ? <br /> : " "}
        <em className={cx("not-italic text-brand", highlightClassName)}>{highlight}</em>
      </>
    )}
  </h2>
);

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
  /** Extra classes for the inner centered column. */
  wrapClassName?: string;
  /** Stuff outside the column (e.g. the footer inside contact). */
  after?: ReactNode;
}

/** Home page section: anchor id + centered column. Every section but the hero gets padding and a top line. */
export const Section = ({ id, wrapClassName, className, children, after, ...rest }: SectionProps) => (
  <section
    id={id}
    {...rest}
    className={cx(id !== "home" && "border-t border-t-line py-[100px] compact:py-[74px] single:py-16", className)}
  >
    <div className={cx(pageContainer, wrapClassName)}>{children}</div>
    {after}
  </section>
);
