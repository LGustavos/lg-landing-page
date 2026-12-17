import Image from "next/image";
import type { Photo } from "@/content/types";
import { HeartGlyph } from "./Ornaments";

type PhotoImageProps = {
  photo: Photo;
  sizes: string;
  fill?: boolean;
  preload?: boolean;
  className?: string;
  placeholderClassName?: string;
};

export function PhotoImage({ photo, sizes, fill, preload, className, placeholderClassName }: PhotoImageProps) {
  if (!photo.src) {
    return (
      <div
        role="img"
        aria-label={photo.alt}
        className={`flex flex-col items-center justify-center gap-3 bg-linear-to-br from-blush/60 via-paper to-gold-soft/40 text-wine/70 ${
          fill ? "absolute inset-0" : "aspect-[3/4] w-full"
        } ${placeholderClassName ?? ""}`}
      >
        <HeartGlyph className="h-6 w-6 opacity-70" />
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">sua foto aqui</span>
      </div>
    );
  }

  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      sizes={sizes}
      fill={fill}
      preload={preload}
      loading={preload ? "eager" : "lazy"}
      placeholder="blur"
      className={className}
      style={photo.position ? { objectPosition: photo.position } : undefined}
    />
  );
}
