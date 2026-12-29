import { site } from "../../../config/site";
import { Interest, PersonalProject, ProjectExperience, Skill } from "./interfaces";

export const professionalExperience: ProjectExperience[] = [
  {
    id: "asdaudit",
    name: "ASD Smart Audit Solutions — Auditor & Quality Platform",
    company: "ASD Smart Audit Solutions",
    role: "Team Lead / Lead Front-End Developer",
    period: "2024 - Present",
    description:
      "Lead the shared front-end that powers Auditor, Quality, and Confirmation. I set architecture standards, mentor developers, review production releases, and keep UI, performance, and accessibility consistent across products. I also work with React, AI, and agents on the same platform.",
    link: "https://asdaudit.com/en/",
    photo: "/asd-web.png",
    tags: ["Vue 3", "React", "AI", "Agents"],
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
      "Built the public website and the internal SaaS from scratch: a sales automation product with a scalable React architecture, SEO, and a UI aligned with the brand. Worked with design and backend to ship a cohesive product experience.",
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
      "Shipped modern React interfaces with Tailwind and Node.js, translating Figma and Adobe XD prototypes into accessible, responsive experiences. Improved legacy performance and learned REST integrations on the job.",
    link: "/experience",
    photo: "/off2on-web.png",
    tags: ["React", "Tailwind CSS", "WCAG", "Figma"],
  },
];

export const personalProjects: PersonalProject[] = [
  {
    id: "besto-friendo",
    name: "Besto Friendo",
    period: "2026",
    description:
      "Voice assistant with conversation, Japanese, and home modes. A Hermes agent first runs an AI filter to classify the command — and, because it is Hermes, it keeps learning. Home uses that agent; conversation replies are spoken with gpt-4o-mini-tts.",
    link: "https://besto-friendo.vercel.app",
    github: `${site.github}/besto-friendo`,
    photo: "/besto-friendo.png",
    tags: ["Next.js", "Hermes", "FastAPI", "PWA"],
  },
  {
    id: "intellitrends",
    name: "IntelliTrends",
    period: "2026",
    description:
      "Aggregates trending stories from Hacker News, Reddit, and Product Hunt into a live dashboard, then streams an executive briefing with Groq. Built as a Next.js 14 + FastAPI stack with concurrent scrapers, SSE, and a dark responsive layout.",
    link: "https://ai-dashboard-tendencies.vercel.app/",
    github: `${site.github}/ai-dashboard-tendencies`,
    photo: "/intellitrends.png",
    tags: ["Next.js", "FastAPI", "TypeScript", "AI"],
  },
  {
    id: "one-piece-explorer",
    name: "One Piece Explorer",
    period: "2025 - Present",
    description:
      "Interactive One Piece explorer in React and Tailwind: REST-driven character and Devil Fruit data, responsive layouts, and a playful UI that shows how I ship product-feeling front-end beyond client work.",
    link: "https://one-piece-landing.vercel.app/",
    photo: "/one-piece-project.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "REST"],
  },
  {
    id: "tfg-serious-game",
    name: "Math Serious Game (TFG)",
    period: "Degree project",
    description:
      "End-to-end serious game that teaches mathematics to children through play. I owned UX research (personas, journeys), Figma/Adobe UI, GDevelop logic with adaptive difficulty, and tests with real users.",
    link: "/multimedia-engineering",
    photo: "/tfg-image.png",
    tags: ["UX/UI", "GDevelop", "Pedagogy"],
  },
];

export const initialSoftSkills: Skill[] = [
  { name: "Leadership", percentage: 90 },
  { name: "Team Collaboration", percentage: 87 },
  { name: "Problem-Solving", percentage: 85 },
  { name: "Attention to Detail", percentage: 100 },
  { name: "Adaptability", percentage: 88 },
  { name: "Communication", percentage: 82 },
  { name: "Time Management", percentage: 85 },
  { name: "Mentoring", percentage: 80 },
];

export const techSkills: string[] = [
  "React",
  "Vue 3",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "Tailwind CSS",
  "Design systems",
  "WCAG / Accessibility",
  "Git / CI/CD",
  "REST / GraphQL",
];

export const personalInterests: Interest[] = [
  {
    name: "UI/UX Design",
    description:
      "I love crafting interfaces that feel intuitive and visually consistent, combining aesthetics and usability.",
  },
  {
    name: "Web Performance Optimization",
    description:
      "I enjoy experimenting with performance audits and improving loading speed through code optimization.",
  },
  {
    name: "AI Tools & Automation",
    description:
      "Exploring ways to integrate AI into development workflows to save time and improve creativity.",
  },
  {
    name: "Travel & Nature",
    description:
      "I like discovering new places and cultures — it helps me find inspiration and fresh perspectives.",
  },
  {
    name: "Anime & Video Games",
    description:
      "I’m passionate about immersive stories and expressive art styles. Anime and games inspire me to think creatively and explore unique worlds.",
  },
  {
    name: "Drawing",
    description:
      "I enjoy sketching and digital illustration — it helps me relax and express ideas visually beyond the screen.",
  },
];
