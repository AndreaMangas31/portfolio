import { useRef, useState } from "react";
import { site } from "../../../config/site";
import { Accordion } from "../../../components/ui/accordion.component";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { SpeechBubble } from "../../../components/ui/speechBubble.component";
import { Tags } from "../../../components/ui/tags.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { bodyText } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { fadeUpEnter } from "../../../utils/motion.utils";
import { AsdPosts } from "../components/asdPosts.component";
import { DEFAULT_EXPERIENCE_QUOTE, jobs } from "../services/data";
import { RichText } from "../../../components/ui/richText.component";

export const ExperienceSection = () => {
  const [quote, setQuote] = useState(jobs[0].quote);
  const speechRef = useRef<HTMLDivElement>(null);
  const guideRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const jobsRef = useReveal<HTMLDivElement>();

  const items = jobs.map((job) => ({
    id: job.id,
    summary: (
      <span>
        <small className="block gap-[9px] pb-[9px] font-mono text-[12px] font-normal uppercase tracking-[0.085em] text-brand single:text-[11px]">
          {job.meta}
        </small>
        {job.company}
        {job.aside && <span className="text-soft"> {job.aside}</span>}
      </span>
    ),
    content: (
      <>
        <p className={cx(bodyText, "max-w-[95%] pb-3.5 pt-[17px] text-[17px] leading-[1.6] narrow:text-[16px] single:text-[16px]")}><RichText text={job.summary} /></p>
        <Tags items={job.tags} />
        <div className="flex flex-wrap gap-x-5">
          <SmartLink className="inline-block border-b pt-[15px] border-b-line font-bold hover:text-brand" href={job.more.href}>
            {job.more.label}
          </SmartLink>
          {job.extra && (
            <SmartLink className="inline-block border-b pt-[15px] border-b-line font-bold hover:text-brand" href={job.extra.href}>
              {job.extra.label}
            </SmartLink>
          )}
        </div>
        {job.posts && <AsdPosts onDark />}
      </>
    ),
  }));

  return (
    <Section
      id="work"
      // dark section: re-tint the tokens for everything inside
      className="bg-deep text-experience-ink [--green:theme(colors.experience-green)] [--ink:theme(colors.experience-ink)] [--line:theme(colors.experience-line)] [--pop:theme(colors.experience-pop)] [--soft:theme(colors.experience-soft)]"
    >
      <SectionLabel>Experience</SectionLabel>
      <SectionTitle highlight="tech">My path in</SectionTitle>
      <div className="grid pt-[60px] grid-cols-[40%_53%] items-start justify-between narrow:grid-cols-[42%_52%] single:pt-[30px] single:flex single:flex-col single:items-stretch single:gap-5">
        <div
          className="relative isolate aspect-[0.96] overflow-hidden rounded-[25px] bg-experience-scene compact:aspect-[0.81] single:aspect-[2.1] single:rounded-[19px] xs:aspect-[1.8] tiny:aspect-[1.75]"
          ref={guideRef}
        >
          <SpeechBubble live bubbleRef={speechRef}>
            {quote}
          </SpeechBubble>
          <AvatarImage
            name="intro"
            className="absolute bottom-[-4%] right-[-2%] w-[85%] compact:w-[93%] midtab:w-[80%] single:bottom-[-6%] single:right-0 single:w-[53%]"
          />
        </div>
        <div className="border-t border-t-line" ref={jobsRef}>
          <Accordion
            items={items}
            onChange={(open) => {
              setQuote(open === null ? DEFAULT_EXPERIENCE_QUOTE : jobs[open].quote);
              if (open !== null) fadeUpEnter(speechRef.current);
            }}
          />
          {site.cv.href && (
            <TextLink href={site.cv.href} download={site.cv.fileName} icon="download">
              Download CV
            </TextLink>
          )}
        </div>
      </div>
    </Section>
  );
};
