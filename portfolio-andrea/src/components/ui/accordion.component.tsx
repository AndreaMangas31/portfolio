import { ReactNode, useState } from "react";
import { Icon } from "./icon.component";

export interface AccordionItem {
  id: string;
  summary: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Índice abierto al principio (null = todos cerrados). */
  defaultOpen?: number | null;
  /** Avisa al abrir o cerrar; recibe el índice abierto o null. */
  onChange?: (open: number | null) => void;
}

/**
 * Acordeón con <details>/<summary> nativos: se maneja con teclado (Tab + Enter/Espacio)
 * sin JavaScript extra. Solo un panel abierto a la vez.
 */
export const Accordion = ({ items, defaultOpen = 0, onChange }: AccordionProps) => {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <>
      {items.map((item, index) => (
        <details
          key={item.id}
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
          <summary>
            {item.summary}
            <Icon name="plus" />
          </summary>
          {item.content}
        </details>
      ))}
    </>
  );
};
