import { ReactNode, Ref } from "react";
import { Lock } from "lucide-react";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { Icon } from "../../../components/ui/icon.component";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";
import { PreviewImage } from "../services/interfaces";
import { projectCoverBox } from "./projectCover.styles";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  /** Detail route or external link. Without it the card isn't a link (private repos). */
  href?: string;
  /** Poster background classes (see projectCoverClasses). */
  projectCoverClassName?: string;
  /** Decorative poster art. */
  poster: ReactNode;
  /**
   * Real screenshot: fades in on hover or keyboard focus (instant with motion off).
   * Touch screens keep the art; the screenshot shows up in the detail.
   */
  previewImage?: PreviewImage;
  /** Scroll-in delay (every other card comes a bit later). */
  revealDelay?: number;
  /** Shows a small "Private repo" note instead of the arrow. */
  isPrivate?: boolean;
  /** Extra classes for the card root (e.g. spanning the grid). */
  className?: string;
  /** Big title, for the featured card. */
  featured?: boolean;
}

export const ProjectCard = ({
  title,
  subtitle,
  href,
  projectCoverClassName,
  poster,
  previewImage,
  revealDelay = 0,
  isPrivate = false,
  className,
  featured = false,
}: ProjectCardProps) => {
  const ref = useReveal<HTMLElement>({ delay: revealDelay });
  const rootClasses = cx(
    "group flex min-w-0 flex-col gap-[19px] text-left single:gap-[13px]",
    // featured: cover and text side by side on wide screens
    featured && "grid grid-cols-[1.6fr_1fr] items-center gap-x-9 single:flex single:items-stretch",
    className,
  );
  const content = (
    <>
      <div
        // hover zooms every layer of the poster a little
        className={cx(projectCoverBox, projectCoverClassName, "[&>*]:transition-[scale] [&>*]:duration-[450ms] [&>*]:ease-[cubic-bezier(.2,.82,.22,1)] group-hover:[&>*]:[scale:1.05]")}
        aria-hidden="true"
      >
        {poster}
        {previewImage && (
          <img
            className="absolute inset-0 z-[1] h-full w-full object-cover opacity-0 ![transition:opacity_.35s_ease,scale_.45s_cubic-bezier(.2,.82,.22,1)] group-hover:opacity-100 group-focus-visible:opacity-100 touch:hidden"
            src={previewImage.src}
            width={previewImage.width}
            height={previewImage.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-[15px]">
        <div className="flex flex-col gap-1.5 single:gap-[3px]">
          <h3
            className={cx(
              "text-[length:clamp(23px,2.1vw,32px)] font-bold leading-[1.15] tracking-[-0.05em]",
              featured && "text-[length:clamp(28px,2.8vw,42px)]",
            )}
          >
            {title}
          </h3>
          <span className="tracking-[-0.02em] text-soft single:text-[14px] xxs:text-[13px]">
            {subtitle}
          </span>
        </div>
        {isPrivate ? (
          <span className="flex flex-none items-center gap-1.5 font-mono text-[13px] text-soft">
            <Lock className="h-[14px] w-[14px]" aria-hidden="true" />
            Private repo
          </span>
        ) : (
          <Icon
            name="ne"
            className="h-[42px] w-[42px] rounded-[50%] border border-line p-2.5 transition-all duration-[250ms] ease-[ease] group-hover:rotate-[8deg] group-hover:bg-ink group-hover:text-contrast single:h-[34px] single:w-[34px] single:p-[7px]"
          />
        )}
      </div>
    </>
  );
  // private repos have no link, so the card is just an article
  return href ? (
    <SmartLink ref={ref as Ref<HTMLAnchorElement>} href={href} className={rootClasses}>
      {content}
    </SmartLink>
  ) : (
    <article ref={ref as Ref<HTMLElement>} className={rootClasses}>
      {content}
    </article>
  );
};
