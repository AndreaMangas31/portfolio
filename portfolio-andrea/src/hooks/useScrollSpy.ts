import { RefObject, useEffect, useState } from "react";

/** Id de la última sección cuyo borde superior ha pasado el 44 % de la ventana. */
export function useActiveSection(): string | undefined {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
      const current = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.44).pop();
      setActive(current?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return active;
}

/** Escala la barra de progreso de lectura sin re-renderizar React. */
export function useScrollProgress(barRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [barRef]);
}
