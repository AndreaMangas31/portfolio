import { CSSProperties } from "react";
import { PosterKind } from "../services/interfaces";

/** Barras de la onda de voz y la gráfica: mismas fórmulas que el prototipo. */
const waveHeights = Array.from({ length: 56 }, (_, i) => 7 + Math.sin(i * 0.68) ** 2 * (23 + 50 * Math.cos(0.22 * i + 1) ** 2));
const chartHeights = Array.from(
  { length: 40 },
  (_, i) => 16 + i * 1.35 + 9 * Math.sin(i * 0.7) + 13 * Math.cos(i * 0.38) + 8 * Math.sin(i * 1.1),
);

const Bars = ({ heights }: { heights: number[] }) => (
  <>
    {heights.map((h, i) => (
      <b key={i} style={{ height: `${h}%`, "--step": i % 40 } as CSSProperties} />
    ))}
  </>
);

const VoicePoster = () => (
  <>
    <div className="wave">
      <Bars heights={waveHeights} />
    </div>
    <div className="ball">
      <b />
      <b />
    </div>
    <div className="voiceprompt">
      Listening<span>…</span>
    </div>
  </>
);

const TrendPoster = () => (
  <div className="dash">
    <div className="dashbar">
      <span className="logoi">✳</span> IntelliTrends <small>● &nbsp; Live feed</small>
    </div>
    <div className="dashbody">
      <div>
        Today’s briefing<div className="dashsub">Technology &nbsp; / &nbsp; Top stories</div>
      </div>
      <div className="chart">
        <Bars heights={chartHeights} />
      </div>
      <div className="fake">
        <span />
        Developer tools <b>↗</b>
      </div>
      <div className="fake">
        <span />
        Artificial intelligence <b>↗</b>
      </div>
    </div>
  </div>
);

const PiratePoster = () => (
  <>
    <div className="mapring" />
    <div className="hat">
      <div />
    </div>
    <div className="wind">✦</div>
  </>
);

const MathPoster = () => (
  <>
    {["2", "+", "3", "=", "?"].map((t, i) => (
      <div key={i} className="tile">
        {t}
      </div>
    ))}
  </>
);

const art: Record<PosterKind, () => JSX.Element> = {
  voice: VoicePoster,
  trend: TrendPoster,
  pirate: PiratePoster,
  math: MathPoster,
};

/** Portada ilustrada en CSS de un proyecto (decorativa). */
export const PosterArt = ({ kind }: { kind: PosterKind }) => {
  const Art = art[kind];
  return <Art />;
};
