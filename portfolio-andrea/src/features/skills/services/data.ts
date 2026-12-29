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

export interface Skill {
  name: string;
  percentage: number;
}

export const softSkills: Skill[] = [
  { name: "Leadership", percentage: 90 },
  { name: "Team collaboration", percentage: 87 },
  { name: "Problem-solving", percentage: 85 },
  { name: "Attention to detail", percentage: 100 },
  { name: "Adaptability", percentage: 88 },
  { name: "Communication", percentage: 82 },
  { name: "Time management", percentage: 85 },
  { name: "Mentoring", percentage: 80 },
];
