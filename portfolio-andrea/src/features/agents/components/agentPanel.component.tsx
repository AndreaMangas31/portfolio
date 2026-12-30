import { RefObject, useEffect, useRef, useState } from "react";
import { useMotion } from "../../../context/motion.context";
import { RichText } from "../../../components/ui/richText.component";
import { cx } from "../../../utils/generalFunctions.utils";
import { AGENT_ART_SIZE } from "../services/data";
import { Agent, AgentId } from "../services/interfaces";

// panel background and dot color per agent
const panelTones: Record<AgentId, string> = {
  zeus: "[--agent-label:theme(colors.agent-zeus-shadow)] bg-agent-zeus-bg after:bg-[image:radial-gradient(theme(colors.agent-zeus-shadow)_1px,transparent_1.2px)]",
  thor: "[--agent-label:theme(colors.agent-thor-shadow)] bg-agent-thor-bg after:bg-[image:radial-gradient(theme(colors.agent-thor-shadow)_1px,transparent_1.2px)]",
  argos: "[--agent-label:theme(colors.agent-argos-shadow)] bg-agent-argos-bg after:bg-[image:radial-gradient(theme(colors.agent-argos-shadow)_1px,transparent_1.2px)]",
  ares: "[--agent-label:theme(colors.agent-ares-shadow)] bg-agent-ares-bg after:bg-[image:radial-gradient(theme(colors.agent-ares-shadow)_1px,transparent_1.2px)]",
  clover: "[--agent-label:theme(colors.agent-clover-shadow)] bg-agent-clover-bg after:bg-[image:radial-gradient(theme(colors.agent-clover-shadow)_1px,transparent_1.2px)]",
  yuno: "[--agent-label:theme(colors.agent-yuno-shadow)] bg-agent-yuno-bg after:bg-[image:radial-gradient(theme(colors.agent-yuno-shadow)_1px,transparent_1.2px)]",
  senku: "[--agent-label:theme(colors.agent-senku-shadow)] bg-agent-senku-bg after:bg-[image:radial-gradient(theme(colors.agent-senku-shadow)_1px,transparent_1.2px)]",
  asta: "[--agent-label:theme(colors.agent-asta-shadow)] bg-agent-asta-bg after:bg-[image:radial-gradient(theme(colors.agent-asta-shadow)_1px,transparent_1.2px)]",
  ryusui: "[--agent-label:theme(colors.agent-ryusui-shadow)] bg-agent-ryusui-bg after:bg-[image:radial-gradient(theme(colors.agent-ryusui-shadow)_1px,transparent_1.2px)]",
  gamer: "[--agent-label:theme(colors.agent-gamer-shadow)] bg-agent-gamer-bg after:bg-[image:radial-gradient(theme(colors.agent-gamer-shadow)_1px,transparent_1.2px)]",
  ludo: "[--agent-label:theme(colors.agent-ludo-shadow)] bg-agent-ludo-bg after:bg-[image:radial-gradient(theme(colors.agent-ludo-shadow)_1px,transparent_1.2px)]",
};

interface AgentPanelProps {
  agent: Agent;
  textRef: RefObject<HTMLDivElement>;
  artRef: RefObject<HTMLDivElement>;
}

// 448px art: never above 224 css px, so it stays sharp on 2x screens
const artClass = "col-start-1 row-start-1 h-auto max-h-[224px] w-auto max-w-[224px] object-contain";

/** Big pastel card: the animated agent on the left, its story on the right (stacked on mobile). */
export const AgentPanel = ({ agent, textRef, artRef }: AgentPanelProps) => {
  const { motion } = useMotion();
  // which agent's loop has finished loading; until then its still frame shows
  const [loadedId, setLoadedId] = useState<AgentId | null>(null);
  const loopRef = useRef<HTMLImageElement>(null);
  const loopReady = motion && loadedId === agent.id;

  // a cached loop can be complete before onLoad gets a chance to fire
  useEffect(() => {
    const img = loopRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoadedId(agent.id);
  }, [agent.id, motion]);

  return (
    <div
      role="tabpanel"
      id="agent-panel"
      aria-labelledby={"agent-tab-" + agent.id}
      tabIndex={0}
      className={cx(
        "relative isolate grid min-h-[380px] grid-cols-[46%_54%] items-center overflow-hidden rounded-[27px] text-agent-panel-ink [transition:background_.3s_ease]",
        "bg-[image:radial-gradient(ellipse_at_18%_15%,theme(colors.agent-panel-glow),transparent_58%)]",
        // dotted texture fading out to the right (down on mobile)
        "after:pointer-events-none after:absolute after:inset-0 after:z-[-1] after:bg-[length:19px_19px] after:opacity-[0.19] after:content-['']",
        "after:[mask-image:linear-gradient(to_right,theme(colors.black),transparent_55%)] single:after:[mask-image:linear-gradient(theme(colors.black),transparent_55%)]",
        "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-focus",
        "[@media(min-width:741px)_and_(max-width:960px)]:min-h-[316px] single:grid-cols-1 single:content-start",
        panelTones[agent.id],
      )}
    >
      <div
        ref={artRef}
        className="relative grid aspect-[1.05] place-items-center single:mx-auto single:mt-3 single:aspect-square single:w-[65%] single:max-w-[245px]"
      >
        {/* still frame of the new agent right away, its loop fades in once loaded */}
        <img
          key={agent.id}
          src={agent.still}
          width={AGENT_ART_SIZE}
          height={AGENT_ART_SIZE}
          alt=""
          decoding="async"
          className={cx(artClass, "transition-opacity duration-300", loopReady && "opacity-0")}
        />
        {motion && (
          <img
            key={agent.id + "-loop"}
            ref={loopRef}
            src={agent.animated}
            width={AGENT_ART_SIZE}
            height={AGENT_ART_SIZE}
            alt=""
            decoding="async"
            onLoad={(event) => {
              // ignore a late load from a loop that was already swapped out
              if (event.currentTarget === loopRef.current) setLoadedId(agent.id);
            }}
            className={cx(artClass, "transition-opacity duration-300", loopReady ? "opacity-100" : "opacity-0")}
          />
        )}
      </div>
      <div ref={textRef} className="py-[35px] pl-0 pr-[11%] narrow:pr-[7%] single:px-[7%] single:pb-[26px] single:pt-3.5">
        <span className="font-mono text-[13px] uppercase tracking-[0.04em] text-[color:var(--agent-label)] single:text-[12px]">{agent.label}</span>
        <h3 className="pb-[17px] pt-3.5 text-[length:clamp(28px,2.7vw,39px)] font-bold leading-[1.08] tracking-[-0.057em] text-balance single:pb-3 single:pt-[9px]">
          {agent.title}
        </h3>
        <p className="text-[17px] leading-[1.58] tracking-[-0.018em] text-agent-panel-soft text-pretty narrow:text-[16px] [&_strong]:text-agent-panel-ink">
          <RichText text={agent.body} />
        </p>
      </div>
    </div>
  );
};
