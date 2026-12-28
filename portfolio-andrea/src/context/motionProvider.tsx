import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { MotionContext } from "./motion.context";

const reducedQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");

/** Site-wide motion: pause button + prefers-reduced-motion. Sets `enabled` or `still` on <html>. */
export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const [motion, setMotion] = useState(() => !reducedQuery().matches);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("enabled", motion);
    root.classList.toggle("still", !motion);
    if (!motion) document.getAnimations?.().forEach((animation) => animation.cancel());
  }, [motion]);

  useEffect(() => {
    const media = reducedQuery();
    const follow = () => setMotion(!media.matches);
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  const toggle = useCallback(() => setMotion((value) => !value), []);
  const value = useMemo(() => ({ motion, toggle }), [motion, toggle]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
};
