import { ImgHTMLAttributes } from "react";
import { useMotion } from "../../context/motion.context";

interface MotionImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  /** Animated loop, shown while motion is on. */
  animated: string;
  /** Still frame, shown when motion is paused (button or prefers-reduced-motion). */
  still: string;
  alt: string;
}

/** Image that swaps its animated loop for a still frame when motion is off. */
export const MotionImage = ({ animated, still, alt, ...rest }: MotionImageProps) => {
  const { motion } = useMotion();
  return <img src={motion ? animated : still} alt={alt} {...rest} />;
};
