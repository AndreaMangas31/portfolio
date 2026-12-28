import { CSSProperties } from "react";

interface SkillBarProps {
  name: string;
  /** 0–100 */
  value: number;
  /** Posición en la lista: escalona la animación de la barra. */
  index?: number;
}

/** Barra de autoevaluación. Se rellena al entrar en pantalla (clase .seen del contenedor). */
export const SkillBar = ({ name, value, index = 0 }: SkillBarProps) => (
  <div className="score" style={{ "--v": `${value}%`, "--n": index } as CSSProperties}>
    <div>
      {name}
      <small>{value}%</small>
    </div>
    <div className="scoreline" aria-hidden="true">
      <b />
    </div>
  </div>
);
