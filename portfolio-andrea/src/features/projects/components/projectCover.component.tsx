import { CSSProperties } from "react";
import { ProjectCoverKind } from "../services/interfaces";
import { cx } from "../../../utils/generalFunctions.utils";

// same formulas as the prototype
const waveHeights = Array.from({ length: 56 }, (_, i) => 7 + Math.sin(i * 0.68) ** 2 * (23 + 50 * Math.cos(0.22 * i + 1) ** 2));
const chartHeights = Array.from(
  { length: 40 },
  (_, i) => 16 + i * 1.35 + 9 * Math.sin(i * 0.7) + 13 * Math.cos(i * 0.38) + 8 * Math.sin(i * 1.1),
);

/** `live`: animate right away (dialog). Otherwise bars wait for the card's `seen` class. */
type ArtProps = { live?: boolean };

const barAnimations = {
  wave: {
    live: "animate-wave",
    // on hover (desktop) odd bars get out of sync
    card: "group-[.seen]:animate-wave hoverfx:odd:group-hover:[animation-delay:-0.38s]",
  },
  chart: { live: "origin-bottom animate-rise", card: "group-[.seen]:origin-bottom group-[.seen]:animate-rise" },
};

const Bars = ({ heights, className }: { heights: number[]; className: string }) => (
  <>
    {heights.map((h, i) => (
      <span key={i} aria-hidden="true" className={cx("[font-size:inherit]", className)} style={{ height: `${h}%`, "--step": i % 40 } as CSSProperties} />
    ))}
  </>
);

const VoicePoster = ({ live }: ArtProps) => (
  <>
    <div className="absolute top-[18%] flex h-[56%] w-[91%] items-center justify-center gap-[0.8cqw]">
      <Bars
        heights={waveHeights}
        className={cx(
          "w-[0.76cqw] rounded-[1cqw] bg-[image:linear-gradient(white,theme(colors.poster-voice-bar-end))]",
          live ? barAnimations.wave.live : barAnimations.wave.card,
        )}
      />
    </div>
    <div className="flex aspect-square w-[29%] -translate-y-[9%] items-center justify-center gap-[3.3cqw] rounded-[50%] bg-[image:radial-gradient(ellipse_at_34%_10%,theme(colors.poster-voice-shine),transparent_42%),radial-gradient(circle_at_38%_30%,theme(colors.poster-voice-orb-1),theme(colors.poster-voice-orb-2)_49%,theme(colors.poster-voice-orb-3)_73%,theme(colors.poster-voice-orb-4)_100%)] shadow-[inset_0_0_2cqw_theme(colors.white-60),0_3cqw_6cqw_-2cqw_theme(colors.poster-voice-shadow)]">
      <span aria-hidden="true" className="[font-size:inherit] h-[20%] w-[9%] rounded-[50px] bg-poster-voice-eye shadow-[0_0.4cqw_0.6cqw_theme(colors.white-53)]" />
      <span aria-hidden="true" className="[font-size:inherit] h-[20%] w-[9%] rounded-[50px] bg-poster-voice-eye shadow-[0_0.4cqw_0.6cqw_theme(colors.white-53)]" />
    </div>
    <div className="absolute bottom-[8%] font-dm text-[length:3.1cqw] font-bold leading-[normal] tracking-[-0.04em] text-poster-voice-ink">
      Listening<span>…</span>
    </div>
  </>
);

const fakeRow =
  "flex items-center gap-[1cqw] border-t border-t-white-13 py-[1.5cqw] font-dm text-[length:2cqw] font-normal leading-[normal] tracking-[0]";

const FakeRow = ({ children }: { children: string }) => (
  <div className={fakeRow}>
    <span className="h-[2cqw] w-[2cqw] rounded-[50%] bg-poster-trend-dot" />
    <span className="flex-1">{children}</span>
    <span aria-hidden="true" className="font-bold [font-size:inherit]">↗</span>
  </div>
);

const TrendPoster = ({ live }: ArtProps) => (
  <div className="absolute left-[11%] top-[15%] flex w-[78%] rotate-[-4deg] flex-col gap-[2cqw] rounded-t-[2.6cqw] bg-poster-trend-panel px-[4cqw] py-[3.2cqw] font-dm text-[length:2.5cqw] font-bold leading-[normal] tracking-[-0.03em] text-white shadow-[0_3cqw_6cqw_theme(colors.poster-trend-shadow)]">
    <div className="flex items-center gap-[1cqw]">
      <span className="font-[Arial] text-[length:4cqw] font-normal leading-none text-poster-trend-star">✳</span>
      <span className="flex-1">IntelliTrends</span>
      <small className="font-[Mono] text-[length:1.6cqw] font-normal leading-[normal] text-poster-trend-live">● &nbsp; Live feed</small>
    </div>
    <div className="border-t border-t-white-13 pt-[2cqw] text-[length:4cqw] tracking-[-0.05em]">
      <div>
        Today’s briefing
        <div className="py-[1cqw] font-[Mono] text-[length:1.5cqw] font-normal leading-[normal] tracking-[0] text-poster-trend-muted">
          Technology &nbsp; / &nbsp; Top stories
        </div>
      </div>
      <div className="flex h-[16cqw] pb-[2cqw] gap-[0.62cqw] items-end overflow-hidden">
        <Bars
          heights={chartHeights}
          className={cx(
            "flex-1 rounded-t-[1cqw] bg-[image:linear-gradient(theme(colors.poster-trend-bar),theme(colors.poster-trend-bar-end))]",
            live ? barAnimations.chart.live : barAnimations.chart.card,
          )}
        />
      </div>
      <FakeRow>Developer tools</FakeRow>
      <FakeRow>Artificial intelligence</FakeRow>
    </div>
  </div>
);

const PiratePoster = () => (
  <>
    <div className="absolute aspect-square w-[47%] rounded-[50%] border border-dashed border-white-53 shadow-[0_0_0_3cqw_theme(colors.white-7),0_0_0_12cqw_theme(colors.white-7)]" />
    <div className="relative h-[34%] w-[56%] translate-y-[40%] rotate-[-12deg] rounded-[50%] bg-[image:repeating-radial-gradient(ellipse,theme(colors.poster-pirate-hat-1)_0_0.65cqw,theme(colors.poster-pirate-hat-2)_0.8cqw_1cqw)] shadow-[0_1.4cqw_0_theme(colors.poster-pirate-hat-edge),0_4cqw_4cqw_theme(colors.poster-pirate-shadow)]">
      <div className="absolute bottom-[30%] left-[19.5%] h-[127%] w-[61%] rounded-[50%_50%_48%_48%/70%_70%_27%_27%] border-b-[length:5.7cqw] border-b-poster-pirate-band bg-[image:radial-gradient(ellipse_at_30%_10%,theme(colors.poster-pirate-shine),transparent_55%),repeating-radial-gradient(ellipse_at_top,theme(colors.poster-pirate-crown-1)_0_0.6cqw,theme(colors.poster-pirate-crown-2)_0.7cqw_1cqw)] shadow-[inset_-4cqw_-0.8cqw_4cqw_theme(colors.poster-pirate-crown-shade),0_0.5cqw_2cqw_theme(colors.poster-pirate-crown-shadow)]" />
    </div>
    <div className="absolute right-[19%] top-[10%] font-[Arial] text-[length:8cqw] font-normal leading-[normal] text-white">✦</div>
  </>
);

const tile = "grid place-items-center rounded-[3cqw] font-dm font-bold tracking-[-0.08em]";
const tiles = [
  { t: "2", c: "w-[15%] aspect-[0.86] bg-poster-math-tile text-[length:10cqw] text-poster-math-ink shadow-[0_1.3cqw_theme(colors.poster-math-tile-edge),0_2cqw_3cqw_theme(colors.poster-math-shadow),inset_0_0.5cqw_0.8cqw_white] [transform:rotate(-11deg)_translateY(-18%)]" },
  { t: "+", c: "w-[9%] aspect-[0.86] text-[length:8cqw] text-poster-math-sign [transform:rotate(0)]" },
  { t: "3", c: "w-[15%] aspect-[0.86] bg-poster-math-tile-green text-[length:10cqw] text-poster-math-ink shadow-[0_1.3cqw_theme(colors.poster-math-tile-green-edge),0_2cqw_3cqw_theme(colors.poster-math-shadow)] [transform:translateY(10%)_rotate(9deg)]" },
  { t: "=", c: "w-[9%] aspect-[0.86] text-[length:8cqw] text-poster-math-sign [transform:rotate(0)]" },
  { t: "?", c: "w-[15%] aspect-[0.86] bg-poster-math-tile-lilac text-[length:10cqw] text-poster-math-lilac-ink shadow-[0_1.3cqw_theme(colors.poster-math-lilac-edge),0_2cqw_3cqw_theme(colors.poster-math-shadow)] [transform:rotate(12deg)_translateY(-27%)]" },
];

const MathPoster = () => (
  <>
    {tiles.map(({ t, c }) => (
      <div key={t} className={cx(tile, c, "leading-none")}>
        {t}
      </div>
    ))}
  </>
);

const art: Record<ProjectCoverKind, (props: ArtProps) => JSX.Element> = {
  voice: VoicePoster,
  trend: TrendPoster,
  pirate: PiratePoster,
  math: MathPoster,
};

/** Decorative css art for a project poster. */
export const ProjectCover = ({ kind, live }: { kind: ProjectCoverKind } & ArtProps) => {
  const Art = art[kind];
  return <Art live={live} />;
};
