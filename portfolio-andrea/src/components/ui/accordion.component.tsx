import { ReactNode, useState } from "react";
import { Icon } from "./icon.component";
import { interactive } from "./styles";
import { cx } from "../../utils/generalFunctions.utils";

export interface AccordionItem {
  id: string;
  summary: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Open index at start (null = all closed). */
  defaultOpen?: number | null;
  /** Called on open/close with the open index or null. */
  onChange?: (open: number | null) => void;
}

/** Native <details>/<summary> accordion: keyboard works for free. One panel open at a time. */
export const Accordion = ({ items, defaultOpen = 0, onChange }: AccordionProps) => {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <>
      {items.map((item, index) => (
        <details
          key={item.id}
          // the panel content fades in when it opens
          className="group border-b border-b-line py-[25px] single:py-[21px] [&[open]>*:not(summary)]:animate-unveil"
          open={open === index}
          onToggle={(event) => {
            const isOpen = event.currentTarget.open;
            if (isOpen && open !== index) {
              setOpen(index);
              onChange?.(index);
            } else if (!isOpen && open === index) {
              setOpen(null);
              onChange?.(null);
            }
          }}
        >
          <summary
            className={cx(
              interactive,
              "flex items-center list-none justify-between text-[length:clamp(25px,2.35vw,36px)] font-bold leading-[1.16] tracking-[-0.045em] [&::-webkit-details-marker]:hidden",
            )}
          >
            {item.summary}
            <Icon name="plus" className="transition-all duration-300 ease-[ease] group-open:rotate-45" />
          </summary>
          {item.content}
        </details>
      ))}
    </>
  );
};
