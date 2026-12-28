import { useEffect, useRef } from "react";
import { enter } from "../utils/motion.utils";

interface RevealOptions {
  delay?: number;
  distance?: number;
  /** Elemento interior (p. ej. "img") que entra después con más recorrido. */
  innerSelector?: string;
}

/**
 * Revela un elemento una sola vez al entrar en pantalla (IntersectionObserver).
 * Añade la clase `seen`, que también dispara las animaciones CSS (barras, gráficas).
 */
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
          enter(el, { delay, distance });
          if (innerSelector) enter(el.querySelector(innerSelector), { delay: 120, distance: 44 });
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, distance, innerSelector]);
  return ref;
}
