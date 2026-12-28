import { useMotion } from "../../context/motion.context";
import { IconButton } from "./button.component";

export const MotionToggle = () => {
  const { motion, toggle } = useMotion();
  const label = motion ? "Pause motion" : "Enable motion";
  return (
    <IconButton
      className="motionToggle"
      icon={motion ? "pause" : "play"}
      label={label}
      title={label}
      aria-pressed={!motion}
      onClick={toggle}
    />
  );
};
