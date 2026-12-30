// Personal agents. Loaded on demand (dynamic import) so their art is only fetched once "Personal" is picked.
import clover from "../../../assets/agents/personal/clover.webp";
import cloverStill from "../../../assets/agents/personal/clover-still.webp";
import yuno from "../../../assets/agents/personal/yuno.webp";
import yunoStill from "../../../assets/agents/personal/yuno-still.webp";
import senku from "../../../assets/agents/personal/senku.webp";
import senkuStill from "../../../assets/agents/personal/senku-still.webp";
import asta from "../../../assets/agents/personal/asta.webp";
import astaStill from "../../../assets/agents/personal/asta-still.webp";
import ryusui from "../../../assets/agents/personal/ryusui.webp";
import ryusuiStill from "../../../assets/agents/personal/ryusui-still.webp";
import gamer from "../../../assets/agents/personal/gamer.webp";
import gamerStill from "../../../assets/agents/personal/gamer-still.webp";
import ludo from "../../../assets/agents/personal/ludo.webp";
import ludoStill from "../../../assets/agents/personal/ludo-still.webp";
import { Agent, AgentId } from "./interfaces";

export const personalAgents: Agent[] = [
  {
    id: "clover",
    name: "Clover",
    role: "Team lead",
    icon: "users",
    label: "Clover / Team lead",
    title: "One agent to keep the rest in sync",
    body: "Clover **coordinates the other six**. Every morning it tells me what’s on my calendar and if I need an umbrella, and it keeps an eye on **email, security alerts and expenses** for me.",
    animated: clover,
    still: cloverStill,
  },
  {
    id: "yuno",
    name: "Yuno",
    role: "LinkedIn",
    icon: "in",
    label: "Yuno / Personal brand",
    title: "The story behind each project",
    body: "Yuno looks after my **LinkedIn profile**. When I finish a project, it helps me explain **what I did and why it matters**, in my own voice.",
    animated: yuno,
    still: yunoStill,
  },
  {
    id: "senku",
    name: "Senku",
    role: "Coding buddy",
    icon: "code",
    label: "Senku / Full-stack",
    title: "Ten billion percent reviewed",
    body: "Senku is my **full-stack coding buddy**. He learns **how I write code** from my own repos, reviews it with me, and ships changes in **small commits and PRs**. Nothing gets merged until I say so. He even helped build this portfolio.",
    animated: senku,
    still: senkuStill,
  },
  {
    id: "asta",
    name: "Asta",
    role: "API ideas",
    icon: "idea",
    label: "Asta / API products",
    title: "What if that API became a product?",
    body: "Asta helps me turn **APIs into business ideas**. We think about **who it would help** and what I could test before writing any code.",
    animated: asta,
    still: astaStill,
  },
  {
    id: "ryusui",
    name: "Ryusui",
    role: "Investments",
    icon: "trend",
    label: "Ryusui / Investments",
    title: "Ryusui compares. I decide",
    body: "Ryusui helps me **compare investment options**, their costs and their risks. **The call is always mine**: it never buys or sells anything for me.",
    animated: ryusui,
    still: ryusuiStill,
  },
  {
    id: "gamer",
    name: "Gamer",
    role: "Learning games",
    icon: "game",
    label: "Gamer / Play to learn",
    title: "A new round every day",
    body: "Gamer turns **my notes into a daily game**. When I want a change of topic, it has **math and memory challenges** ready. One more round?",
    animated: gamer,
    still: gamerStill,
  },
  {
    id: "ludo",
    name: "Ludo",
    role: "Deals and inbox",
    icon: "tag",
    label: "Ludo / Deal hunting",
    title: "The deals come to me",
    body: "Ludo checks my **personal inbox** and hunts for **deals on things I’ve been looking at** lately, so I don’t have to keep a dozen tabs open.",
    animated: ludo,
    still: ludoStill,
  },
];

/** Senku opens personal mode, like Thor does for work. */
export const DEFAULT_PERSONAL_AGENT: AgentId = "senku";
