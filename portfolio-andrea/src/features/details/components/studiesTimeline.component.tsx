import { Icon } from "../../../components/ui/icon.component";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { StudyMilestone } from "../services/interfaces";

const statusText = { done: "Completed", progress: "In progress" } as const;

/** Vertical list of studies, oldest first: a check for finished ones, a dashed dot for the one in progress. */
export const StudiesTimeline = ({ items }: { items: StudyMilestone[] }) => (
  <ol className="flex flex-col pt-2">
    {items.map((item, index) => {
      const done = item.status === "done";
      const last = index === items.length - 1;
      return (
        <li key={item.title} className="grid grid-cols-[30px_1fr] gap-x-4 single:gap-x-3">
          <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
            <span
              className={cx(
                "flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full",
                done ? "bg-brand text-contrast" : "border-2 border-dashed border-brand bg-wash",
              )}
            >
              {done ? (
                <Icon name="check" className="h-[16px] w-[16px]" />
              ) : (
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
              )}
            </span>
            {!last && <span className="w-0.5 flex-1 rounded-full bg-line" />}
          </div>
          <div className={cx("flex flex-col gap-1", !last && "pb-7 single:pb-6")}>
            {item.period && (
              <span className="font-mono text-[13px] leading-[1.4] text-brand single:text-[12px]">{item.period}</span>
            )}
            <span className="text-[19px] font-bold leading-[1.25] tracking-[-0.03em] text-ink single:text-[17px]">
              {item.title}
            </span>
            <span className="text-[16px] leading-[1.5] text-soft single:text-[15px]">{item.place}</span>
            <span
              className={cx(
                "w-fit rounded-[40px] border px-2.5 py-0.5 font-mono text-[12px] uppercase tracking-[0.06em]",
                done ? "border-line text-soft" : "border-dashed border-brand text-brand",
              )}
            >
              {statusText[item.status]}
            </span>
            {item.link && (
              <SmartLink
                href={item.link.href}
                className="w-fit border-b border-b-current pb-[2px] text-[15px] font-bold text-brand hover:text-ink"
              >
                {item.link.label} ↗
              </SmartLink>
            )}
          </div>
        </li>
      );
    })}
  </ol>
);
