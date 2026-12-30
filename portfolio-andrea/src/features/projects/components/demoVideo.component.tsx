import { useMotion } from "../../../context/motion.context";
import { ProjectVideo } from "../services/interfaces";

interface DemoVideoProps {
  video: ProjectVideo;
  /** Still frame shown before it plays. */
  poster?: string;
}

/**
 * Demo video for a detail. Motion on: muted loop that plays right away.
 * Motion off: poster plus controls, nothing downloads until I press play.
 */
export const DemoVideo = ({ video, poster }: DemoVideoProps) => {
  const { motion } = useMotion();
  return (
    <video
      // remount when motion changes so autoplay/preload apply again
      key={String(motion)}
      className="absolute inset-0 h-full w-full object-cover"
      src={video.src}
      width={video.width}
      height={video.height}
      poster={poster}
      aria-label={video.alt}
      autoPlay={motion}
      muted
      loop
      playsInline
      controls={!motion}
      preload={motion ? "auto" : "none"}
    />
  );
};
