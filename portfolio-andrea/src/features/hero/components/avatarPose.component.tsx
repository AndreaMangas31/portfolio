import { useState } from "react";
import { avatars } from "../../../assets/avatars/avatars";
import { IconButton } from "../../../components/ui/button.component";
import { DetailDialog } from "../../../components/ui/detailDialog.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { DEFAULT_LOOK, looks } from "../services/data";

/** Ventana «andrea.tsx» con el selector de poses de Mini Andrea y ampliación del retrato. */
export const AvatarPose = () => {
  const [mode, setMode] = useState(DEFAULT_LOOK);
  const [expanded, setExpanded] = useState(false);
  const current = avatars[looks[mode].avatar];

  return (
    <div className="studio">
      <div className="window">
        <div className="chrome">
          <span className="dots" aria-hidden="true">
            <b />
            <b />
            <b />
          </span>
          <span className="mono filename">andrea.tsx</span>
          <IconButton icon="max" label="Expand portrait" onClick={() => setExpanded(true)} />
        </div>
        <div className="viewport" data-mode={mode}>
          <div className="sun" />
          {looks.map((look, index) => {
            const image = avatars[look.avatar];
            return (
              <img
                key={look.avatar}
                className={cx("mainAv", index !== mode && "other")}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                aria-hidden={index !== mode}
                fetchPriority={index === DEFAULT_LOOK ? "high" : "low"}
                decoding="async"
              />
            );
          })}
        </div>
      </div>
      <div className="float codekey" aria-hidden="true">
        &lt;/&gt;
      </div>
      <div className="float sparkle" aria-hidden="true">
        ✦
      </div>
      <div className="tools" role="group" aria-label="Choose Andrea’s look">
        {looks.map((look, index) => (
          <IconButton
            key={look.avatar}
            icon={look.icon}
            label={look.label}
            title={look.label}
            aria-pressed={index === mode}
            onClick={() => setMode(index)}
          />
        ))}
      </div>
      <div className="scribble" aria-hidden="true">
        <span>Try a look!</span>
        <svg viewBox="0 0 84 34">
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
          <img src={current.src} width={current.width} height={current.height} alt={current.alt} />
        </DetailDialog>
      )}
    </div>
  );
};
