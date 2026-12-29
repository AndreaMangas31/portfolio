import { useRef, useState } from "react";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { RichText } from "../../../components/ui/richText.component";
import { useReveal } from "../../../hooks/useReveal";
import { fadeUpEnter } from "../../../utils/motion.utils";
import { AgentPanel } from "../components/agentPanel.component";
import { AgentPicker } from "../components/agentPicker.component";
import { agents, agentsCopy, DEFAULT_AGENT } from "../services/data";
import { AgentId } from "../services/interfaces";

export const AgentsSection = () => {
  const [active, setActive] = useState<AgentId>(DEFAULT_AGENT);
  const textRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const headRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();
  const agent = agents.find((item) => item.id === active) ?? agents[0];

  const choose = (id: AgentId) => {
    if (id === active) return;
    setActive(id);
    // wait for the new agent to render before animating it in
    requestAnimationFrame(() => {
      fadeUpEnter(textRef.current);
      fadeUpEnter(artRef.current, { distance: 22 });
    });
  };

  return (
    <Section id="agents" aria-labelledby="agentsTitle" className="bg-paper">
      <div ref={headRef}>
        <SectionLabel>{agentsCopy.label}</SectionLabel>
        <SectionTitle highlight={agentsCopy.highlight}>
          <span id="agentsTitle">{agentsCopy.title}</span>
        </SectionTitle>
        <p className="max-w-[660px] pt-6 text-[19px] leading-[1.58] tracking-[-0.018em] text-soft text-pretty narrow:text-[16px] single:pt-4">
          <RichText text={agentsCopy.intro} />
        </p>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-[32%_64%] items-stretch justify-between pt-10 [@media(min-width:741px)_and_(max-width:960px)]:grid-cols-1 [@media(min-width:741px)_and_(max-width:960px)]:gap-[18px] single:grid-cols-1 single:gap-3 single:pt-7"
      >
        <AgentPicker active={active} onSelect={choose} />
        <AgentPanel agent={agent} textRef={textRef} artRef={artRef} />
      </div>
    </Section>
  );
};
