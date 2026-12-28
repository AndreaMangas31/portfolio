import { useRef, useState } from "react";
import "../experience.css";
import { site } from "../../../config/site";
import { Accordion } from "../../../components/ui/accordion.component";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { SpeechBubble } from "../../../components/ui/speechBubble.component";
import { Tags } from "../../../components/ui/tags.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { enter } from "../../../utils/motion.utils";
import { AsdPosts } from "../components/asdPosts.component";
import { NO_JOB_QUOTE, jobs } from "../services/data";

export const ExperienceSection = () => {
  const [quote, setQuote] = useState(jobs[0].quote);
  const speechRef = useRef<HTMLDivElement>(null);
  const guideRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const jobsRef = useReveal<HTMLDivElement>();

  const items = jobs.map((job) => ({
    id: job.id,
    summary: (
      <span>
        <small>{job.meta}</small>
        {job.company}
        {job.aside && <span className="muted"> {job.aside}</span>}
      </span>
    ),
    content: (
      <>
        <p>{job.summary}</p>
        <Tags items={job.tags} />
        <SmartLink className="more" href={job.more.href}>
          {job.more.label}
        </SmartLink>
        {job.posts && <AsdPosts />}
      </>
    ),
  }));

  return (
    <Section id="work">
      <Eyebrow>Experience</Eyebrow>
      <SectionTitle highlight="tech.">My path in</SectionTitle>
      <div className="workgrid">
        <div className="guide" ref={guideRef}>
          <SpeechBubble live bubbleRef={speechRef}>
            {quote}
          </SpeechBubble>
          <AvatarImage name="intro" />
        </div>
        <div className="jobs" ref={jobsRef}>
          <Accordion
            items={items}
            onChange={(open) => {
              setQuote(open === null ? NO_JOB_QUOTE : jobs[open].quote);
              if (open !== null) enter(speechRef.current);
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
