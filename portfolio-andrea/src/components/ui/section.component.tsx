import { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/generalFunctions.utils";

/** Etiqueta mono en mayúsculas con el prefijo «//» del diseño. */
export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <div className="label">{children}</div>
);

interface SectionTitleProps {
  /** Texto principal del título. */
  children: ReactNode;
  /** Parte resaltada en verde (`<em>`), opcional. */
  highlight?: ReactNode;
  /** Punto final de color, como en «Let’s talk.». */
  dot?: boolean;
  /** Fuerza el resaltado en una línea nueva. */
  breakBefore?: boolean;
}

export const SectionTitle = ({ children, highlight, dot, breakBefore }: SectionTitleProps) => (
  <h2>
    {children}
    {highlight && (
      <>
        {breakBefore ? <br /> : " "}
        <em>{highlight}</em>
      </>
    )}
    {dot && <span>.</span>}
  </h2>
);

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
  /** Clases del contenedor interior `.wrap` (ancho máximo 1190px). */
  wrapClassName?: string;
  /** Contenido fuera del `.wrap` (p. ej. el pie dentro de contacto). */
  after?: ReactNode;
}

/** Sección de la portada: ancla con id y contenedor centrado. */
export const Section = ({ id, wrapClassName, children, after, ...rest }: SectionProps) => (
  <section id={id} {...rest}>
    <div className={cx("wrap", wrapClassName)}>{children}</div>
    {after}
  </section>
);
