import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Icon } from "../../../components/ui/icon.component";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { SpeechBubble } from "../../../components/ui/speechBubble.component";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";
import { leadershipCopy, leadershipWays } from "../services/data";
import { RichText } from "../../../components/ui/richText.component";

// hand-drawn stroke under "lead", drawn in once the intro is seen
const leadStroke = cx(
  "relative inline-block",
  "after:absolute after:bottom-[-10%] after:left-[2%] after:h-[8%] after:w-[93%] after:rotate-[-3deg] after:rounded-[60%_48%_0_0] after:border-t-[5px] after:border-t-lead-stroke after:content-['']",
  "group-[.seen]/lead:after:animate-stroke-line",
);

export const LeadershipSection = () => {
  const introRef = useReveal<HTMLDivElement>();
  const artRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const waysRef = useReveal<HTMLDivElement>();

  return (
    <Section
      id="leadership"
      aria-labelledby="leadTitle"
      className="bg-lead-bg bg-[image:linear-gradient(125deg,theme(colors.lead-glow),transparent_75%)] dark:bg-[image:linear-gradient(125deg,theme(colors.lead-glow-dark),transparent_70%)]"
      wrapClassName={cx(
        "grid grid-cols-[42%_51%] items-center justify-between narrow:grid-cols-[40%_55%]",
        "[@media(min-width:741px)_and_(max-width:960px)]:grid-cols-[43%_51%]",
        "single:flex single:flex-col single:items-stretch",
      )}
    >
      <div className="group/lead col-start-2 [@media(min-width:741px)_and_(max-width:960px)]:col-start-2 [@media(min-width:741px)_and_(max-width:960px)]:row-start-1" ref={introRef}>
        <SectionLabel>{leadershipCopy.label}</SectionLabel>
        <SectionTitle
          highlight="lead"
          highlightClassName={leadStroke}
          className="pt-[18px] text-[length:clamp(69px,7.3vw,106px)] leading-[0.98] tracking-[-0.085em] [@media(min-width:741px)_and_(max-width:960px)]:text-[7vw] single:pt-[14px] single:text-[length:clamp(58px,15vw,80px)]"
        >
          <span id="leadTitle">How I</span>
        </SectionTitle>
        <p className="pb-2.5 pt-8 text-[length:clamp(16px,1.45vw,22px)] font-bold leading-[1.28] tracking-[-0.04em] text-pretty single:pt-[25px] single:text-[length:clamp(16px,4.2vw,19px)]">
          {leadershipCopy.thought}
        </p>
      </div>

      <div
        className="relative isolate col-start-1 row-span-2 row-start-1 self-center [@media(min-width:741px)_and_(max-width:960px)]:row-span-1 single:w-[88%] single:max-w-[335px] single:self-center single:pb-2.5 single:pt-1"
        ref={artRef}
      >
        <div className="relative aspect-[0.86] [container-type:inline-size] single:aspect-[0.92]">
          <div className="absolute bottom-[5%] left-[1%] aspect-square w-[98%] rounded-[50%] bg-[image:radial-gradient(theme(colors.white-33)_1px,transparent_1.5px),linear-gradient(150deg,theme(colors.lead-sun),theme(colors.lead-sun-end))] bg-[length:14px_14px,auto] dark:bg-[image:linear-gradient(150deg,theme(colors.lead-sun-dark),theme(colors.lead-sun-dark-end))]" />
          <AvatarImage
            name="lead"
            className="absolute bottom-0 left-[-5%] w-[106%] [filter:drop-shadow(0_11px_9px_theme(colors.lead-portrait-shadow))]"
          />
          <svg
            className="absolute left-[5%] top-[17%] w-[13%] rotate-[-4deg] animate-glint text-lead-rays single:left-[2%] single:top-[12%]"
            viewBox="0 0 70 60"
            aria-hidden="true"
          >
            <path
              d="M37 50 12 45M44 37 19 14M58 31 55 5"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <SpeechBubble variant="note">{leadershipCopy.note}</SpeechBubble>
        </div>
      </div>

      <div
        className="col-start-2 [@media(min-width:741px)_and_(max-width:960px)]:col-span-2 [@media(min-width:741px)_and_(max-width:960px)]:col-start-1 [@media(min-width:741px)_and_(max-width:960px)]:grid [@media(min-width:741px)_and_(max-width:960px)]:grid-cols-3 [@media(min-width:741px)_and_(max-width:960px)]:gap-[22px] [@media(min-width:741px)_and_(max-width:960px)]:pt-[34px]"
        ref={waysRef}
      >
        {leadershipWays.map((way) => (
          <div
            key={way.title}
            className="flex gap-[19px] py-5 narrow:gap-[14px] narrow:py-4 [&+&]:border-t [&+&]:border-t-line [@media(min-width:741px)_and_(max-width:960px)]:block [@media(min-width:741px)_and_(max-width:960px)]:border-t [@media(min-width:741px)_and_(max-width:960px)]:border-t-line [@media(min-width:741px)_and_(max-width:960px)]:pb-0 [@media(min-width:741px)_and_(max-width:960px)]:pt-[18px] single:gap-3 single:py-[18px] xs:gap-[9px]"
          >
            <Icon
              name={way.icon}
              className="relative top-[3px] h-[23px] w-[23px] text-brand [@media(min-width:741px)_and_(max-width:960px)]:top-0 [@media(min-width:741px)_and_(max-width:960px)]:pb-3 [@media(min-width:741px)_and_(max-width:960px)]:h-[35px] single:h-5 single:w-5 xs:w-[18px]"
            />
            <div>
              <h3 className="text-[length:clamp(19px,1.55vw,23px)] font-bold leading-[1.25] tracking-[-0.042em] [@media(min-width:741px)_and_(max-width:960px)]:text-[20px] single:text-[20px] xs:text-[18px]">
                {way.title}
              </h3>
              <p className="pt-1.5 text-[17px] leading-[1.55] tracking-[-0.012em] text-soft narrow:text-[16px] [@media(min-width:741px)_and_(max-width:960px)]:text-[15px] single:text-[16px] xs:text-[15px]">
                <RichText text={way.text} />
              </p>
            </div>
          </div>
        ))}
        <TextLink href="#impact" icon="down" className="pt-2.5 [@media(min-width:741px)_and_(max-width:960px)]:col-span-3 single:text-[15px]">
          {leadershipCopy.more}
        </TextLink>
      </div>
    </Section>
  );
};
