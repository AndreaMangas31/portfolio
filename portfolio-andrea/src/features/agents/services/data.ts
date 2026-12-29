import zeus from "../../../assets/agents/zeus.webp";
import zeusStill from "../../../assets/agents/zeus-still.webp";
import thor from "../../../assets/agents/thor.webp";
import thorStill from "../../../assets/agents/thor-still.webp";
import argos from "../../../assets/agents/argos.webp";
import argosStill from "../../../assets/agents/argos-still.webp";
import ares from "../../../assets/agents/ares.webp";
import aresStill from "../../../assets/agents/ares-still.webp";
import { IconName } from "../../../components/ui/icon.component";
import { Agent, AgentId, AgentMode } from "./interfaces";

export const agentsCopy = {
  title: "Meet my",
  highlight: "AI teammates",
  selectorLabel: "Select an agent",
  modeLabel: "Agent team",
  /** Per team: switch label, section label and intro. Work is the default. */
  modes: {
    work: {
      name: "Work",
      icon: "bag",
      label: "AI agents at work",
      intro:
        "I introduced **AI across the development team**. I track how the team performs so I can assess what’s helping. Here’s how I use **four of the agents** I built.",
    },
    personal: {
      name: "Personal",
      icon: "home",
      label: "AI agents at home",
      intro:
        "Outside work I have a crew of **seven personal agents**. They help me code, plan, learn and keep my day in order, and **I always make the final call**.",
    },
  } satisfies Record<AgentMode, { name: string; icon: IconName; label: string; intro: string }>,
};

export const agents: Agent[] = [
  {
    id: "zeus",
    name: "Zeus",
    role: "Everyday tasks",
    icon: "bolt",
    label: "Zeus / Task support",
    title: "The small tasks add up",
    body: "I give Zeus **straightforward tasks** so I can stay focused on the parts of a project that need a **design decision** or a conversation with the team.",
    animated: zeus,
    still: zeusStill,
  },
  {
    id: "thor",
    name: "Thor",
    role: "Pull request reviews",
    icon: "pull",
    label: "Thor / Code review",
    title: "I review first. Thor goes second",
    body: "Thor knows **all our repositories**. After I review a pull request, Thor takes another look with the **context** of how those projects fit together.",
    animated: thor,
    still: thorStill,
  },
  {
    id: "argos",
    name: "Argos",
    role: "AWS monitoring",
    icon: "radar",
    label: "Argos / AWS monitoring",
    title: "An early warning gives me options",
    body: "Argos **monitors AWS** and sends me reports. I use them to spot potential issues early and decide where to intervene **before users notice** a problem.",
    animated: argos,
    still: argosStill,
  },
  {
    id: "ares",
    name: "Ares",
    role: "Priority briefings",
    icon: "mail",
    label: "Ares / Priority briefings",
    title: "What needs my attention today?",
    body: "Ares flags **important emails** and reminds me what needs a follow-up. It also brings me **security alerts** and technology updates so I can decide what deserves a closer look.",
    animated: ares,
    still: aresStill,
  },
];

/** Thor is the one picked in the design. */
export const DEFAULT_AGENT: AgentId = "thor";

/** Agent art is 448 × 448. */
export const AGENT_ART_SIZE = 448;
