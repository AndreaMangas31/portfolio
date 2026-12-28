import { Card } from "../../../utils/interfaces";

export interface Project {
  id: string;
  name: string;
  photo: string;
  shortVideo: string;
  description: string;
  link: string;
}

export interface ProjectExperience extends Card {
  company: string;
  role: string;
  period: string;
}

/** Ilustración CSS de la portada de cada proyecto. */
export type PosterKind = "voice" | "trend" | "pirate" | "math";

/** Enlace de una ficha: "/ruta" interna, "#ancla" o URL externa. */
export interface DetailLink {
  label: string;
  href: string;
}

export interface PreviewImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface PersonalProject extends Card {
  period: string;
  /** Ruta de la ficha: /projects/:slug */
  slug: string;
  /** Línea bajo el título de la tarjeta. */
  subtitle: string;
  /** Pregunta que originó el proyecto (en negrita en la ficha). */
  question: string;
  /** Resumen del rediseño (CV 2026). `description` conserva el texto del portfolio anterior. */
  summary: string;
  stack: string[];
  poster: PosterKind;
  /** Captura real que aparece al pasar el ratón o enfocar la tarjeta. */
  preview: PreviewImage;
  links: DetailLink[];
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface Interest {
  name: string;
  description: string;
}
