import "../skills.css";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Icon } from "../../../components/ui/icon.component";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { SkillBar } from "../../../components/ui/skillBar.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { initialSoftSkills } from "../../projects/services/data";
import { stackRows } from "../services/data";

export const SkillsSection = () => {
  const tipRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const gridRef = useReveal<HTMLDivElement>();
  return (
    <Section id="skills">
      <Eyebrow>Skills</Eyebrow>
      <div className="skillsTop">
        <SectionTitle highlight="build.">How I</SectionTitle>
        <div className="tip" ref={tipRef}>
          <span>
            Try navigating with <kbd>Tab</kbd>
          </span>
          <AvatarImage name="dev" alt="" />
        </div>
      </div>
      <div className="skillGrid" ref={gridRef}>
        <div className="stack">
          <h3>Tech stack</h3>
          {stackRows.map((row) => (
            <div className="stackrow" key={row.title}>
              <Icon name={row.icon} />
              <div>
                <b>{row.title}</b>
                <p>
                  {row.lines[0]}
                  <br />
                  {row.lines[1]}
                </p>
              </div>
            </div>
          ))}
          <TextLink href="/toolkit" icon="ne">
            Full stack &amp; languages
          </TextLink>
        </div>
        <div className="softbox">
          <div className="softTitle">
            <h3>Soft skills</h3>
            <span className="mono">Self-assessment</span>
          </div>
          <div className="scores">
            {initialSoftSkills.map((skill, index) => (
              <SkillBar key={skill.name} name={skill.name} value={skill.percentage} index={index} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
