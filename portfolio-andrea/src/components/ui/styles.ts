// Class bits shared by several components.

/** Centered column: 1190px max, a bit wider on small screens. */
export const wrap = "mx-auto w-[min(86%,1190px)] narrow:w-[88%] single:w-[89%]";

/** Base for every link/button: no tap flash and our blue focus ring. */
export const interactive =
  "cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#5995ff]";

/** Default hover transition for links and buttons. */
export const transitionBase = "[transition:background_.22s,color_.22s,transform_.25s]";
