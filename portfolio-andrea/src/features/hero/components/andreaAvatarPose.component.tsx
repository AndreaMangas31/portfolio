import { HTMLAttributes, useState } from "react";
import { avatars } from "../../../assets/avatars/avatars";
import { avatarEyes } from "../../../assets/avatars/eyes/eyes";
import { IconButton } from "../../../components/ui/button.component";
import { DetailDialog, dialogImage } from "../../../components/ui/detailDialog.component";
import { gridPattern } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { DEFAULT_LOOK, looks } from "../services/data";

// backdrop + "sun" colors per look (same order as looks)
const scenes = [
  { viewport: "bg-scene-peach", sun: "bg-scene-peach-sun translate-y-[4%]" },
  { viewport: "bg-scene-mint", sun: "bg-[image:linear-gradient(150deg,theme(colors.scene-mint-sun),theme(colors.scene-mint-sun-end))]" },
  { viewport: "bg-scene-lilac", sun: "bg-scene-lilac-sun" },
];
// each pose has its own size/offset
const poses = [
  "bottom-[-6%] left-[4%] w-[92%]",
  "bottom-[-7%] left-[7%] w-[86%]",
  "bottom-[-5%] left-[7%] w-[85%]",
];
const dot = "h-2.5 w-2.5 rounded-[50%] single:h-[7px] single:w-[7px]";

/** «andrea.tsx» window with my look picker and a zoomed view. */
export const AndreaAvatarPose = (props: HTMLAttributes<HTMLDivElement> & { "data-enter"?: boolean }) => {
  const [mode, setMode] = useState(DEFAULT_LOOK);
  const [expanded, setExpanded] = useState(false);
  const current = avatars[looks[mode].avatar];

  return (
    <div {...props} className="relative [container-type:inline-size] single:w-[98%] single:justify-self-center single:max-w-[385px]">
      <div className="overflow-hidden rounded-[24px] border border-window-border bg-white shadow-[0_24px_48px_-23px_theme(colors.window-shadow),0_4px_0_theme(colors.window-edge)] single:rounded-[17px]">
        <div className="relative flex h-[46px] items-center justify-between px-[19px] text-window-title single:h-[34px] single:px-[14px]">
          <span className="flex gap-[7px] single:gap-[5px]" aria-hidden="true">
            <span className={cx(dot, "[font-size:inherit] bg-window-red")} />
            <span className={cx(dot, "[font-size:inherit] bg-window-yellow")} />
            <span className={cx(dot, "[font-size:inherit] bg-window-green")} />
          </span>
          <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[14px] tracking-[-0.035em] single:text-[11px]">andrea.tsx</span>
          <IconButton
            icon="max"
            label="Expand portrait"
            className="h-[17px] w-[17px] single:w-[15px]"
            onClick={() => setExpanded(true)}
          />
        </div>
        <div className={cx("relative isolate aspect-[1.17] overflow-hidden transition-[background] duration-[400ms] ease-[ease]", gridPattern, scenes[mode].viewport)}>
          <div className={cx("absolute left-[11%] top-[10%] aspect-square w-[78%] rounded-[50%] transition-transform duration-[450ms] ease-[ease]", scenes[mode].sun)} />
          {looks.map((look, index) => {
            const image = avatars[look.avatar];
            const active = index === mode;
            const eyes = avatarEyes[look.avatar] ?? [];
            return (
              <div
                key={look.avatar}
                className={cx(
                  "absolute drop-shadow-[0_10px_12px_theme(colors.portrait-shadow)] [transition:opacity_.28s,transform_.4s_ease]",
                  poses[index],
                  active ? "animate-pop-in" : "pointer-events-none invisible translate-y-[8%] opacity-0",
                )}
                aria-hidden={!active}
              >
                <img
                  className="block w-full"
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  fetchPriority={index === DEFAULT_LOOK ? "high" : "low"}
                  decoding="async"
                />
                {/* eye layers on top: sclera, iris, then the lid so the iris never goes over it */}
                {eyes.map((eye) => (
                  <div key={eye.iris} className={cx("absolute overflow-hidden", eye.box)} aria-hidden="true">
                    <img className="absolute inset-0 h-full w-full" src={eye.sclera} alt="" />
                    <img className="absolute inset-0 h-full w-full" src={eye.iris} alt="" />
                    <img className="absolute inset-0 h-full w-full" src={eye.lid} alt="" />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <div
        className="pointer-events-none absolute left-[-5%] top-[30%] rotate-[-13deg] animate-drift rounded-[3cqw] border-2 border-white bg-[image:linear-gradient(155deg,theme(colors.white),theme(colors.badge-end))] px-[2.7cqw] py-[2.4cqw] font-dm text-[length:5cqw] font-bold leading-[normal] tracking-[-0.05em] text-badge-ink shadow-[inset_0_-4px_5px_theme(colors.badge-shade),0_5px_0_theme(colors.badge-edge),0_11px_18px_theme(colors.badge-shadow)] single:border"
        aria-hidden="true"
      >
        &lt;/&gt;
      </div>
      <div
        className="pointer-events-none absolute right-[-5%] top-[13%] rotate-[13deg] animate-glint font-[Arial] text-[length:17cqw] font-bold leading-none text-spark [-webkit-text-stroke:1px_theme(colors.spark-stroke)] [text-shadow:0_3px_theme(colors.spark-shadow),0_7px_10px_theme(colors.spark-glow)]"
        aria-hidden="true"
      >
        ✦
      </div>
      <div
        className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 items-center gap-1 rounded-[21px] border border-picker-border bg-white p-[7px] text-picker-ink shadow-[0_9px_22px_theme(colors.picker-shadow),0_2px_3px_theme(colors.picker-shadow-soft)] single:gap-0.5 single:rounded-[17px] single:p-[5px]"
        role="group"
        aria-label="Choose my look"
      >
        {looks.map((look, index) => (
          <IconButton
            key={look.avatar}
            icon={look.icon}
            label={look.label}
            title={look.label}
            aria-pressed={index === mode}
            className="h-11 w-12 rounded-[14px] px-3 py-[11px] hover:bg-picker-hover aria-pressed:bg-picker-active aria-pressed:text-picker-active-text narrow:h-[39px] narrow:w-10 narrow:p-[9px] single:h-[37px] single:w-[42px] single:rounded-[11px] single:px-[11px] single:py-2"
            onClick={() => setMode(index)}
          />
        ))}
      </div>
      <div
        className="absolute bottom-[-53px] left-[calc(50%+95px)] flex rotate-[-5deg] flex-row-reverse items-center gap-[5px] whitespace-nowrap font-pen text-[25px] font-normal leading-[normal] narrow:left-[calc(50%+80px)] narrow:text-[22px] compact:bottom-[-40px] compact:left-[calc(50%+77px)] compact:text-[19px] single:bottom-[-36px] single:left-[calc(50%+68px)] single:gap-0 single:text-[18px] xxs:hidden"
        aria-hidden="true"
      >
        <span>Try a look!</span>
        <svg viewBox="0 0 84 34" className="w-[53px] rotate-[13deg] compact:w-[35px] single:w-[30px]">
          <path
            d="M81 4C70 32 30 33 4 14m11-3L4 14l4 11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {expanded && (
        <DetailDialog onClose={() => setExpanded(false)} label={current.alt}>
          <img src={current.src} width={current.width} height={current.height} alt={current.alt} className={dialogImage} />
        </DetailDialog>
      )}
    </div>
  );
};
