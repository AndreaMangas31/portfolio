import { CSSProperties } from "react";

interface SkillBarProps {
  name: string;
  /** 0–100 */
  value: number;
  /** Position in the list, staggers the bar animation. */
  index?: number;
}

/** Self-assessment bar. Fills in when a parent `group` gets `.seen`. */
export const SkillBar = ({ name, value, index = 0 }: SkillBarProps) => (
  <div
    className="flex flex-col gap-[7px] pt-[17px] text-[16px] tracking-[-0.025em] single:pt-3.5 single:text-[15px]"
    style={{ "--v": `${value}%`, "--n": index } as CSSProperties}
  >
    <div className="flex items-center justify-between gap-3">
      {name}
      <small className="font-[Mono] text-[13px] font-normal leading-[normal] text-brand">{value}%</small>
    </div>
    <div className="h-1.5 rounded-md bg-line" aria-hidden="true">
      <span aria-hidden="true" className="block h-full w-[var(--v)] origin-left rounded-md bg-brand group-[.seen]:animate-grow-bar" />
    </div>
  </div>
);
