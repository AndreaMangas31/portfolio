import { Lock } from "lucide-react";
import { cx } from "../../../utils/generalFunctions.utils";

/** Small "Private repo" note for projects whose code isn't public. */
export const PrivateRepoNote = ({ className }: { className?: string }) => (
  <span className={cx("flex flex-none items-center gap-1.5 font-mono text-[13px] text-soft", className)}>
    <Lock className="h-[14px] w-[14px]" aria-hidden="true" />
    Private repo
  </span>
);
