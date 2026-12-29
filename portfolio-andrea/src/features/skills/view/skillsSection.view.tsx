import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Icon } from "../../../components/ui/icon.component";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { SkillBar } from "../../../components/ui/skillBar.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { initialSoftSkills } from "../../projects/services/data";
import { stackRows } from "../services/data";

const cardTitle = "text-[length:clamp(23px,2.1vw,30px)] font-bold leading-[1.15] tracking-[-0.05em]";

export const SkillsSection = () => {
  const tipRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const gridRef = useReveal<HTMLDivElement>();
  return (
    <Section id="skills">
      <SectionLabel>Skills</SectionLabel>
      <div className="flex items-center justify-between">
        <SectionTitle highlight="build">How I</SectionTitle>
        <div className="flex items-center justify-between gap-5 self-end" ref={tipRef}>
          <span className="group/tip rotate-[-5deg] font-pen text-[25px] font-normal leading-[normal] mid:text-[20px] single:hidden">
            Try navigating with{" "}
            <kbd className="inline-block rounded-lg border border-line bg-card px-2.5 py-1 font-[Mono] text-[16px] font-normal leading-[normal] shadow-[0_3px_var(--line)] group-focus-within/tip:text-brand">
              Tab
            </kbd>
          </span>
          <AvatarImage
            name="dev"
            alt=""
            className="h-[82px] w-[82px] rounded-[50%] bg-skills-avatar object-cover mid:h-[65px] mid:w-[65px] single:h-14 single:w-14"
          />
        </div>
      </div>
      {/* group: the bars fill in once the grid gets .seen */}
      <div
        className="group grid pt-[54px] grid-cols-[42%_52%] items-center justify-between gap-[4%] single:pt-[30px] single:flex single:flex-col single:items-stretch single:gap-[30px]"
        ref={gridRef}
      >
        <div>
          <h3 className={cardTitle}>Tech stack</h3>
          {stackRows.map((row) => (
            <div
              className="flex gap-[18px] border-b border-b-line py-[22px] items-start tablet:gap-2.5 single:gap-[13px] single:py-4"
              key={row.title}
            >
              <Icon name={row.icon} className="h-10 w-10 rounded-xl bg-wash p-[9px] text-brand" />
              <div>
                <span className="block text-[19px] font-bold tracking-[-0.035em]">{row.title}</span>
                <p className="pt-1 text-[16px] text-soft single:text-[15px]">
                  {row.lines[0]}
                  <br />
                  {row.lines[1]}
                </p>
              </div>
            </div>
          ))}
          <TextLink href="/toolkit" icon="ne" className="single:pt-[18px]">
            Full stack &amp; languages
          </TextLink>
        </div>
        <div className="rounded-[26px] bg-wash px-[8%] py-[7%]">
          <div className="flex items-center justify-between gap-3">
            <h3 className={cardTitle}>Soft skills</h3>
            <span className="font-[Mono] text-[13px] font-normal leading-[normal] text-brand tablet:text-[11px] single:text-[11px]">
              Self-assessment
            </span>
          </div>
          <div>
            {initialSoftSkills.map((skill, index) => (
              <SkillBar key={skill.name} name={skill.name} value={skill.percentage} index={index} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
