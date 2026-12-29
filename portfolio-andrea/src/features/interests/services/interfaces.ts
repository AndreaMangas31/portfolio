import { DetailLink } from "../../projects/services/interfaces";

export interface Interest {
  /** Full name (old portfolio). */
  name: string;
  /** Old portfolio text. */
  description: string;
  /** Short button label. */
  label: string;
  /** Redesign story. */
  story: string;
  /** Related link ("/route" of a detail). */
  related: DetailLink;
  /** Handwritten note in the bubble. */
  callout: string;
}
