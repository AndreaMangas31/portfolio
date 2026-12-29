import { cx } from "../../utils/generalFunctions.utils";

/** Tech list in green mono, joined with «·». */
export const Tags = ({ items, className }: { items: readonly string[]; className?: string }) => (
  <div className={cx("font-mono text-[14px] text-brand single:text-[13px]", className)}>{items.join(" · ")}</div>
);
