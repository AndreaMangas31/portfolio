import { site } from "../../../config/site";
import bestoFriendoPreview from "../../../assets/projects/besto-friendo.webp";
import intellitrendsPreview from "../../../assets/projects/intellitrends.webp";
import mathGamePreview from "../../../assets/projects/math-game.webp";
import onePiecePreview from "../../../assets/projects/one-piece.webp";
import onePieceCover from "../../../assets/projects/one-piece-cover.webp";
import onePieceCoverStill from "../../../assets/projects/one-piece-cover-still.webp";
import mathGameCover from "../../../assets/projects/math-game-cover.webp";
import mathGameCoverStill from "../../../assets/projects/math-game-cover-still.webp";
import { PersonalProject } from "./interfaces";

/** TFG report on Drive (used to come from VITE_DRIVE_TFG_LINK, now fixed). */
export const tfgThesisUrl =
  "https://drive.google.com/file/d/1zsIWXga0aYoxVeP5Vv0zoCTcq7k_-Ld_/view?usp=sharing";

export const personalProjects: PersonalProject[] = [
  {
    id: "besto-friendo",
    slug: "besto-friendo",
    subtitle: "Voice assistant · Next.js, FastAPI & Hermes",
    question: "Could I practise Japanese and control my TV with the same voice assistant?",
    summary:
      "I built **three modes** for conversation, Japanese practice and home controls. A **Hermes agent** identifies the intent of each request. The interface lets me switch tasks without leaving the conversation.",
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
      "Voice assistant with conversation, Japanese, and home modes. A **Hermes agent** first runs an AI filter to classify the command — and, because it is Hermes, it keeps learning. Home uses that agent; conversation replies are spoken with **gpt-4o-mini-tts**.",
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
      "My **FastAPI backend** gathers stories from Hacker News, Reddit and Product Hunt in parallel. The Next.js dashboard shows the stories and streams a summary from Groq using **server-sent events**.",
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
      "Aggregates trending stories from Hacker News, Reddit, and Product Hunt into a **live dashboard**, then streams an executive briefing with Groq. Built as a **Next.js 14 + FastAPI** stack with concurrent scrapers, SSE, and a dark responsive layout.",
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
      "I used **React and TypeScript** to turn REST API data into a responsive catalogue of characters and Devil Fruits. I designed the layout in Tailwind so each entry stays **readable on a phone**.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    poster: "image",
    cover: { animated: onePieceCover, still: onePieceCoverStill, width: 1696, height: 960 },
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
      "Interactive One Piece explorer in **React and Tailwind**: REST-driven character and Devil Fruit data, responsive layouts, and a playful UI that shows how I ship product-feeling front-end beyond client work.",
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
      "For my Multimedia Engineering degree, I mapped the learning journey, designed the screens and programmed the game in GDevelop. I used **adaptive difficulty** and **tested the experience with children**.",
    stack: ["GDevelop", "Figma", "User research"],
    poster: "image",
    cover: { animated: mathGameCover, still: mathGameCoverStill, width: 1696, height: 960 },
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
      "**End-to-end serious game** that teaches mathematics to children through play. I owned **UX research** (personas, journeys), Figma/Adobe UI, GDevelop logic with adaptive difficulty, and tests with real users.",
    link: "/multimedia-engineering",
    photo: "/tfg-image.png",
    tags: ["UX/UI", "GDevelop", "Pedagogy"],
  },
];
