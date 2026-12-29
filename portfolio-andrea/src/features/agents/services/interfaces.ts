import { IconName } from "../../../components/ui/icon.component";

export type AgentId = "zeus" | "thor" | "argos" | "ares";

export interface Agent {
  id: AgentId;
  name: string;
  /** Short role under the name in the selector. */
  role: string;
  icon: IconName;
  /** Mono label above the panel title, e.g. "Thor / Code review". */
  label: string;
  title: string;
  /** Body with key words marked as **this**. */
  body: string;
  animated: string;
  still: string;
}
