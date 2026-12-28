import { ImgHTMLAttributes } from "react";
import { AvatarName, avatars } from "../../assets/avatars/avatars";

interface AvatarImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  name: AvatarName;
  /** true por debajo del primer pantallazo: carga diferida. */
  lazy?: boolean;
}

/** <img> de un retrato con ancho/alto reales, decodificación asíncrona y lazy opcional. */
export const AvatarImage = ({ name, lazy = true, alt, ...rest }: AvatarImageProps) => {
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
    />
  );
};
