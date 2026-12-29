import { useEffect, useRef } from "react";
import { fadeUpEnter } from "../utils/motion.utils";

interface RevealOptions {
  delay?: number;
  distance?: number;
  /** Inner element (e.g. "img") that comes in a bit later. */
  innerSelector?: string;
}

/** Reveals an element once when it scrolls in. Also adds `seen`, which kicks off its css animations. */
export function useReveal<T extends HTMLElement>({ delay = 0, distance = 24, innerSelector }: RevealOptions = {}) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.disconnect();
          el.classList.add("seen");
          fadeUpEnter(el, { delay, distance });
          if (innerSelector) fadeUpEnter(el.querySelector(innerSelector), { delay: 120, distance: 44 });
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, distance, innerSelector]);
  return ref;
}
