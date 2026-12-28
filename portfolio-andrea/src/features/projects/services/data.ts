import { site } from "../../../config/site";
import bestoFriendoPreview from "../../../assets/projects/besto-friendo.webp";
import intellitrendsPreview from "../../../assets/projects/intellitrends.webp";
import mathGamePreview from "../../../assets/projects/math-game.webp";
import onePiecePreview from "../../../assets/projects/one-piece.webp";
import onePieceCover from "../../../assets/projects/one-piece-cover.webp";
import onePieceCoverStill from "../../../assets/projects/one-piece-cover-still.webp";
import mathGameCover from "../../../assets/projects/math-game-cover.webp";
import mathGameCoverStill from "../../../assets/projects/math-game-cover-still.webp";
import { Interest, PersonalProject, ProjectExperience, Skill } from "./interfaces";

/** TFG report on Drive (used to come from VITE_DRIVE_TFG_LINK, now fixed). */
export const tfgThesisUrl =
  "https://drive.google.com/file/d/1zsIWXga0aYoxVeP5Vv0zoCTcq7k_-Ld_/view?usp=sharing";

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
    slug: "besto-friendo",
    subtitle: "Voice assistant · Next.js, FastAPI & Hermes",
    question: "Could I practise Japanese and control my TV with the same voice assistant?",
    summary:
      "I built three modes for conversation, Japanese practice and home controls. A Hermes agent identifies the intent of each request. The interface lets me switch tasks without leaving the conversation.",
    stack: ["Next.js", "FastAPI", "Hermes"],
    poster: "voice",
    preview: {
      src: bestoFriendoPreview,
      width: 1160,
      height: 663,
      alt: "Besto Friendo app: a glossy dark-blue orb with two eyes on a light background, inviting you to press it and talk",
    },
    links: [
      { label: "Launch app", href: "https://besto-friendo.vercel.app/" },
      { label: "GitHub", href: `${site.github}/besto-friendo` },
    ],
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
    slug: "intellitrends",
    subtitle: "Tech news feed · TypeScript, FastAPI & SSE",
    question: "I wanted to catch up on tech news without opening three separate feeds.",
    summary:
      "My FastAPI backend gathers stories from Hacker News, Reddit and Product Hunt in parallel. The Next.js dashboard shows the stories and streams a summary from Groq using server-sent events.",
    stack: ["Next.js", "TypeScript", "FastAPI", "SSE"],
    poster: "trend",
    preview: {
      src: intellitrendsPreview,
      width: 1160,
      height: 663,
      alt: "IntelliTrends dashboard in dark mode with trending columns for Hacker News, Reddit and Dev Community and a Generate Brief button",
    },
    links: [
      { label: "Launch app", href: "https://ai-dashboard-tendencies.vercel.app/" },
      { label: "GitHub", href: `${site.github}/ai-dashboard-tendencies` },
    ],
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
    slug: "one-piece",
    subtitle: "Interactive catalogue · React & TypeScript",
    question: "Could browsing character data feel like exploring a favourite series?",
    summary:
      "I used React and TypeScript to turn REST API data into a responsive catalogue of characters and Devil Fruits. I designed the layout in Tailwind so each entry stays readable on a phone.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    poster: "image",
    cover: { animated: onePieceCover, still: onePieceCoverStill, width: 848, height: 480 },
    preview: {
      src: onePiecePreview,
      width: 1160,
      height: 663,
      alt: "One Piece Explorer landing page: the One Piece logo over the sea with the Going Merry sailing on the waves",
    },
    links: [{ label: "Explore the catalogue", href: "https://one-piece-landing.vercel.app/" }],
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
    slug: "math-game",
    subtitle: "Adaptive maths game · GDevelop & Figma",
    question: "My first design tests involved kids playing a maths game.",
    summary:
      "For my Multimedia Engineering degree, I mapped the learning journey, designed the screens and programmed the game in GDevelop. I used adaptive difficulty and tested the experience with children.",
    stack: ["GDevelop", "Figma", "User research"],
    poster: "image",
    cover: { animated: mathGameCover, still: mathGameCoverStill, width: 848, height: 480 },
    preview: {
      src: mathGamePreview,
      width: 1160,
      height: 663,
      alt: "Math serious game screen: a starry space scene where the guide character Alex says, in Spanish, that you will travel through space and learn together",
    },
    links: [
      { label: "Read the thesis", href: tfgThesisUrl },
      { label: "My degree", href: "/multimedia-engineering" },
      { label: "Teaching", href: "/experience/teaching" },
    ],
    name: "Math Serious Game (TFG)",
    period: "Degree project",
    description:
      "End-to-end serious game that teaches mathematics to children through play. I owned UX research (personas, journeys), Figma/Adobe UI, GDevelop logic with adaptive difficulty, and tests with real users.",
    link: "/multimedia-engineering",
    photo: "/tfg-image.png",
    tags: ["UX/UI", "GDevelop", "Pedagogy"],
  },
];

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

/** Intereses en el orden de los botones del diseño. */
export const personalInterests: Interest[] = [
  {
    name: "Anime & Video Games",
    label: "Anime & video games",
    description:
      "I’m passionate about immersive stories and expressive art styles. Anime and games inspire me to think creatively and explore unique worlds.",
    story:
      "One Piece got me curious about building a world you could browse. So I made an explorer for its characters and Devil Fruits.",
    related: { label: "Visit the explorer", href: "/projects/one-piece" },
    callout: "One more level?",
  },
  {
    name: "Drawing",
    label: "Drawing",
    description:
      "I enjoy sketching and digital illustration — it helps me relax and express ideas visually beyond the screen.",
    story:
      "I like to sketch an idea before opening Figma. Drawing lets me play with expressions, shapes and colour without worrying about a grid.",
    related: { label: "From sketch to interface", href: "/coding-design" },
    callout: "Pencil first!",
  },
  {
    name: "Travel & Nature",
    label: "Travel & nature",
    description:
      "I like discovering new places and cultures — it helps me find inspiration and fresh perspectives.",
    story:
      "A walk somewhere new gives me time to look around. I notice the colours of a trail, a street sign or a hand-drawn map.",
    related: { label: "How I learnt to design", href: "/multimedia-engineering" },
    callout: "Outside for a bit!",
  },
  {
    name: "UI/UX Design",
    label: "UI/UX design",
    description:
      "I love crafting interfaces that feel intuitive and visually consistent, combining aesthetics and usability.",
    story:
      "I love the small decisions that make an interface feel obvious. In my maths game, I could see exactly where kids got stuck.",
    related: { label: "See the game", href: "/projects/math-game" },
    callout: "Try it out!",
  },
  {
    name: "Web Performance Optimization",
    label: "Web performance",
    description:
      "I enjoy experimenting with performance audits and improving loading speed through code optimization.",
    story:
      "I like finding the reason a page feels slow. I follow a click through the network requests, the data and the render, then measure it again.",
    related: { label: "Explore my stack", href: "/toolkit" },
    callout: "Every ms counts.",
  },
  {
    name: "AI Tools & Automation",
    label: "AI & automation",
    description:
      "Exploring ways to integrate AI into development workflows to save time and improve creativity.",
    story:
      "I build agents at work and experiment at home. My voice assistant can practise Japanese with me and control the TV.",
    related: { label: "Meet Besto Friendo", href: "/projects/besto-friendo" },
    callout: "Hey, Besto!",
  },
];
