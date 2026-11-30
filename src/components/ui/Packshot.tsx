import Image from "next/image";
import { sizeOf } from "@/data/imageSizes";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Product cutout rendered at its intrinsic aspect ratio, height-driven. */
export function Packshot({ src, alt, className = "", sizes = "(max-width: 768px) 60vw, 30vw", priority }: Props) {
  const [w, h] = sizeOf(src);
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={`no-drag h-full w-auto max-w-none select-none object-contain ${className}`}
    />
  );
}
