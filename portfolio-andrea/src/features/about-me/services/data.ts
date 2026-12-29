import { IconName } from "../../../components/ui/icon.component";

export interface AboutPath {
  label: string;
  /** "/route" opens a detail, "#anchor" scrolls to a section. */
  href: string;
  icon: IconName;
}

export const aboutParagraphs: string[] = [
  "At IES Laietània in Badalona, I taught **maths, physics and computer science**. When a student got stuck, I had to **find another way to explain** the idea.",
  "For my **Multimedia Engineering** degree at La Salle Barcelona, I made a **game** that helps kids practise maths. Watching them play taught me **which parts of the interface made sense** and which needed work.",
  "That’s still where I start when I design software. **Where does someone get stuck**, and what would help them move forward?",
  "I’ve always known I like **teaching, leading and guiding** people. That’s why I’m doing an **MBA at EAE Business School**: to keep getting better at it.",
];

/** «About me» shortcuts (they replace the old flip cards). */
export const aboutPaths: AboutPath[] = [
  { label: "Multimedia Engineering", href: "/multimedia-engineering", icon: "ne" },
  { label: "Experience overview", href: "/experience", icon: "ne" },
  { label: "3 software companies", href: "#work", icon: "down" },
  { label: "Coding & Design", href: "/coding-design", icon: "ne" },
];
