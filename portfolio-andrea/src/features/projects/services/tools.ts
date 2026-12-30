import { site } from "../../../config/site";
import { ProjectCoverImages } from "./interfaces";
import agentMonitorCover from "../../../assets/projects/agent-monitor-cover.webp";
import agentMonitorCoverStill from "../../../assets/projects/agent-monitor-cover-still.webp";
import flauncherCover from "../../../assets/projects/flauncher-cover.webp";
import flauncherCoverStill from "../../../assets/projects/flauncher-cover-still.webp";
import savingsCover from "../../../assets/projects/savings-manager-cover.webp";
import savingsCoverStill from "../../../assets/projects/savings-manager-cover-still.webp";

/** Tools I built for myself, shown as cards in the projects grid. */
export interface ToolProject {
  id: string;
  name: string;
  subtitle: string;
  /** Public repo. Private ones show a "Private repo" note instead. */
  repo?: string;
  /** Illustrated loop of what the tool does (not a screenshot). */
  cover: ProjectCoverImages;
}

// covers are rendered at 2x the card size
const coverSize = { width: 1696, height: 960 };

export const agentMonitor: ToolProject = {
  id: "agent-monitor",
  name: "Agent monitor",
  subtitle: "A live panel for my agents · demo with sample data",
  cover: {
    animated: agentMonitorCover,
    still: agentMonitorCoverStill,
    ...coverSize,
    alt: "An illustration of my agent panel: little bots sending updates to a live feed",
  },
};

export const flauncher: ToolProject = {
  id: "flauncher",
  name: "FLauncher",
  subtitle: "My Android TV launcher · Flutter & Dart",
  repo: `${site.github}/flauncher`,
  cover: {
    animated: flauncherCover,
    still: flauncherCoverStill,
    ...coverSize,
    alt: "An illustration of my TV launcher: a row of apps and my weekly picks sliding by with the remote",
  },
};

export const savingsManager: ToolProject = {
  id: "savings-manager",
  name: "Savings manager",
  subtitle: "A calm savings dashboard · demo with sample data",
  cover: {
    animated: savingsCover,
    still: savingsCoverStill,
    ...coverSize,
    alt: "An illustration of my savings dashboard: coins dropping into a piggy bank while a goal ring fills up",
  },
};
