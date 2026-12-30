import { ProjectCard } from "./projectCard.component";
import { ProjectCoverImage } from "./projectCover.component";
import { ToolProject } from "../services/tools";

interface ToolProjectCardProps {
  tool: ToolProject;
  featured?: boolean;
  className?: string;
  revealDelay?: number;
}

/** Project card for a tool I built for myself: illustrated cover, opens its detail. */
export const ToolProjectCard = ({ tool, featured, className, revealDelay }: ToolProjectCardProps) => (
  <ProjectCard
    title={tool.name}
    subtitle={tool.subtitle}
    href={`/projects/${tool.slug}`}
    isPrivate={tool.isPrivate}
    featured={featured}
    className={className}
    revealDelay={revealDelay}
    poster={<ProjectCoverImage cover={tool.cover} />}
  />
);
