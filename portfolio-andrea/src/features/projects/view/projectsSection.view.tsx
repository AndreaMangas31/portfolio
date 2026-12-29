import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { useReveal } from "../../../hooks/useReveal";
import { personalProjects } from "../services/data";
import { ProjectCard } from "../components/projectCard.component";
import { ProjectCover, ProjectCoverImage } from "../components/projectCover.component";
import { projectCoverClasses } from "../components/projectCover.styles";

export const ProjectsSection = () => {
  const headRef = useReveal<HTMLDivElement>();
  return (
    <Section id="projects" className="bg-card" wrapClassName="flex flex-col">
      <div className="flex items-end justify-between pb-11 single:pb-[26px]" ref={headRef}>
        <div>
          <SectionLabel>Selected projects</SectionLabel>
          <SectionTitle
            highlight="curiosity"
            className="narrow:text-[length:5.1vw] compact:text-[length:5.8vw] single:text-[length:clamp(38px,10.4vw,55px)] xxs:text-[35px]"
            highlightClassName="single:block"
          >
            Built out of
          </SectionTitle>
        </div>
        <div className="relative w-[154px] self-stretch narrow:w-[124px] single:w-[29%] single:flex-none xxs:w-[26%]">
          <span className="absolute bottom-[15px] right-[95%] rotate-[-9deg] whitespace-nowrap font-pen text-[25px] font-normal leading-[normal] narrow:text-[22px] compact:hidden">
            Things I’ve built
          </span>
          <AvatarImage name="cto" alt="Me holding my laptop" className="absolute bottom-[-46px] right-0 w-full single:bottom-[-28px]" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-[52px] single:grid-cols-1 single:gap-[34px]">
        {personalProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            title={project.name.replace(" (TFG)", "")}
            subtitle={project.subtitle}
            href={`/projects/${project.slug}`}
            projectCoverClassName={projectCoverClasses[project.poster]}
            poster={project.cover ? <ProjectCoverImage cover={project.cover} /> : <ProjectCover kind={project.poster} />}
            previewImage={project.preview}
            revealDelay={index % 2 ? 90 : 0}
          />
        ))}
      </div>
      <TextLink className="self-center pt-[55px] single:pt-9" href="#about" icon="down">
        The story behind the game
      </TextLink>
    </Section>
  );
};
