import { Card } from "../../../utils/interfaces";

export interface Project {
  id: string;
  name: string;
  photo: string;
  shortVideo: string;
  description: string;
  link: string;
}

/** Cover art per project: css art, or "image" for a picture (see `cover`). */
export type ProjectCoverKind = "voice" | "trend" | "image";

/** Detail link: "/route", "#anchor" or external URL. */
export interface DetailLink {
  label: string;
  href: string;
}

/** Animated cover loop plus its still frame (shown when motion is off). */
export interface ProjectCoverImages {
  animated: string;
  still: string;
  width: number;
  height: number;
  /** What the illustration shows. Empty when the card already says it all. */
  alt?: string;
}

export interface PreviewImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Demo recording on top of a detail. Only downloads once the detail opens. */
export interface ProjectVideo {
  src: string;
  width: number;
  height: number;
  /** What happens in the video, in first person. */
  alt: string;
}

/** Everything the project detail dialog shows. Personal projects and tools both fit it. */
export interface ProjectDetailContent {
  slug: string;
  name: string;
  period: string;
  /** Lead line, bold in the detail. */
  question: string;
  summary: string;
  /** Extra paragraph under the summary. */
  description?: string;
  stack: string[];
  tags?: string[];
  poster: ProjectCoverKind;
  cover?: ProjectCoverImages;
  /** Demo video, shown instead of the cover. */
  video?: ProjectVideo;
  /** Real screenshot under the text. */
  preview?: PreviewImage;
  /** "contain" shows the whole cover picture in the detail (real screenshots). Default crops to fill. */
  previewFit?: "contain";
  links: DetailLink[];
  /** Shows a "Private repo" note instead of the links. */
  isPrivate?: boolean;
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
  poster: ProjectCoverKind;
  /** Picture cover (when poster is "image"). Decorative, so alt is "". */
  cover?: ProjectCoverImages;
  /** Real screenshot shown on card hover/focus. */
  preview: PreviewImage;
  links: DetailLink[];
}
