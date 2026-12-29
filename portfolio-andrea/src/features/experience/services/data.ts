import asdPost1 from "../../../assets/experience/asd-post-1.webp";
import asdPost2 from "../../../assets/experience/asd-post-2.webp";
import asdPost3 from "../../../assets/experience/asd-post-3.webp";
import asdWeb from "../../../assets/experience/asd-web.webp";
import off2onWeb from "../../../assets/experience/off2on-web.webp";
import salescalingWeb from "../../../assets/experience/salescaling-web.webp";
import { ProjectExperience } from "./interfaces";
import { DetailPage } from "../../details/services/interfaces";

/** Year the career started (OFF2ON internship), for "+N years of experience". */
export const CAREER_START_YEAR = 2021;
export const yearsOfExperience = () => new Date().getFullYear() - CAREER_START_YEAR;

export const professionalExperience: ProjectExperience[] = [
  {
    id: "asdaudit",
    name: "ASD Smart Audit Solutions — Auditor & Quality Platform",
    company: "ASD Smart Audit Solutions",
    role: "Team Lead / Lead Front-End Developer",
    period: "2024 - Present",
    description:
      "Lead the **shared front-end** that powers Auditor, Quality, and Confirmation. I set **architecture standards**, mentor developers, review production releases, and keep UI, performance, and accessibility consistent across products. I also work with React, AI, and agents on the same platform.",
    link: "https://asdaudit.com/en/",
    photo: "/asd-web.png",
    tags: ["React", "Vue 3", "AI", "Agents"],
    shortVideo: [
      "https://www.linkedin.com/posts/auditing-software-distributor-sl_asd-auditorcloud-auditoraedadigital-activity-7374695861815107584-7B7p?utm_source=share&utm_medium=member_desktop&rcm=ACoAADVaprkBzhP2Mi9AEsV_JnUUXMEVm5PvlnE",
      "https://www.linkedin.com/posts/auditing-software-distributor-sl_asd-auditorcloud-auditoraedadigital-ugcPost-7376879885149097984-p-_r?utm_source=share&utm_medium=member_desktop&rcm=ACoAADVaprkBzhP2Mi9AEsV_JnUUXMEVm5PvlnE",
      "https://www.linkedin.com/posts/auditing-software-distributor-sl_asd-asdauditorcloud-auditoraedafinanciera-activity-7351563892105330693-IMSu?utm_source=share&utm_medium=member_desktop&rcm=ACoAADVaprkBzhP2Mi9AEsV_JnUUXMEVm5PvlnE",
    ],
    shortVideoThumbnails: [
      "/asd-post-1.png",
      "/asd-post-2.png",
      "/asd-post-3.png",
    ],
  },
  {
    id: "salescaling",
    name: "Salescaling Platform",
    company: "Salescaling",
    role: "Frontend Developer",
    period: "2023 - 2024",
    description:
      "Built the public website and the internal SaaS **from scratch**: a sales automation product with a **scalable React architecture**, SEO, and a UI aligned with the brand. Worked with design and backend to ship a cohesive product experience.",
    link: "https://www.salescaling.com/",
    photo: "/salescaling-web.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "SaaS"],
  },
  {
    id: "off2on",
    name: "OFF2ON (Devio)",
    company: "OFF2ON",
    role: "Front-End Developer",
    period: "2022 - 2023",
    description:
      "Shipped modern React interfaces with Tailwind and Node.js, translating Figma and Adobe XD prototypes into **accessible, responsive experiences**. Improved **legacy performance** and learned REST integrations on the job.",
    link: "/experience",
    photo: "/off2on-web.png",
    tags: ["React", "Tailwind CSS", "WCAG", "Figma"],
  },
];

const previous = (id: string) => professionalExperience.find((item) => item.id === id);

export const asdPosts = [
  {
    label: "Post 01",
    href: "https://www.linkedin.com/posts/auditing-software-distributor-sl_asd-auditorcloud-auditoraedadigital-activity-7374695861815107584-7B7p",
    thumbnail: { src: asdPost1, width: 1200, height: 675 },
  },
  {
    label: "Post 02",
    href: "https://www.linkedin.com/posts/auditing-software-distributor-sl_asd-auditorcloud-auditoraedadigital-ugcPost-7376879885149097984-p-_r",
    thumbnail: { src: asdPost2, width: 1200, height: 667 },
  },
  {
    label: "Post 03",
    href: "https://www.linkedin.com/posts/auditing-software-distributor-sl_asd-asdauditorcloud-auditoraedafinanciera-activity-7351563892105330693-IMSu",
    thumbnail: { src: asdPost3, width: 1200, height: 572 },
  },
];

export interface Job {
  id: string;
  company: string;
  /** Muted text after the company, e.g. "(Devio)". */
  aside?: string;
  meta: string;
  summary: string;
  tags: string[];
  /** Speech bubble line when this job is open. */
  quote: string;
  more: { label: string; href: string };
  /** Optional second link next to `more`, e.g. "Meet the agents". */
  extra?: { label: string; href: string };
  posts?: boolean;
}

/** "My path in tech" accordion, newest first. */
export const jobs: Job[] = [
  {
    id: "asd",
    company: "ASD Smart Audit Solutions",
    meta: "Since 2024 · Now Full Stack Engineer & CTO",
    summary:
      "I build the **AI agents** our developers use every day, from a coding assistant to an AWS alert monitor. I also work on the **shared frontend** for Auditor, Quality and Confirmation.",
    tags: ["React", "Vue 3", "Node.js", "AI agents"],
    quote: "I build tools for the developers I work with.",
    more: { label: "Explore all 3 roles ↗", href: "/experience/asd" },
    extra: { label: "Meet the agents ↓", href: "#agents" },
    posts: true,
  },
  {
    id: "salescaling",
    company: "Salescaling",
    meta: "Full Stack Engineer · 2023 – 2024",
    summary:
      "I built the **public website** and the **sales automation app** from scratch. I worked with design and backend to bring the same visual language to both.",
    tags: ["React", "Node.js", "Tailwind CSS"],
    quote: "I built the marketing site and the app that customers used every day.",
    more: { label: "Role & website ↗", href: "/experience/salescaling" },
  },
  {
    id: "teaching",
    company: "IES Laietània",
    meta: "Secondary school teacher · 2023",
    summary:
      "I taught maths, physics, technology and computer science in Badalona. In my **game programming workshop**, students could play what they had just coded.",
    tags: ["Teaching", "Game development"],
    quote: "I taught students to code their own video games.",
    more: { label: "Explore the workshop ↗", href: "/experience/teaching" },
  },
  {
    id: "off2on",
    company: "OFF2ON",
    aside: "(Devio)",
    meta: "Frontend developer · 2022 – 2023",
    summary:
      "I turned Figma and Adobe XD designs into responsive interfaces, connected them to **REST APIs** and improved **accessibility and performance** in existing applications.",
    tags: ["React", "Tailwind CSS", "WCAG"],
    quote: "I learned to turn a design into an interface that works on any screen.",
    more: { label: "Explore both roles ↗", href: "/experience/off2on" },
  },
];

export const DEFAULT_EXPERIENCE_QUOTE = "Pick a team to hear what I worked on.";

/** Career detail tabs, in order. */
export const careerChapters = [
  { label: "Overview", href: "/experience" },
  { label: "ASD", href: "/experience/asd" },
  { label: "Salescaling", href: "/experience/salescaling" },
  { label: "Teaching", href: "/experience/teaching" },
  { label: "OFF2ON", href: "/experience/off2on" },
];

/** Experience details. Each one mixes the redesign text with the old portfolio one. */
export const careerPages: Record<string, DetailPage> = {
  experience: {
    title: "Overview",
    scene: "My path in tech",
    avatar: "cto",
    description:
      "**The thread through my work is the interface.** I started by implementing designs, then built an **entire sales product** and now work on both **audit software and developer tools**.",
    facts: [
      `+${yearsOfExperience()} years of experience`,
      "3 software companies: OFF2ON (Devio), Salescaling and ASD (Auditing Software Distributor)",
    ],
    intro: [
      "As a Senior Front-End Developer, I combine advanced development, **technical leadership**, and **team management** to ensure solid, scalable, and impactful product deliveries.",
      "I’ve worked with React, Vue 3, and TypeScript, leading cross-team integrations, establishing **coding standards**, and promoting a **feature-based architecture** approach to improve maintainability. I currently **review PRs**, manage **production releases**, and handle complex incidents directly.",
      "I consider myself a developer with a global vision: I understand how technical decisions impact **design, backend, and business**. I enjoy creating interfaces that not only work — but truly add value to the end user.",
    ],
    blocks: [
      {
        title: "Architecture",
        paragraphs: [
          "I group components and data access **by feature**. That keeps the interface, its state and its API calls close together when a workflow changes.",
        ],
      },
      {
        title: "Code reviews",
        paragraphs: [
          "I check **keyboard navigation and loading states** alongside the types and logic. I also help developers get their changes **through CI and into production**.",
        ],
      },
      {
        title: "Teamwork",
        paragraphs: [
          "I use **Scrum and Kanban** to make priorities visible. In workshops and reviews, I try to show how a **technical decision affects the product**.",
        ],
      },
      {
        title: "Key strengths",
        bullets: [
          "**Front-end architecture** based on features and reusable components.",
          "**Technical team management**, mentoring, and strategic code reviews.",
          "Strong **integration knowledge** between front and back (REST, GraphQL, SSR, CI/CD).",
          "Planning and prioritization skills in Agile (SCRUM/Kanban) environments.",
          "Experience designing visual systems with Tailwind, Mantine, Shadcn, PrimeVue, and Material UI.",
        ],
      },
      {
        title: "About me",
        paragraphs: [
          "I am a dedicated developer and team leader with a passion for creating seamless and engaging user experiences. I combine **front-end leadership** with product design, and I apply **AI in real products** — from a voice home assistant (Besto Friendo) to a live tech-news briefing dashboard (IntelliTrends). With expertise in React, Vue.js, JavaScript, TypeScript, HTML, and CSS, I specialize in turning ideas into reality through intuitive and responsive design. Currently, I **lead a team of talented developers** — mainly focused on front-end — ensuring quality, consistency, and innovation across projects. My professional journey is defined by:",
        ],
        bullets: [
          "Crafting **scalable, maintainable, and accessible** components following industry best practices.",
          "Thriving in Agile team environments, utilizing tools like Git and CI/CD pipelines for efficient collaboration.",
          "Delivering high-quality solutions optimized for **performance, accessibility (WCAG standards)**, and user satisfaction.",
          "Let’s create something extraordinary together.",
        ],
      },
    ],
    links: [{ label: "Coding & Design", href: "/coding-design" }],
  },
  "experience/asd": {
    title: "ASD Smart Audit Solutions",
    scene: "My path in tech",
    avatar: "cto",
    description: "Barcelona · Hybrid · July 2024 – Present",
    blocks: [
      {
        title: "CTO & Full Stack Engineer",
        meta: "August 2026 – Present",
        paragraphs: [
          "I set the **technical direction across eight projects** and still write code. I built a **shared agent system** for our developers. One agent coordinates work, another helps with code, a Slack assistant answers common questions and a monitor reports AWS alerts.",
        ],
      },
      {
        title: "Team Lead Manager & Lead Frontend Engineer",
        meta: "February 2025 – August 2026",
        paragraphs: [
          "I moved the frontend to a **feature-based architecture**. We introduced Tailwind, PrimeVue and shadcn alongside existing styles. I ran workshops, reviewed changes and focused the roadmap on **fewer priorities**.",
        ],
        bullets: [
          "Led the transition of the codebase toward a **feature-based architecture**, increasing scalability and reducing technical debt.",
          "Designed a roadmap that enable the team to increase the productivity to a **70%** while maintaining high-quality standards. Focusing on clear objectives and not 5 things at a time.",
          "Implemented **coding standards**, JSDoc comments, and naming conventions to enhance team collaboration.",
          "Introduced and managed the use of Tailwind CSS, Shadcn, PrimeVue, and Material UI, ensuring visual consistency and performance.",
          "Review PRs, fix critical bugs, and oversee production deployments, ensuring quality in every release.",
          "**Mentoring junior developers** and organize internal workshops to improve practices and communication.",
          "Coordinate with design and backend teams to optimize development flows and minimize rework.",
        ],
      },
      {
        title: "Frontend Engineer",
        meta: "July 2024 – February 2025",
        paragraphs: [
          "I worked across design and backend to integrate components from **Vuetify and Headless UI**. I also documented how we comment shared code.",
        ],
      },
      {
        title: previous("asdaudit")?.name ?? "ASD Smart Audit Solutions",
        meta: previous("asdaudit")?.tags?.join(" · "),
        paragraphs: [previous("asdaudit")?.description ?? ""],
      },
    ],
    figures: [{ src: asdWeb, width: 431, height: 202, alt: "ASD Smart Audit Solutions logo", href: "https://asdaudit.com/en/" }],
    posts: true,
    links: [{ label: "ASD website", href: "https://asdaudit.com/en/" }],
  },
  "experience/salescaling": {
    title: "Salescaling",
    scene: "My path in tech",
    avatar: "cto",
    description: "Barcelona · Remote · July 2023 – July 2024",
    blocks: [
      {
        title: "Full Stack Engineer",
        paragraphs: [
          "I built the **public site** and the **SaaS product**, from CRM screens to sales automation. The stack included React, TypeScript, Node.js, Tailwind and Doppler.",
        ],
        bullets: [
          "Create **from scratch** the Saas platform using React with TypeScript and Tailwind CSS. From a complete CRM to a what it is now, a complete sales automation tool.",
          "Developed modular components.",
          "**Supervised the design team** to ensure alignment between UI and technical implementation.",
          "Actively contributed to CI/CD workflows and SCRUM processes.",
          "Fixed bugs and continuously improved performance and user experience.",
          "Participated in component architecture decisions and naming conventions.",
        ],
      },
      {
        title: "Working with design",
        paragraphs: [
          "I supervised design work in **Figma, Illustrator and Adobe XD**. We checked each flow against the working product and shipped updates through CI/CD.",
        ],
      },
      {
        title: previous("salescaling")?.name ?? "Salescaling Platform",
        meta: previous("salescaling")?.tags?.join(" · "),
        paragraphs: [previous("salescaling")?.description ?? ""],
      },
    ],
    figures: [
      {
        src: salescalingWeb,
        width: 1148,
        height: 754,
        alt: "Salescaling app screens: capture calls, analyse them with an activity score and activate follow-up tasks",
      },
    ],
    links: [{ label: "Company website", href: "https://www.salescaling.com/" }],
  },
  "experience/teaching": {
    title: "IES Laietània",
    scene: "My path in tech",
    avatar: "teacher",
    description: "Badalona · January – June 2023",
    blocks: [
      {
        title: "Secondary & baccalaureate teacher",
        paragraphs: [
          "I taught maths, computer science, technology and physics to **more than 150 students**. I prepared materials for different levels, **from ESO to baccalaureate**.",
        ],
        bullets: [
          "Taught mathematics, computer science, technology, and physics.",
          "Developed teaching materials to enhance student learning.",
          "Created a **video game programming workshop** to foster creativity and interest in technology.",
          "Managed large groups (**150+ students**) and strengthened communication skills.",
        ],
      },
      {
        title: "Game programming workshop",
        paragraphs: [
          "I wanted students to see what their code did. Making their own video game gave them an immediate way to **test an idea and try again**.",
        ],
      },
    ],
    links: [{ label: "My maths game", href: "/projects/math-game" }],
  },
  "experience/off2on": {
    title: "OFF2ON · Devio",
    scene: "My path in tech",
    avatar: "cto",
    description: "Barcelona · January 2022 – February 2023",
    blocks: [
      {
        title: "Junior Frontend Developer",
        meta: "August 2022 – February 2023",
        paragraphs: [
          "I built responsive **React** interfaces with Tailwind, integrated **REST endpoints** and improved performance in existing applications. I checked the results against **WCAG** accessibility guidelines.",
        ],
        bullets: [
          "Built modern interfaces using React, Tailwind, and Node.js.",
          "Collaborated with designers using Figma and Adobe XD to define prototypes and user experience.",
          "Implemented **accessibility best practices (WCAG)** and responsive design.",
          "Rapid learning in backend areas and RESTful API integration.",
          "Improved **performance and code structure** in legacy projects.",
        ],
      },
      {
        title: "Frontend internship",
        meta: "January – August 2022",
        paragraphs: [
          "I worked from **Figma and Adobe XD** prototypes, learnt how Node.js served the data and used Git and Doppler with the team.",
        ],
      },
      {
        title: previous("off2on")?.name ?? "OFF2ON (Devio)",
        meta: previous("off2on")?.tags?.join(" · "),
        paragraphs: [previous("off2on")?.description ?? ""],
      },
    ],
    figures: [{ src: off2onWeb, width: 1200, height: 675, alt: "OFF2ON title card: Devio, front-end, 2022–2023" }],
    links: [{ label: "How I work with design", href: "/coding-design" }],
  },
};
