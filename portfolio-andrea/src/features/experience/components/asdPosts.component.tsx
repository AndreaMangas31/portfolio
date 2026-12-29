import { Icon } from "../../../components/ui/icon.component";
import { interactive, pill } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { asdPosts } from "../services/data";

/** ASD LinkedIn posts as pills. `onDark`: inside the dark experience section. */
export const AsdPosts = ({ className, onDark }: { className?: string; onDark?: boolean }) => (
  <div
    className={cx(
      "mt-[22px] flex flex-wrap items-center gap-2.5 border-t border-t-line pt-[18px] text-[14px] font-bold single:gap-2",
      className,
    )}
  >
    <span className="flex pr-1.5 flex-wrap items-center gap-[7px] single:w-full">
      <Icon name="in" className="h-[18px] w-[18px]" />
      ASD on LinkedIn
    </span>
    {asdPosts.map((post) => (
      <a
        key={post.href}
        href={post.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(
          interactive,
          pill,
          "px-[13px] py-[7px] hover:bg-ink single:px-2.5 single:py-1.5 single:text-[13px] xs:px-2 xs:py-[5px] xs:text-[12px]",
          onDark ? "hover:text-experience-post-hover" : "hover:text-contrast",
        )}
      >
        {post.label} ↗
      </a>
    ))}
  </div>
);
