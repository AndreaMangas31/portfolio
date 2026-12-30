import { KeyboardEvent, useRef } from "react";
import { Icon } from "../../../components/ui/icon.component";
import { interactive, pill } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { agentsCopy } from "../services/data";
import { AgentMode } from "../services/interfaces";

const modes = Object.keys(agentsCopy.modes) as AgentMode[];

interface AgentModeSwitchProps {
  mode: AgentMode;
  onChange: (mode: AgentMode) => void;
}

/** Two-option segmented switch (Work / Personal). Radio group: arrows move and select. */
export const AgentModeSwitch = ({ mode, onChange }: AgentModeSwitchProps) => {
  const radiosRef = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const target = (index + step + modes.length) % modes.length;
    onChange(modes[target]);
    radiosRef.current[target]?.focus();
  };

  return (
    <div role="radiogroup" aria-label={agentsCopy.modeLabel} className={cx(pill, "flex gap-1 self-start bg-card p-1")}>
      {modes.map((item, index) => {
        const checked = item === mode;
        const { name, icon } = agentsCopy.modes[item];
        return (
          <button
            key={item}
            ref={(el) => {
              radiosRef.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(item)}
            onKeyDown={(event) => onKey(event, index)}
            className={cx(
              interactive,
              "[transition:background_.22s,color_.22s]",
              "flex items-center gap-2 rounded-[40px] px-5 py-2 text-[15px] font-bold tracking-[-0.02em] text-soft hover:text-ink single:px-4",
              checked && "bg-agent-selected text-white hover:text-white",
              // dark mode: same brand-green outline as the selected agent card
              checked && "dark:ring-2 dark:ring-inset dark:ring-brand",
            )}
          >
            <Icon name={icon} className="h-[18px] w-[18px]" />
            {name}
          </button>
        );
      })}
    </div>
  );
};
