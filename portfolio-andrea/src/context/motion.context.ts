import { createContext, useContext } from "react";

export interface MotionState {
  /** true si las animaciones están activas. */
  motion: boolean;
  toggle: () => void;
}

export const MotionContext = createContext<MotionState>({ motion: true, toggle: () => {} });

export const useMotion = () => useContext(MotionContext);
