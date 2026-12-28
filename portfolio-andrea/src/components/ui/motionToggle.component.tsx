import { useMotion } from "../../context/motion.context";
import { IconButton } from "./button.component";

export const MotionToggle = () => {
  const { motion, toggle } = useMotion();
  const label = motion ? "Pause motion" : "Enable motion";
  return (
    <IconButton
      className="h-5 w-5 hover:text-brand single:w-[18px] [&_svg]:stroke-[3]"
      icon={motion ? "pause" : "play"}
      label={label}
      title={label}
      aria-pressed={!motion}
      onClick={toggle}
    />
  );
};
