import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { MotionContext } from "./motion.context";

const reducedQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");

/**
 * Controla el movimiento de toda la web: el botón de pausa y prefers-reduced-motion.
 * Pone `enabled` o `still` en <html>; `still` apaga animaciones y transiciones por CSS.
 */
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
