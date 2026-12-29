import { ReactNode, Ref } from "react";
import { cx } from "../../utils/generalFunctions.utils";

interface SpeechBubbleProps {
  children: ReactNode;
  /** `speech`: big bubble (experience). `callout`: handwritten note (interests). */
  variant?: "speech" | "callout";
  /** Announce changes to screen readers. */
  live?: boolean;
  bubbleRef?: Ref<HTMLDivElement>;
}

export const SpeechBubble = ({ children, variant = "speech", live, bubbleRef }: SpeechBubbleProps) => (
  <div
    ref={bubbleRef}
    className={cx(variant)}
    aria-live={live ? "polite" : undefined}
  >
    {children}
  </div>
);
