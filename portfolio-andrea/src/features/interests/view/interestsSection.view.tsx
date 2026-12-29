import { useRef, useState } from "react";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { SpeechBubble } from "../../../components/ui/speechBubble.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { pill, transitionBase } from "../../../components/ui/styles";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";
import { enter } from "../../../utils/motion.utils";
import { personalInterests } from "../../projects/services/data";

const pad = (n: number) => String(n).padStart(2, "0");
const star = "absolute font-[Arial] font-normal leading-none text-[#fff4c0] [text-shadow:0_3px_#d39150]";
const story = "mt-3 text-[19px] leading-[1.6] tracking-[-0.025em] text-soft tablet:text-[17px] single:text-[17px]";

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
    <Section
      id="interests"
      // on mobile the text column melts so label and title can go above the art
      wrapClassName="grid grid-cols-[46%_47%] items-center justify-between gap-[4%] tablet:grid-cols-[43%_53%] single:flex single:flex-col single:items-stretch single:gap-[30px]"
    >
      <div
        className="relative isolate aspect-[1.04] overflow-hidden rounded-[28px] bg-[#dedcf9] bg-[image:radial-gradient(#9c99d579_1px,transparent_1.4px)] bg-[length:18px_18px] tablet:aspect-[0.86] single:aspect-[1.2]"
        ref={artRef}
      >
        <div className="absolute left-[9%] top-[15%] z-[-1] h-[86%] w-[82%] rounded-[50%] bg-[image:linear-gradient(155deg,#aaa1ed,#d1cbfb)]" />
        <span className={cx(star, "left-[10%] top-[16%] animate-glint text-[64px] leading-none tablet:text-[34px] single:text-[42px]")} aria-hidden="true">
          ✦
        </span>
        <span className={cx(star, "left-[81%] top-[52%] animate-drift text-[36px] leading-none")} aria-hidden="true">
          ✦
        </span>
        <AvatarImage
          name="play"
          alt="Mini Andrea gaming with her green headset and controller"
          className="absolute bottom-[-7%] left-0 w-full tablet:bottom-[-2%] tablet:left-[-6%] tablet:w-[112%] single:bottom-[-9%] single:left-[5%] single:w-[87%]"
        />
        <SpeechBubble variant="callout" bubbleRef={calloutRef}>
          {interest.callout}
        </SpeechBubble>
      </div>
      <div className="single:contents" ref={offRef}>
        <Eyebrow className="single:order-[-2]">Interests</Eyebrow>
        <SectionTitle highlight="drives me" className="single:order-[-1] single:mt-[-17px]">
          What
        </SectionTitle>
        <div
          className="my-8 flex flex-wrap gap-2.5 tablet:my-[22px] tablet:gap-[7px] single:m-0 single:gap-2"
          role="group"
          aria-label="Explore interests"
        >
          {personalInterests.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === active}
              onClick={() => choose(index)}
              className={cx(
                transitionBase,
                pill,
                "px-[15px] py-[9px] text-[15px] font-bold tracking-[-0.02em] hover:border-brand aria-pressed:bg-ink aria-pressed:text-contrast tablet:px-2.5 tablet:py-[7px] tablet:text-[14px] single:px-[11px] single:py-2 single:text-[14px]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="min-h-[190px]" aria-live="polite" ref={storyRef}>
          <div className="font-mono text-[13px] text-brand">
            {pad(active + 1)} / {pad(personalInterests.length)}
          </div>
          <p className={story}>{interest.story}</p>
          {/* old portfolio text under the story */}
          <p className={cx(story, "mt-2.5 text-[16px] leading-[1.6] tablet:text-[16px] single:text-[15px]")}>{interest.description}</p>
          <TextLink className="mt-5" href={interest.related.href}>
            {interest.related.label} ↗
          </TextLink>
        </div>
      </div>
    </Section>
  );
};
