import { useRef, useState } from "react";
import "../interests.css";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { SpeechBubble } from "../../../components/ui/speechBubble.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { enter } from "../../../utils/motion.utils";
import { personalInterests } from "../../projects/services/data";

const pad = (n: number) => String(n).padStart(2, "0");

export const InterestsSection = () => {
  const [active, setActive] = useState(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const artRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const offRef = useReveal<HTMLDivElement>();
  const interest = personalInterests[active];

  const choose = (index: number) => {
    setActive(index);
    enter(storyRef.current);
    enter(calloutRef.current);
  };

  return (
    <Section id="interests" wrapClassName="hobbies">
      <div className="playArt" ref={artRef}>
        <div className="halo" />
        <span className="star1" aria-hidden="true">
          ✦
        </span>
        <span className="star2" aria-hidden="true">
          ✦
        </span>
        <AvatarImage name="play" alt="Mini Andrea gaming with her green headset and controller" />
        <SpeechBubble variant="callout" bubbleRef={calloutRef}>
          {interest.callout}
        </SpeechBubble>
      </div>
      <div className="off" ref={offRef}>
        <Eyebrow>Interests</Eyebrow>
        <SectionTitle highlight="drives me.">What</SectionTitle>
        <div className="choices" role="group" aria-label="Explore interests">
          {personalInterests.map((item, index) => (
            <button key={item.name} type="button" aria-pressed={index === active} onClick={() => choose(index)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="captionStory" aria-live="polite" ref={storyRef}>
          <div className="mono counter">
            {pad(active + 1)} / {pad(personalInterests.length)}
          </div>
          <p>{interest.story}</p>
          <p className="aside">{interest.description}</p>
          <TextLink className="related" href={interest.related.href}>
            {interest.related.label} ↗
          </TextLink>
        </div>
      </div>
    </Section>
  );
};
