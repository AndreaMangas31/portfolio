import { KeyboardEvent, useRef, useState } from "react";
import { SectionLabel, Section, SectionTitle } from "../../../components/ui/section.component";
import { interactive } from "../../../components/ui/styles";
import { TextLink } from "../../../components/ui/textLink.component";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";
import { fadeUpEnter } from "../../../utils/motion.utils";
import { CaseVisual } from "../components/caseVisual.component";
import { impactCases, impactCopy } from "../services/data";
import { RichText } from "../../../components/ui/richText.component";

const pad = (n: number) => String(n).padStart(2, "0");

export const ImpactSection = () => {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const wordsRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const headRef = useReveal<HTMLDivElement>();
  const casesRef = useReveal<HTMLDivElement>();

  const choose = (index: number) => {
    setActive(index);
    // wait for the new panel to render before animating it in
    requestAnimationFrame(() => {
      fadeUpEnter(wordsRef.current);
      fadeUpEnter(visualRef.current, { distance: 8 });
    });
  };

  // arrows move between tabs (wrapping), Home/End jump to the first/last one
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = impactCases.length - 1;
    const target = { Home: 0, End: last, ArrowRight: (index + 1) % (last + 1), ArrowLeft: (index + last) % (last + 1) }[
      event.key
    ];
    if (target === undefined) return;
    event.preventDefault();
    choose(target);
    tabsRef.current[target]?.focus();
  };

  return (
    <Section id="impact" aria-labelledby="impactTitle" className="bg-card">
      <div ref={headRef}>
        <SectionLabel>{impactCopy.label}</SectionLabel>
        <SectionTitle highlight="behind the code">
          <span id="impactTitle">Decisions</span>
        </SectionTitle>
      </div>

      <div className="group/cases" ref={casesRef}>
        <div
          role="tablist"
          aria-label={impactCopy.tabsLabel}
          className="grid grid-cols-4 gap-4 pb-[34px] pt-[42px] midtab:gap-3 midtab:py-[25px] single:grid-cols-2 single:gap-x-2.5 single:gap-y-1 single:py-[22px]"
        >
          {impactCases.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabsRef.current[index] = el;
                }}
                type="button"
                role="tab"
                id={"choice" + index}
                aria-selected={selected}
                aria-controls={"study" + index}
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(index)}
                onKeyDown={(event) => onTabKey(event, index)}
                className={cx(
                  interactive,
                  "relative border-b-2 border-b-line pb-[19px] pt-4 text-left text-soft hover:text-brand single:pb-[13px] single:pt-[7px]",
                  "after:absolute after:inset-x-0 after:bottom-[-2px] after:h-[3px] after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-[280ms] after:content-['']",
                  selected && "text-brand after:scale-x-100",
                )}
              >
                <span className="block font-mono text-[13px] uppercase tracking-[0.03em] midtab:text-[11px] single:text-[12px]">
                  {pad(index + 1)} <span className="single:hidden">/ {item.topic}</span>
                </span>
                <span
                  className={cx(
                    "block pt-1.5 text-[length:clamp(17px,1.6vw,23px)] font-bold leading-[1.25] tracking-[-0.04em] single:hidden",
                    selected &&
                      "after:pl-[0.23em] after:text-[0.85em] after:font-normal after:content-['↓'] narrow:after:content-none",
                  )}
                >
                  {item.headline}
                </span>
                <span className="hidden pt-0.5 text-[length:clamp(15px,4.5vw,19px)] font-bold leading-[1.25] tracking-[-0.04em] single:block single:text-[length:clamp(14px,4.2vw,18px)] xs:text-[15px]">
                  {item.short}
                </span>
              </button>
            );
          })}
        </div>

        {impactCases.map((item, index) => (
          <div
            key={item.id}
            role="tabpanel"
            id={"study" + index}
            aria-labelledby={"choice" + index}
            tabIndex={0}
            hidden={index !== active}
            className="grid grid-cols-[42%_52%] items-center [&[hidden]]:hidden justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand narrow:grid-cols-[43%_52%] single:flex single:flex-col single:items-stretch single:gap-[25px]"
          >
            <div ref={index === active ? visualRef : undefined}>
              <CaseVisual study={item} />
            </div>
            <div ref={index === active ? wordsRef : undefined}>
              <h3 className="pb-[19px] text-[length:clamp(28px,2.95vw,44px)] font-bold leading-[1.07] tracking-[-0.055em] text-balance midtab:text-[27px] single:pb-[13px] single:text-[length:clamp(27px,7.5vw,33px)]">
                {item.title}
              </h3>
              {item.paragraphs.map((text, i) => (
                <p
                  key={text}
                  className={cx(
                    "text-[18px] leading-[1.6] tracking-[-0.02em] text-soft text-pretty narrow:text-[16px] single:text-[16px]",
                    i > 0 && "pt-3",
                  )}
                >
                  <RichText text={text} />
                </p>
              ))}
              {item.link && (
                <TextLink href={item.link.href} icon="ne">
                  {item.link.label}
                </TextLink>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
