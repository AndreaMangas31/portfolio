import { ReactNode, Ref } from "react";
import { cx } from "../../utils/generalFunctions.utils";

interface SpeechBubbleProps {
  children: ReactNode;
  /** `speech`: bocadillo grande (experiencia). `callout`: nota manuscrita (intereses). */
  variant?: "speech" | "callout";
  /** Anuncia los cambios a lectores de pantalla. */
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
