import { Icon } from "../../../components/ui/icon.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { bugComparison, ImpactCase, pqcLayers } from "../services/data";

// each case paints its visual with its own tint (text) + background
const paints = {
  compare: "bg-case-fix-paint text-case-fix-tint",
  timeline: "bg-case-ship-paint text-case-ship-tint",
  merge: "bg-case-unify-paint text-case-unify-tint",
  layers: "bg-case-secure-paint text-case-secure-tint",
};

const smallLabel = "text-[length:clamp(13px,4.7cqw,19px)] tiny:text-[11px]";

const Compare = () => (
  <div className="flex h-[20cqw] flex-col justify-evenly gap-[2cqw]" role="img" aria-label="Relative errors in November 2025 compared with March 2025">
    {bugComparison.map((row) => (
      <div key={row.label} className={cx("flex items-center gap-[2cqw] tracking-[-0.03em]", smallLabel)}>
        <span className="w-[34cqw] flex-none whitespace-nowrap">{row.label}</span>
        <span
          aria-hidden="true"
          className={cx(
            "h-[3.6cqw] origin-left rounded-[2cqw] bg-current group-[.seen]/cases:animate-grow-case",
            row.bar,
          )}
        />
      </div>
    ))}
  </div>
);

const timelineDot = "h-[5cqw] w-[5cqw] rounded-[50%] border-[0.9cqw] border-current bg-case-ship-paint";

const Timeline = () => (
  <div
    className={cx(
      "relative flex h-[20cqw] items-start justify-between py-[2cqw]",
      "before:absolute before:inset-x-[1cqw] before:top-[6cqw] before:h-[0.8cqw] before:origin-left before:bg-current before:content-[''] group-[.seen]/cases:before:animate-grow-case",
    )}
    aria-hidden="true"
  >
    <div className={cx("z-[1] flex flex-col items-start gap-[2cqw] leading-none", smallLabel)}>
      <span aria-hidden="true" className={cx(timelineDot, "my-[2cqw]")} />
      Start
    </div>
    {[1, 2].map((month) => (
      <div key={month} className="z-[1] flex flex-col items-center gap-[2cqw]">
        <span className={cx(timelineDot, "my-[2cqw]")} />
      </div>
    ))}
    <div className={cx("z-[1] flex flex-col items-end gap-[2cqw] leading-none", smallLabel)}>
      <span className="grid h-[9cqw] w-[9cqw] place-items-center rounded-[50%] bg-case-ship-tint text-[5.5cqw] text-white">
        ✓
      </span>
      Launch
    </div>
  </div>
);

const Merge = () => (
  <div className="flex h-[20cqw] items-center" aria-hidden="true">
    <svg viewBox="0 0 230 52" className="h-full w-full">
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        <path
          d="M7 6H68C109 6 96 26 132 26H198M7 26H198M7 46H68C109 46 96 26 132 26H198"
          className="group-[.seen]/cases:animate-branch"
        />
      </g>
      <g fill="currentColor">
        <circle cx="7" cy="6" r="5" />
        <circle cx="7" cy="26" r="5" />
        <circle cx="7" cy="46" r="5" />
        <rect x="190" y="9" width="34" height="34" rx="9" />
      </g>
      <path d="m203 21-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" stroke="white" strokeWidth="2.5" fill="none" />
    </svg>
  </div>
);

// rows rise in one after another once the section is seen
const layerDelays = ["", "[animation-delay:120ms]", "[animation-delay:240ms]"];

// plain list (no boxes), rows packed at the top of a taller slot than the other visuals (26cqw vs 20cqw)
// so there's more room above the card's bottom edge
const Layers = () => (
  <div
    className="flex h-[26cqw] flex-col justify-start gap-[2.4cqw]"
    role="img"
    aria-label="Post-quantum encryption for data in transit, passwords and storage on AWS"
  >
    {pqcLayers.map((label, i) => (
      <div
        key={label}
        className={cx(
          "flex items-center gap-[2.6cqw] font-medium tracking-[-0.03em] group-[.seen]/cases:animate-unveil",
          smallLabel,
          layerDelays[i],
        )}
      >
        <span className="grid h-[6.4cqw] w-[6.4cqw] flex-none place-items-center rounded-[50%] bg-case-secure-tint text-case-secure-paint">
          <Icon name="lock" className="h-[3.4cqw] w-[3.4cqw]" />
        </span>
        {label}
      </div>
    ))}
  </div>
);

const visuals = { compare: Compare, timeline: Timeline, merge: Merge, layers: Layers };

/** Coloured card on the left of a case: caption, big figure and a small graphic. */
export const CaseVisual = ({ study }: { study: ImpactCase }) => {
  const Visual = visuals[study.visual];
  return (
    <div
      className={cx(
        "overflow-hidden rounded-[24px] p-[8%] [container-type:inline-size] dark:brightness-[.88]",
        "midtab:p-[7%] single:p-[7%] [@media(min-width:530px)_and_(max-width:740px)]:px-[15%] [@media(min-width:530px)_and_(max-width:740px)]:py-[5%]",
        paints[study.visual],
      )}
    >
      <div className="font-mono text-[length:clamp(11px,3.8cqw,14px)] uppercase tracking-[0.04em]">{study.caption}</div>
      <div className="flex items-baseline gap-[4cqw] pb-[9cqw] pt-[7cqw] text-[23cqw] font-bold leading-none tracking-[-0.08em]">
        {study.value}{" "}
        <span className="text-[6.4cqw] tracking-[-0.04em] midtab:text-[5.7cqw]">{study.unit}</span>
      </div>
      <Visual />
    </div>
  );
};
