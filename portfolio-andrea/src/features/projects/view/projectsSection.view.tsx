import "../projects.css";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { useReveal } from "../../../hooks/useReveal";
import { personalProjects } from "../services/data";
import { ProjectCard } from "../components/projectCard.component";
import { PosterArt } from "../components/posters.component";

export const ProjectsSection = () => {
  const headRef = useReveal<HTMLDivElement>();
  return (
    <Section id="projects">
      <div className="phead" ref={headRef}>
        <div>
          <Eyebrow>Selected projects</Eyebrow>
          <SectionTitle highlight="curiosity.">Built out of</SectionTitle>
        </div>
        <div className="peek">
          <span>Things I’ve built</span>
          <AvatarImage name="cto" alt="Andrea holding her laptop" />
        </div>
      </div>
      <div className="projectgrid">
        {personalProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            title={project.name.replace(" (TFG)", "")}
            subtitle={project.subtitle}
            href={`/projects/${project.slug}`}
            posterClassName={project.poster}
            poster={<PosterArt kind={project.poster} />}
            previewImage={project.preview}
            revealDelay={index % 2 ? 90 : 0}
          />
        ))}
      </div>
      <TextLink className="next" href="#about" icon="down">
        The story behind the game
      </TextLink>
    </Section>
  );
};
