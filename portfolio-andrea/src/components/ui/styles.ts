// Class bits shared by several components.

/** Centered column: 1190px max, a bit wider on small screens. */
export const pageContainer = "mx-auto w-[min(86%,1190px)] narrow:w-[88%] single:w-[89%]";

/** Base for every link/button: no tap flash and our blue focus ring. */
export const interactive =
  "cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-focus";

/** Default hover transition for links and buttons. */
export const transitionBase = "[transition:background_.22s,color_.22s,transform_.25s]";

/** Soft body copy (hero lead, about, dialogs). */
export const bodyText = "text-[18px] leading-[1.6] tracking-[-0.015em] text-soft";

/** Faint grid drawn behind an illustration (needs relative + isolate on the parent). */
export const gridPattern =
  "before:absolute before:inset-0 before:z-[-1] before:bg-[image:linear-gradient(theme(colors.white-33)_1px,transparent_1px),linear-gradient(90deg,theme(colors.white-33)_1px,transparent_1px)] before:bg-[length:35px_35px] before:content-[''] before:[mask-image:linear-gradient(130deg,theme(colors.black),theme(colors.black-27))]";

/** Rounded outline pill (filters, chips, post links). */
export const pill = "rounded-[40px] border border-line";
