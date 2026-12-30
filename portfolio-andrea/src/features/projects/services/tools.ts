import { site } from "../../../config/site";
import { ProjectCoverImages, ProjectDetailContent } from "./interfaces";
import agentMonitorCover from "../../../assets/projects/agent-monitor-cover.webp";
import agentMonitorCoverStill from "../../../assets/projects/agent-monitor-cover-still.webp";
import flauncherPhoto from "../../../assets/projects/flauncher-photo.webp";
import savingsCover from "../../../assets/projects/savings-manager-cover.webp";
import savingsCoverStill from "../../../assets/projects/savings-manager-cover-still.webp";
import agentMonitorDemo from "../../../assets/projects/agent-monitor-demo.mp4";
import savingsDemo from "../../../assets/projects/savings-manager-demo.mp4";

/** Tools I built for myself: a card in the projects grid plus the same detail as the other projects. */
export interface ToolProject extends ProjectDetailContent {
  id: string;
  /** Line under the card title. */
  subtitle: string;
  /** Cover loop of what the tool does, or a real screenshot. */
  cover: ProjectCoverImages;
}

// covers are rendered at 2x the card size
const coverSize = { width: 1696, height: 960 };
const demoSize = { width: 1280, height: 800 };

export const agentMonitor: ToolProject = {
  id: "agent-monitor",
  slug: "agent-monitor",
  name: "Agent monitor",
  subtitle: "A live panel for my agents · demo with sample data",
  period: "2026",
  question: "I wanted to see what all my AI agents were up to without asking each one.",
  summary:
    "My agents **post their own updates** (started, step, waiting, finished or error) and their routines to a **FastAPI backend on Postgres**. The panel refreshes the feed every few seconds, shows who's **waiting on me** and can send a short list of **signed commands**, like running a routine or stopping one.",
  description:
    "There's also a **3D farm** made with React Three Fiber: an agent sits at the table while it works and goes home after half an hour of silence. The demo runs on **sample data**.",
  stack: ["React", "TypeScript", "FastAPI", "Postgres", "React Three Fiber"],
  poster: "image",
  cover: {
    animated: agentMonitorCover,
    still: agentMonitorCoverStill,
    ...coverSize,
    alt: "An illustration of my agent panel: little bots sending updates to a live feed",
  },
  video: {
    src: agentMonitorDemo,
    ...demoSize,
    alt: "A demo of my agent panel: I click through my agents' feed and routines, then switch to the 3D farm",
  },
  links: [],
  isPrivate: true,
};

export const flauncher: ToolProject = {
  id: "flauncher",
  slug: "flauncher",
  name: "FLauncher",
  subtitle: "My Android TV launcher · Flutter & Dart",
  period: "2026",
  question: "I wanted a TV home screen that felt like mine and ran smoothly on an old 32-bit TV.",
  summary:
    "I forked FLauncher, an open-source **Flutter launcher** for Android TV. I added a **weekly recommendations row** that reads a JSON feed and keeps the last good copy when the network fails, plus **HDMI inputs** and a Wi-Fi shortcut next to the settings.",
  description:
    "I also tuned it for a TV with 1.8 GB of RAM: a **48 MB image cache**, cheaper focus changes and a 32-bit APK that **GitHub Actions** builds on every push. Every Friday Senku, my coding agent, updates the picks.",
  stack: ["Flutter", "Dart", "Android TV", "GitHub Actions"],
  poster: "image",
  cover: {
    // real screenshot, so the still is the same file
    animated: flauncherPhoto,
    still: flauncherPhoto,
    ...coverSize,
    alt: "A screenshot of my TV launcher: my apps, the HDMI input and Senku's weekly picks on the Emerald Shrine background",
  },
  // real screenshot: show all of it in the detail, clock included
  previewFit: "contain",
  links: [{ label: "GitHub", href: `${site.github}/flauncher` }],
};

export const savingsManager: ToolProject = {
  id: "savings-manager",
  slug: "savings-manager",
  name: "Savings manager",
  subtitle: "A calm savings dashboard · demo with sample data",
  period: "2025–2026",
  question: "I wanted one calm place for my accounts, budgets and savings goals.",
  summary:
    "Savings Atlas is a **React and TypeScript** dashboard with an **Express API** on top of **Supabase**. It has a real login, **greets me by name** and shows my balance, monthly budgets, goals and alerts.",
  description:
    "I can add transactions, **import a CSV** from the bank and move money between accounts. The demo runs on **sample data**.",
  stack: ["React", "TypeScript", "Express", "Supabase", "Tailwind CSS"],
  poster: "image",
  cover: {
    animated: savingsCover,
    still: savingsCoverStill,
    ...coverSize,
    alt: "An illustration of my savings dashboard: coins dropping into a piggy bank while a goal ring fills up",
  },
  video: {
    src: savingsDemo,
    ...demoSize,
    alt: "A demo of my savings dashboard: I sign in, it welcomes me by name, then I scroll through my budgets and goals and open my transactions",
  },
  links: [],
  isPrivate: true,
};

export const toolProjects: ToolProject[] = [agentMonitor, flauncher, savingsManager];
