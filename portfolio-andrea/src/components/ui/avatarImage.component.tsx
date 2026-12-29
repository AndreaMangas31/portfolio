import { ImgHTMLAttributes } from "react";
import { AvatarName, avatars } from "../../assets/avatars/avatars";
import { cx } from "../../utils/generalFunctions.utils";

interface AvatarImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  name: AvatarName;
  /** true below the fold: lazy load. */
  lazy?: boolean;
}

/** Portrait <img> with real size, async decoding and optional lazy. */
export const AvatarImage = ({ name, lazy = true, alt, className, ...rest }: AvatarImageProps) => {
  const image = avatars[name];
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      {...rest}
      className={cx("w-full", className)}
    />
  );
};
