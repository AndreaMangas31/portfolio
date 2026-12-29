import { HTMLAttributes, useState } from "react";
import { avatars } from "../../../assets/avatars/avatars";
import { IconButton } from "../../../components/ui/button.component";
import { DetailDialog, dialogImage } from "../../../components/ui/detailDialog.component";
import { gridPattern } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { DEFAULT_LOOK, looks } from "../services/data";

// backdrop + "sun" colors per look (same order as looks)
const scenes = [
  { viewport: "bg-[#ffdabd]", sun: "bg-[#ffba8d] translate-y-[4%]" },
  { viewport: "bg-[#c4efda]", sun: "bg-[image:linear-gradient(150deg,#efffc7,#abeea680)]" },
  { viewport: "bg-[#dcdafc]", sun: "bg-[#fff3ca]" },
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
      <div className="overflow-hidden rounded-[24px] border border-[#183b2938] bg-white shadow-[0_24px_48px_-23px_#182e232e,0_4px_0_#152c210b] single:rounded-[17px]">
        <div className="relative flex h-[46px] items-center justify-between px-[19px] text-[#294536] single:h-[34px] single:px-[14px]">
          <span className="flex gap-[7px] single:gap-[5px]" aria-hidden="true">
            <span className={cx(dot, "[font-size:inherit] bg-[#ff8569]")} />
            <span className={cx(dot, "[font-size:inherit] bg-[#ffc44f]")} />
            <span className={cx(dot, "[font-size:inherit] bg-[#67c88b]")} />
          </span>
          <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[14px] tracking-[-0.035em] single:text-[11px]">andrea.tsx</span>
          <IconButton
            icon="max"
            label="Expand portrait"
            className="h-[17px] w-[17px] single:w-[15px]"
            onClick={() => setExpanded(true)}
          />
        </div>
        <div className={cx("relative isolate aspect-[1.17] overflow-hidden [transition:background_.4s]", gridPattern, scenes[mode].viewport)}>
          <div className={cx("absolute left-[11%] top-[10%] aspect-square w-[78%] rounded-[50%] [transition:transform_.45s]", scenes[mode].sun)} />
          {looks.map((look, index) => {
            const image = avatars[look.avatar];
            const active = index === mode;
            return (
              <img
                key={look.avatar}
                className={cx(
                  "absolute drop-shadow-[0_10px_12px_#39311e12] [transition:opacity_.28s,transform_.4s_ease]",
                  poses[index],
                  active ? "animate-pop-in" : "pointer-events-none invisible translate-y-[8%] opacity-0",
                )}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                aria-hidden={!active}
                fetchPriority={index === DEFAULT_LOOK ? "high" : "low"}
                decoding="async"
              />
            );
          })}
        </div>
      </div>
      <div
        className="pointer-events-none absolute left-[-5%] top-[30%] rotate-[-13deg] animate-drift rounded-[3cqw] border-2 border-white bg-[image:linear-gradient(155deg,#fff,#fbfbef)] px-[2.7cqw] py-[2.4cqw] font-dm text-[length:5cqw] font-bold leading-[normal] tracking-[-0.05em] text-[#163d31] shadow-[inset_0_-4px_5px_#aba8952b,0_5px_0_#d9dccd,0_11px_18px_#204a352b] single:border"
        aria-hidden="true"
      >
        &lt;/&gt;
      </div>
      <div
        className="pointer-events-none absolute right-[-5%] top-[13%] rotate-[13deg] animate-glint font-[Arial] text-[length:17cqw] font-bold leading-none text-[#ffb258] [-webkit-text-stroke:1px_#ffcd83] [text-shadow:0_3px_#d47e24,0_7px_10px_#8e571732]"
        aria-hidden="true"
      >
        ✦
      </div>
      <div
        className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 items-center gap-1 rounded-[21px] border border-[#102f221c] bg-white p-[7px] text-[#152e25] shadow-[0_9px_22px_#1937291f,0_2px_3px_#1937290f] single:gap-0.5 single:rounded-[17px] single:p-[5px]"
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
            className="h-11 w-12 rounded-[14px] px-3 py-[11px] hover:bg-[#f0f3ed] aria-pressed:bg-[#153129] aria-pressed:text-[#b5ffcc] narrow:h-[39px] narrow:w-10 narrow:p-[9px] single:h-[37px] single:w-[42px] single:rounded-[11px] single:px-[11px] single:py-2"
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
