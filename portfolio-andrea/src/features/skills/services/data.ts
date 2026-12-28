import { IconName } from "../../../components/ui/icon.component";

export interface StackRow {
  icon: IconName;
  title: string;
  /** Dos líneas de tecnologías. */
  lines: [string, string];
}

/** Resumen del stack (la lista completa está en la ficha /toolkit). */
export const stackRows: StackRow[] = [
  { icon: "code", title: "Front end", lines: ["React · Vue 3 · Next.js", "JavaScript · TypeScript · HTML · CSS"] },
  { icon: "layers", title: "Interface design", lines: ["Design systems · Tailwind CSS", "Figma · WCAG accessibility"] },
  { icon: "term", title: "Integration & delivery", lines: ["Node.js · Python · PostgreSQL", "REST · GraphQL · Git · CI/CD"] },
];
