export type CaseVisual = "compare" | "timeline" | "merge" | "layers";

export interface ImpactCase {
  id: string;
  /** Small mono line on the tab, e.g. "Technical debt". */
  topic: string;
  /** Tab headline on desktop. */
  headline: string;
  /** Short tab label on mobile. */
  short: string;
  /** Mono line on the visual. */
  caption: string;
  value: string;
  unit: string;
  visual: CaseVisual;
  title: string;
  paragraphs: string[];
  /** Optional LinkedIn post that backs the case. */
  link?: { label: string; href: string };
}

export const impactCopy = {
  label: "Case studies · ASD",
  tabsLabel: "Engineering decisions",
};

export const impactCases: ImpactCase[] = [
  {
    id: "refactor",
    topic: "Technical debt",
    headline: "80% fewer errors",
    short: "Refactor",
    caption: "After the refactor",
    value: "80%",
    unit: "fewer errors",
    visual: "compare",
    title: "Why I paused new features",
    paragraphs: [
      "Our MVP was selling, and the feature requests kept coming. Each new addition made it harder to fix the **shortcuts we’d taken to launch**.",
      "When I became Tech Lead, I **paused feature work** so the team could refactor the codebase. In November we recorded **80% fewer errors** than in March. Sales grew too.",
      "The code became **readable and reusable**, and the UI got better too: users told us it was a **big change**, easier and simpler to use. We still make small tweaks as new features land.",
    ],
  },
  {
    id: "launch",
    topic: "Product delivery",
    headline: "3 months to launch",
    short: "Launch",
    caption: "Delivered on time",
    value: "3",
    unit: "months to launch",
    visual: "timeline",
    title: "Turning a tight deadline into a plan",
    paragraphs: [
      "The Product Owners outlined what customers needed. I used those priorities to plan the **next three months** of work with the team.",
      "We **launched on time**. Both existing and new customers bought the product, and the launch **exceeded expectations**.",
    ],
    link: {
      label: "See the launch",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7513199528448122880/",
    },
  },
  {
    id: "platform",
    topic: "Architecture",
    headline: "One platform",
    short: "Platform",
    caption: "Work in progress",
    value: "One",
    unit: "platform",
    visual: "merge",
    title: "Bringing our products together",
    paragraphs: [
      "We’re unifying our software suites in **one application**. I work on the architecture and lead discussions about the **trade-offs** behind each technical choice.",
      "We’re using **AI** to speed up development. I’m building **security and shared coding practices** into the work from day one, mindful of what we learned from our MVP.",
    ],
    link: {
      label: "See the suite",
      href: "https://www.linkedin.com/posts/asd-2026-ugcPost-7539684826014990337-uq73/",
    },
  },
  {
    id: "pqc",
    topic: "Security",
    headline: "Post-quantum encryption",
    short: "Post-quantum",
    caption: "Work in progress",
    value: "3",
    unit: "areas covered",
    visual: "layers",
    title: "Getting ready for quantum computers",
    paragraphs: [
      "As CTO, I decided we’re moving to **post-quantum encryption**. Data encrypted today could be decrypted by future quantum computers, so I want us ready before that happens.",
      "The change covers three areas: **data in transit**, **passwords** and **storage on AWS**. It’s **work in progress**.",
    ],
  },
];

/** Bug comparison for the refactor case: November 2025 vs March 2025 (the baseline). */
export const bugComparison = [
  { label: "March 2025", bar: "w-[64cqw] opacity-40" },
  { label: "November 2025", bar: "w-[12.8cqw]" },
];

/** Areas covered by the post-quantum encryption case. */
export const pqcLayers = ["In transit", "Passwords", "AWS storage"];
