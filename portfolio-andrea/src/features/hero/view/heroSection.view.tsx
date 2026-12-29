import { useEffect, useRef } from "react";
import { site } from "../../../config/site";
import { IconLink, LinkButton } from "../../../components/ui/button.component";
import { Icon } from "../../../components/ui/icon.component";
import { bodyText, wrap } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { enter } from "../../../utils/motion.utils";
import { AvatarPose } from "../components/avatarPose.component";
import { heroCopy } from "../services/data";

const socialIcon = "h-[23px] w-[23px] hover:text-brand compact:w-5";

export const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  // staggered entrance for the text and the window
  useEffect(() => {
    const items = heroRef.current?.querySelectorAll("[data-enter]") ?? [];
    items.forEach((el, i) => enter(el, { delay: i === 5 ? 110 : 65 * i, distance: 18 }));
  }, []);

  return (
    <section id="home" className="bg-[image:radial-gradient(ellipse_at_77%_55%,#6addac1f,transparent_55%)]">
      <div
        className={cx(
          wrap,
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
            <span className="ml-[-6px] h-[18px] w-2 animate-caret bg-pop single:h-4" />
          </div>
          <h1
            data-enter
            className="mb-[29px] ml-[-0.056em] mt-[23px] text-[length:clamp(90px,9.24vw,132px)] font-bold leading-[0.876] tracking-[-0.087em] narrow:text-[length:9.55vw] single:mb-[18px] single:ml-[-0.05em] single:mt-[14px] single:text-[length:min(18.9vw,100px)] single:leading-[0.91]"
          >
            Andrea
            <br />
            Mangas<span className="text-pop">.</span>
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
              "mb-[30px] mt-[15px] max-w-[435px] text-pretty narrow:max-w-[96%] narrow:text-[17px] compact:text-[16px] single:mb-[18px] single:mt-[10px] single:max-w-[390px] single:text-[15px] single:leading-[1.43]",
            )}
          >
            {heroCopy.lead}
          </p>
          <div data-enter className="flex items-center gap-6 narrow:gap-5 compact:gap-4 single:gap-[21px] xxs:gap-[15px]">
            <LinkButton href="#projects" icon="down" className="mr-2 narrow:mr-0 single:mr-0.5 single:h-11">
              View projects
            </LinkButton>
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
        <AvatarPose data-enter />
      </div>
    </section>
  );
};
