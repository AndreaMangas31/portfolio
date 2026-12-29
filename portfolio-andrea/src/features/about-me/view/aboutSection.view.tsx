import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { Icon } from "../../../components/ui/icon.component";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { bodyText, gridPattern } from "../../../components/ui/styles";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";
import { aboutParagraphs, aboutPaths } from "../services/data";
import { RichText } from "../../../components/ui/richText.component";

export const AboutSection = () => {
  const artRef = useReveal<HTMLDivElement>({ innerSelector: "img" });
  const pathsRef = useReveal<HTMLDivElement>();
  return (
    <Section
      id="about"
      className="bg-peach"
      // two columns; on mobile the article "melts" so label, title and art can be reordered
      wrapClassName="grid grid-cols-[46%_46%] items-center justify-between narrow:grid-cols-[44%_50%] single:flex single:flex-col single:items-stretch single:gap-0"
    >
      <div
        className={cx(
          "relative isolate flex aspect-[1.04] items-end single:justify-center overflow-hidden rounded-[28px] bg-about-bg single:order-[-1] single:aspect-[1.3]",
          gridPattern,
        )}
        ref={artRef}
      >
        <div className="absolute left-[10%] top-[16%] z-[-1] aspect-square w-[80%] rounded-[50%] bg-[image:linear-gradient(theme(colors.about-sun),theme(colors.about-sun-end))]" />
        <span
          className="absolute left-[4%] top-[9%] rotate-[-12deg] font-pen text-[length:clamp(25px,3vw,46px)] font-normal leading-[normal] text-about-note"
          aria-hidden="true"
        >
          x + y = ?
        </span>
        <AvatarImage
          name="teacher"
          // pokes out the bottom: top % is of the art height (5% of width at 1.04, 6% at 1.3)
          className="relative top-[5.2%] z-[-1] narrow:left-[-3%] narrow:w-[106%] single:left-0 single:top-[7.8%] single:w-[87%]"
        />
      </div>
      <article className="single:contents">
        <SectionLabel className="single:order-[-3]">About me</SectionLabel>
        <SectionTitle
          highlight="a classroom"
          breakBefore
          className="pb-7 compact:text-[44px] single:order-[-2] single:pb-[26px] single:pt-[14px] single:text-[length:clamp(38px,10.4vw,55px)]"
        >
          Lessons from
        </SectionTitle>
        {aboutParagraphs.map((text, index) => (
          <p key={text} className={cx(bodyText, "narrow:text-[16px]", index > 0 ? "pt-4 single:pt-[13px]" : "single:pt-[26px]")}>
            <RichText text={text} />
          </p>
        ))}
        <div
          className="grid grid-cols-2 gap-x-6 gap-y-0 pt-[27px] tablet:grid-cols-1 tablet:gap-0 single:grid-cols-1 single:pt-[26px] single:gap-0"
          ref={pathsRef}
        >
          {aboutPaths.map((path) => (
            <SmartLink
              key={path.href}
              href={path.href}
              className="flex items-center justify-between gap-2 border-t border-t-line py-4 text-[16px] font-bold tracking-[-0.03em] hover:text-brand tablet:py-[9px] single:py-[13px] xs:text-[15px]"
            >
              {path.label} <Icon name={path.icon} className="h-[15px] w-[15px] text-brand" />
            </SmartLink>
          ))}
        </div>
      </article>
    </Section>
  );
};
