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

/** CSS poster art per project. */
export type PosterKind = "voice" | "trend" | "pirate" | "math";

/** Detail link: "/route", "#anchor" or external URL. */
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
  /** Detail route: /projects/:slug */
  slug: string;
  /** Line under the card title. */
  subtitle: string;
  /** The question behind the project (bold in the detail). */
  question: string;
  /** New summary (CV 2026). `description` keeps the old portfolio text. */
  summary: string;
  stack: string[];
  poster: PosterKind;
  /** Real screenshot shown on card hover/focus. */
  preview: PreviewImage;
  links: DetailLink[];
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface Interest {
  /** Nombre completo (portfolio anterior). */
  name: string;
  /** Texto del portfolio anterior. */
  description: string;
  /** Texto corto del botón. */
  label: string;
  /** Relato del rediseño. */
  story: string;
  /** Enlace relacionado ("/ruta" de una ficha). */
  related: DetailLink;
  /** Nota manuscrita del bocadillo. */
  callout: string;
}
