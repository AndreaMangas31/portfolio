import { ReactNode, useEffect, useRef } from "react";
import { fadeUpEnter } from "../../utils/motion.utils";
import { IconButton } from "./button.component";

interface DetailDialogProps {
  onClose: () => void;
  children: ReactNode;
  /** id of the inner title; without a visible title use `label`. */
  labelledBy?: string;
  label?: string;
}

/** Big images inside a dialog: fit the screen, sit on the wash color. */
export const dialogImage = "max-h-[85dvh] w-full bg-wash object-contain object-[center_bottom]";

/** Text column under the poster/scene of a detail. */
export const DetailInfo = ({ children }: { children: ReactNode }) => (
  <div className="clear-both px-[7%] pb-[38px] pt-[30px]">{children}</div>
);

/** Detail title (h2). */
export const DetailTitle = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h2 id={id} className="pb-4 text-[length:clamp(30px,5vw,47px)] font-bold leading-[1.03] tracking-[-0.07em]">
    {children}
  </h2>
);

/**
 * Native modal (<dialog> + showModal): traps focus, Escape closes it
 * and focus goes back to whatever opened it.
 */
export const DetailDialog = ({ onClose, children, labelledBy, label }: DetailDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement as HTMLElement | null;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });
    fadeUpEnter(contentRef.current);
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
      // every <p> inside reads like body copy
      className="max-h-[90dvh] w-[min(92%,660px)] max-w-[96vw] overscroll-contain rounded-[24px] border-0 bg-paper p-0 text-ink backdrop:bg-overlay backdrop:backdrop-blur-[8px] [&_p+p]:pt-3 [&_p]:text-[18px] [&_p]:leading-[1.6] [&_p]:tracking-[-0.015em] [&_p]:text-soft single:[&_p]:text-[16px]"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <IconButton
        ref={closeRef}
        // negative bottom margin lets the floating button overlap the content, no gap/padding way to do that
        className="sticky right-[15px] top-[14px] z-[2] float-right mb-[-54px] mr-[14px] mt-[14px] h-10 w-10 rounded-[50%] bg-white p-2.5 text-dialog-close shadow-[0_3px_12px_theme(colors.dialog-close-shadow)]"
        icon="x"
        label="Close dialog"
        onClick={onClose}
      />
      <div ref={contentRef} className="w-full">
        {children}
      </div>
    </dialog>
  );
};
