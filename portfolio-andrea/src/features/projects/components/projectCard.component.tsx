import { ReactNode } from "react";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { Icon } from "../../../components/ui/icon.component";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";
import { PreviewImage } from "../services/interfaces";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  /** Ruta de la ficha de detalle. */
  href: string;
  /** Clase de la ilustración (voice, trend, pirate, math). */
  posterClassName: string;
  /** Ilustración decorativa de la portada. */
  poster: ReactNode;
  /**
   * Captura real: aparece con un fundido al pasar el ratón o enfocar con teclado.
   * Sin movimiento el cambio es instantáneo. En pantallas táctiles se mantiene la ilustración
   * (la captura se ve dentro de la ficha).
   */
  previewImage?: PreviewImage;
  /** Retraso de la entrada al hacer scroll (las tarjetas pares entran un poco después). */
  revealDelay?: number;
}

export const ProjectCard = ({ title, subtitle, href, posterClassName, poster, previewImage, revealDelay = 0 }: ProjectCardProps) => {
  const ref = useReveal<HTMLAnchorElement>({ delay: revealDelay });
  return (
    <SmartLink ref={ref} href={href} className="project">
      <div className={cx("poster", posterClassName)} aria-hidden="true">
        {poster}
        {previewImage && (
          <img
            className="preview"
            src={previewImage.src}
            width={previewImage.width}
            height={previewImage.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="caption">
        <div>
          <h3>{title}</h3>
          <span>{subtitle}</span>
        </div>
        <Icon name="ne" />
      </div>
    </SmartLink>
  );
};
