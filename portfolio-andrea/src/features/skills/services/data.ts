import { IconName } from "../../../components/ui/icon.component";

export interface StackRow {
  icon: IconName;
  title: string;
  /** Two lines of tech. */
  lines: [string, string];
}

/** Stack summary (the full list is in the /toolkit detail). */
export const stackRows: StackRow[] = [
  { icon: "code", title: "Front end", lines: ["React · Vue 3 · Next.js", "JavaScript · TypeScript · HTML · CSS"] },
  { icon: "layers", title: "Interface design", lines: ["Design systems · Tailwind CSS", "Figma · WCAG accessibility"] },
  { icon: "term", title: "Integration & delivery", lines: ["Node.js · Python · PostgreSQL", "REST · GraphQL · Git · CI/CD"] },
];
