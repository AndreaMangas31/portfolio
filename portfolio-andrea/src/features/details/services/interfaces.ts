import { AvatarName } from "../../../assets/avatars/avatars";
import { DetailLink } from "../../projects/services/interfaces";

/** Bloque de una ficha: título, línea mono opcional, párrafos y/o lista. */
export interface DetailBlock {
  title: string;
  meta?: string;
  paragraphs?: string[];
  bullets?: string[];
}

/** Imagen de una ficha (captura, publicación…), opcionalmente enlazada. */
export interface DetailFigure {
  src: string;
  width: number;
  height: number;
  alt: string;
  href?: string;
}

export interface DetailPage {
  title: string;
  /** Texto destacado bajo el título. */
  description: string;
  /** Rótulo manuscrito de la cabecera de la ficha. */
  scene: string;
  avatar: AvatarName;
  /** Párrafos extra bajo la descripción (texto del portfolio anterior). */
  intro?: string[];
  /** Etiquetas en mono bajo la introducción. */
  facts?: string[];
  blocks: DetailBlock[];
  figures?: DetailFigure[];
  links: DetailLink[];
  /** Muestra las publicaciones de ASD en LinkedIn. */
  posts?: boolean;
}
