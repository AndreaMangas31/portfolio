import "../about.css";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Icon } from "../../../components/ui/icon.component";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { aboutParagraphs, aboutPaths } from "../services/data";

export const AboutSection = () => {
  const artRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const pathsRef = useReveal<HTMLDivElement>();
  return (
    <Section id="about" wrapClassName="split">
      <div className="art school" ref={artRef}>
        <div className="orb" />
        <span className="chalk" aria-hidden="true">
          x + y = ?
        </span>
        <AvatarImage name="teacher" />
      </div>
      <article>
        <Eyebrow>About me</Eyebrow>
        <SectionTitle highlight="a classroom." breakBefore>
          Lessons from
        </SectionTitle>
        {aboutParagraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <div className="paths" ref={pathsRef}>
          {aboutPaths.map((path) => (
            <SmartLink key={path.href} href={path.href}>
              {path.label} <Icon name={path.icon} />
            </SmartLink>
          ))}
        </div>
      </article>
    </Section>
  );
};
