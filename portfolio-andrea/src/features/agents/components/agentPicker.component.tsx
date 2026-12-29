import { KeyboardEvent, useRef } from "react";
import { Icon } from "../../../components/ui/icon.component";
import { interactive } from "../../../components/ui/styles";
import { cx } from "../../../utils/generalFunctions.utils";
import { agents, agentsCopy } from "../services/data";
import { AgentId } from "../services/interfaces";

// pastel icon tile per agent
const iconTones: Record<AgentId, string> = {
  zeus: "bg-agent-zeus-bg text-agent-zeus-shadow",
  thor: "bg-agent-thor-bg text-agent-thor-shadow",
  argos: "bg-agent-argos-bg text-agent-argos-shadow",
  ares: "bg-agent-ares-bg text-agent-ares-shadow",
};

interface AgentPickerProps {
  active: AgentId;
  onSelect: (id: AgentId) => void;
}

/** Vertical list of agents on desktop, a row of four on tablet and mobile. Tabs: arrows, Home and End move and select. */
export const AgentPicker = ({ active, onSelect }: AgentPickerProps) => {
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = agents.length - 1;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let target: number | undefined;
    if (event.key === "Home") target = 0;
    else if (event.key === "End") target = last;
    else if (step) target = (index + step + agents.length) % agents.length;
    if (target === undefined) return;
    event.preventDefault();
    onSelect(agents[target].id);
    tabsRef.current[target]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={agentsCopy.selectorLabel}
      className="grid content-start gap-2.5 [@media(min-width:741px)_and_(max-width:960px)]:grid-cols-4 [@media(min-width:741px)_and_(max-width:960px)]:gap-2 single:grid-cols-4 single:gap-1.5"
    >
      {agents.map((agent, index) => {
        const selected = agent.id === active;
        return (
          <button
            key={agent.id}
            ref={(el) => {
              tabsRef.current[index] = el;
            }}
            type="button"
            role="tab"
            id={"agent-tab-" + agent.id}
            aria-selected={selected}
            aria-controls="agent-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(agent.id)}
            onKeyDown={(event) => onKey(event, index)}
            className={cx(
              interactive,
              "[transition:background_.22s,color_.22s,border-color_.22s]",
              "flex items-center gap-[18px] rounded-[20px] border border-line bg-card px-[6%] py-[15px] text-left hover:border-brand",
              "narrow:gap-3 narrow:px-[5%] narrow:py-3",
              "[@media(min-width:741px)_and_(max-width:960px)]:flex-col [@media(min-width:741px)_and_(max-width:960px)]:justify-center [@media(min-width:741px)_and_(max-width:960px)]:gap-[7px] [@media(min-width:741px)_and_(max-width:960px)]:px-1 [@media(min-width:741px)_and_(max-width:960px)]:py-3 [@media(min-width:741px)_and_(max-width:960px)]:text-center",
              "single:flex-col single:justify-center single:gap-1.5 single:rounded-[17px] single:px-0 single:py-2.5 single:text-center xxs:rounded-[13px]",
              selected && "border-agent-selected bg-agent-selected text-white hover:border-agent-selected",
            )}
          >
            <span
              aria-hidden="true"
              className={cx(
                "grid h-[52px] w-[52px] flex-none place-items-center rounded-[17px] narrow:h-[42px] narrow:w-[42px] narrow:rounded-[13px] single:h-8 single:w-8 single:rounded-[10px]",
                iconTones[agent.id],
              )}
            >
              <Icon name={agent.icon} className="h-[27px] w-[27px] narrow:h-[22px] narrow:w-[22px] single:h-[18px] single:w-[18px]" />
            </span>
            <span>
              <span className="block text-[24px] font-bold leading-[1.2] tracking-[-0.05em] [@media(min-width:741px)_and_(max-width:960px)]:text-[20px] single:text-[17px] xxs:text-[14px]">
                {agent.name}
              </span>
              <span className="block pt-[3px] text-[15px] leading-[1.5] opacity-[0.82] narrow:text-[13px] [@media(min-width:741px)_and_(max-width:960px)]:text-[12px] single:hidden">
                {agent.role}
              </span>
            </span>
            <Icon
              name="right"
              className={cx(
                "ml-auto h-[19px] w-[19px] [@media(min-width:741px)_and_(max-width:960px)]:hidden single:hidden",
                selected && "text-agent-selected-arrow",
              )}
            />
          </button>
        );
      })}
    </div>
  );
};
