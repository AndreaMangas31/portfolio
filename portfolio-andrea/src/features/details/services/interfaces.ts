import { AvatarName } from "../../../assets/avatars/avatars";
import { DetailLink } from "../../projects/services/interfaces";

export interface StudyMilestone {
  title: string;
  place: string;
  /** Years, only when the repo has them. */
  period?: string;
  status: "done" | "progress";
  link?: DetailLink;
}

/** Block in a detail: title, optional mono line, paragraphs, list and/or studies timeline. */
export interface DetailBlock {
  title: string;
  meta?: string;
  paragraphs?: string[];
  bullets?: string[];
  studies?: StudyMilestone[];
}

/** Detail image (screenshot, post…), optionally linked. */
export interface DetailFigure {
  src: string;
  width: number;
  height: number;
  alt: string;
  href?: string;
}

export interface DetailPage {
  title: string;
  /** Highlighted text under the title. */
  description: string;
  /** Handwritten label in the detail header. */
  scene: string;
  avatar: AvatarName;
  /** Extra paragraphs under the description (old portfolio text). */
  intro?: string[];
  /** Mono tags under the intro. */
  facts?: string[];
  blocks: DetailBlock[];
  figures?: DetailFigure[];
  links: DetailLink[];
  /** Shows the ASD LinkedIn posts. */
  posts?: boolean;
}
