import { useRef, useState } from "react";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { RichText } from "../../../components/ui/richText.component";
import { useReveal } from "../../../hooks/useReveal";
import { fadeUpEnter } from "../../../utils/motion.utils";
import { AgentModeSwitch } from "../components/agentModeSwitch.component";
import { AgentPanel } from "../components/agentPanel.component";
import { AgentPicker } from "../components/agentPicker.component";
import { agents, agentsCopy, DEFAULT_AGENT } from "../services/data";
import { Agent, AgentId, AgentMode } from "../services/interfaces";

export const AgentsSection = () => {
  const [mode, setMode] = useState<AgentMode>("work");
  const [active, setActive] = useState<AgentId>(DEFAULT_AGENT);
  // personal agents (and their art) load on first switch, not with the home page
  const [personalAgents, setPersonalAgents] = useState<Agent[] | null>(null);
  const requestedMode = useRef<AgentMode>("work");
  const textRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const headRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();
  const team = mode === "personal" && personalAgents ? personalAgents : agents;
  const agent = team.find((item) => item.id === active) ?? team[0];
  const copy = agentsCopy.modes[mode];

  // wait for the new agent to render before animating it in
  const animateIn = () =>
    requestAnimationFrame(() => {
      fadeUpEnter(textRef.current);
      fadeUpEnter(artRef.current, { distance: 22 });
    });

  const choose = (id: AgentId) => {
    if (id === active) return;
    setActive(id);
    animateIn();
  };

  const showMode = (next: AgentMode, defaultId: AgentId) => {
    setMode(next);
    setActive(defaultId);
    animateIn();
  };

  const changeMode = async (next: AgentMode) => {
    if (next === requestedMode.current) return;
    requestedMode.current = next;
    if (next === "work") return showMode("work", DEFAULT_AGENT);
    const personal = await import("../services/personalData");
    // ignore it if the visitor went back to work while it loaded
    if (requestedMode.current !== "personal") return;
    setPersonalAgents(personal.personalAgents);
    showMode("personal", personal.DEFAULT_PERSONAL_AGENT);
  };

  return (
    <Section id="agents" aria-labelledby="agentsTitle" className="bg-paper">
      <div ref={headRef}>
        <SectionLabel>{copy.label}</SectionLabel>
        <SectionTitle highlight={agentsCopy.highlight}>
          <span id="agentsTitle">{agentsCopy.title}</span>
        </SectionTitle>
        <p className="max-w-[660px] pt-6 text-[19px] leading-[1.58] tracking-[-0.018em] text-soft text-pretty narrow:text-[16px] single:pt-4">
          <RichText text={copy.intro} />
        </p>
      </div>

      <div ref={gridRef} className="flex flex-col gap-6 pt-10 single:gap-4 single:pt-7">
        <AgentModeSwitch mode={mode} onChange={changeMode} />
        <div className="grid grid-cols-[32%_64%] items-stretch justify-between [@media(min-width:741px)_and_(max-width:960px)]:grid-cols-1 [@media(min-width:741px)_and_(max-width:960px)]:gap-[18px] single:grid-cols-1 single:gap-3">
          <AgentPicker agents={team} active={active} onSelect={choose} />
          <AgentPanel agent={agent} textRef={textRef} artRef={artRef} />
        </div>
      </div>
    </Section>
  );
};
