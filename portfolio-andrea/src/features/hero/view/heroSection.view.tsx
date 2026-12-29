import { useEffect, useRef } from "react";
import { site } from "../../../config/site";
import { IconLink, LinkButton } from "../../../components/ui/button.component";
import { Icon } from "../../../components/ui/icon.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { bodyText, pageContainer } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { fadeUpEnter } from "../../../utils/motion.utils";
import { AndreaAvatarPose } from "../components/andreaAvatarPose.component";
import { heroCopy } from "../services/data";
import { RichText } from "../../../components/ui/richText.component";

const socialIcon = "h-[23px] w-[23px] hover:text-brand compact:w-5";

export const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  // staggered entrance for the text and the window
  useEffect(() => {
    const items = heroRef.current?.querySelectorAll("[data-enter]") ?? [];
    items.forEach((el, i) => fadeUpEnter(el, { delay: i === 5 ? 110 : 65 * i, distance: 18 }));
  }, []);

  return (
    <section id="home" className="bg-[image:radial-gradient(ellipse_at_77%_55%,theme(colors.hero-glow),transparent_55%)]">
      <div
        className={cx(
          pageContainer,
          "grid grid-cols-[46%_48%] items-center justify-between pb-[clamp(104px,8.35vw,145px)] pt-[clamp(60px,5.6vw,90px)] min-[1600px]:pb-[155px] min-[1600px]:pt-[115px]",
          "narrow:grid-cols-[47%_47%] narrow:pb-[99px] narrow:pt-[58px] single:grid-cols-[100%] single:gap-[29px] single:pb-[66px] single:pt-[21px]",
        )}
        ref={heroRef}
      >
        <div className="single:relative">
          <div
            data-enter
            className="flex w-fit animate-write items-center gap-[9px] font-mono text-[17px] tracking-[-0.03em] text-brand single:text-[15px]"
          >
            <Icon name="term" className="single:w-[19px]" />
            {heroCopy.greeting}
            <span className="relative left-[-6px] h-[18px] w-2 animate-caret bg-pop single:h-4" />
          </div>
          <h1
            data-enter
            className="relative left-[-0.056em] pb-[29px] pt-[23px] text-[length:clamp(90px,9.24vw,132px)] font-bold leading-[0.876] tracking-[-0.087em] narrow:text-[length:9.55vw] single:left-[-0.05em] single:pb-[18px] single:pt-[14px] single:text-[length:min(18.9vw,100px)] single:leading-[0.91]"
          >
            Andrea
            <br />
            Mangas
          </h1>
          <p
            data-enter
            className="text-[length:clamp(25px,2.52vw,36px)] font-bold leading-[1.15] tracking-[-0.055em] single:text-[length:clamp(24px,6.6vw,32px)]"
          >
            {site.role}
          </p>
          <p
            data-enter
            className={cx(
              bodyText,
              "max-w-[435px] pb-[30px] pt-[15px] text-pretty narrow:max-w-[96%] narrow:text-[17px] compact:text-[16px] single:max-w-[390px] single:pb-[18px] single:pt-[10px] single:text-[15px] single:leading-[1.43]",
            )}
          >
            <RichText text={heroCopy.lead} />{" "}
            <SmartLink
              href="#leadership"
              className="font-bold text-brand underline decoration-pop decoration-1 underline-offset-4 hover:decoration-2"
            >
              {heroCopy.leadLink}
            </SmartLink>{" "}
            <RichText text={heroCopy.leadEnd} />
          </p>
          {/* button sits a bit further from the icons, so they get their own group */}
          <div data-enter className="flex items-center gap-8 narrow:gap-5 compact:gap-4 single:gap-[23px] xxs:gap-[17px]">
            <LinkButton href="#projects" icon="down" className="single:h-11">
              View projects
            </LinkButton>
            <div className="flex items-center gap-6 narrow:gap-5 compact:gap-4 single:gap-[21px] xxs:gap-[15px]">
              <IconLink href={site.github} icon="git" label="GitHub" className={socialIcon} />
              <IconLink href={site.linkedin} icon="in" label="LinkedIn" className={socialIcon} />
              {site.cv.href && (
                <IconLink
                  href={site.cv.href}
                  download={site.cv.fileName}
                  icon="download"
                  label="Download CV (PDF)"
                  title="Download CV"
                  className={socialIcon}
                />
              )}
            </div>
          </div>
        </div>
        <AndreaAvatarPose data-enter />
      </div>
    </section>
  );
};
