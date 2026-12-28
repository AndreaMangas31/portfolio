/** Curva y duración de las entradas del diseño. */
const ENTER_EASING = "cubic-bezier(.17,.8,.25,1)";
const ENTER_DURATION = 570;

/** El movimiento está activo si <html> tiene la clase `enabled` (la pone MotionProvider). */
export const isMotionEnabled = (): boolean =>
  document.documentElement.classList.contains("enabled");

interface EnterOptions {
  delay?: number;
  distance?: number;
}

/** Entrada suave (fade + subida) con Web Animations. No hace nada si el movimiento está en pausa. */
export function enter(el: Element | null | undefined, { delay = 0, distance = 14 }: EnterOptions = {}) {
  if (!el || !isMotionEnabled() || !("animate" in el)) return;
  el.animate(
    [
      { opacity: 0, translate: `0 ${distance}px` },
      { opacity: 1, translate: "0 0" },
    ],
    { duration: ENTER_DURATION, delay, easing: ENTER_EASING, fill: "backwards" },
  );
}
