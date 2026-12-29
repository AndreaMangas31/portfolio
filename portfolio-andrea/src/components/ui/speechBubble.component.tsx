import { ReactNode, Ref } from "react";
import { cx } from "../../utils/generalFunctions.utils";

const variants = {
  // big bubble over the experience guide
  speech: cx(
    "absolute left-[6%] top-[6%] z-[1] max-w-[70%] rotate-[-3deg] rounded-[19px_19px_19px_4px] bg-speech-bg px-[21px] py-[17px] text-[length:clamp(15px,1.3vw,19px)] font-bold leading-[1.35] tracking-[-0.025em] text-speech-ink",
    "narrow:max-w-[80%] narrow:px-[15px] narrow:py-[13px] narrow:text-[15px] desk:top-[5%] desk:max-w-[78%] compact:max-w-[86%]",
    "midtab:left-[5%] midtab:top-[5%] midtab:max-w-[88%] midtab:px-[14px] midtab:py-3",
    "single:left-[4%] single:top-[12%] single:max-w-[49%] single:p-3 single:text-[length:clamp(13px,3.8vw,20px)] single:leading-[1.26] xxs:p-2 xxs:text-[12px]",
  ),
  // handwritten note over the interests art
  callout:
    "absolute right-[5%] top-[9%] rotate-[7deg] rounded-[19px_19px_19px_4px] bg-speech-note-bg px-4 py-[9px] font-pen text-[length:clamp(20px,2.1vw,30px)] font-normal leading-[normal] text-speech-note-ink shadow-[0_5px_16px_theme(colors.speech-note-shadow)] tablet:top-[5%] single:right-[4%] single:top-[10%] single:px-[11px] single:py-[5px]",
  // handwritten note over the leadership art (cqw = % of the art width, parent is @container)
  note: "absolute right-[-1%] top-[5%] rotate-[7deg] whitespace-nowrap rounded-[6cqw_6cqw_6cqw_0.6cqw] bg-white px-[5cqw] py-[2.5cqw] font-pen text-[length:7cqw] font-normal leading-none text-lead-note-ink shadow-[0_6px_18px_theme(colors.lead-note-shadow),0_1px_3px_theme(colors.lead-note-shadow-soft)] single:right-[-4%] single:top-0",
};

interface SpeechBubbleProps {
  children: ReactNode;
  /** `speech`: big bubble (experience). `callout`: handwritten note (interests). `note`: handwritten note (leadership). */
  variant?: keyof typeof variants;
  /** Announce changes to screen readers. */
  live?: boolean;
  bubbleRef?: Ref<HTMLDivElement>;
}

export const SpeechBubble = ({ children, variant = "speech", live, bubbleRef }: SpeechBubbleProps) => (
  <div ref={bubbleRef} className={variants[variant]} aria-live={live ? "polite" : undefined}>
    {children}
  </div>
);
