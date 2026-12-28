import { createContext, useContext } from "react";

export interface MotionState {
  /** true when animations are on. */
  motion: boolean;
  toggle: () => void;
}

export const MotionContext = createContext<MotionState>({ motion: true, toggle: () => {} });

export const useMotion = () => useContext(MotionContext);
