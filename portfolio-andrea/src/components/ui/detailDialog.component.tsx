import { ReactNode, useEffect, useRef } from "react";
import "./detailDialog.css";
import { enter } from "../../utils/motion.utils";
import { IconButton } from "./button.component";

interface DetailDialogProps {
  onClose: () => void;
  children: ReactNode;
  /** id del título interno; si no hay título visible, usa `label`. */
  labelledBy?: string;
  label?: string;
}

/**
 * Ventana modal nativa (<dialog> + showModal): atrapa el foco, Escape la cierra
 * y al cerrarse devuelve el foco al elemento que la abrió.
 */
export const DetailDialog = ({ onClose, children, labelledBy, label }: DetailDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });
    enter(dialog.querySelector(".dialogContent"));
    return () => {
      if (dialog.open) dialog.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <IconButton ref={closeRef} className="close" icon="x" label="Close dialog" onClick={onClose} />
      <div className="dialogContent">{children}</div>
    </dialog>
  );
};
