/** Easing and duration for entrances. */
const ENTER_EASING = "cubic-bezier(.17,.8,.25,1)";
const ENTER_DURATION = 570;

/** Motion is on when <html> has `enabled` (set by MotionProvider). */
export const isMotionEnabled = (): boolean =>
  document.documentElement.classList.contains("enabled");

interface EnterOptions {
  delay?: number;
  distance?: number;
}

/** Soft fade-up entrance. Does nothing when motion is paused. */
export function fadeUpEnter(el: Element | null | undefined, { delay = 0, distance = 14 }: EnterOptions = {}) {
  if (!el || !isMotionEnabled() || !("animate" in el)) return;
  el.animate(
    [
      { opacity: 0, translate: `0 ${distance}px` },
      { opacity: 1, translate: "0 0" },
    ],
    { duration: ENTER_DURATION, delay, easing: ENTER_EASING, fill: "backwards" },
  );
}
