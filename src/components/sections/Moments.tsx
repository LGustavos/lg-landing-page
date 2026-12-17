"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Content, Photo } from "@/content/types";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "./Lightbox";

type Variant = "polaroid" | "editorial" | "taped";

const VARIANTS: Variant[] = ["polaroid", "editorial", "taped", "editorial", "polaroid", "taped", "editorial"];
const TILTS = [-2.2, 1.4, -1, 2, -1.6, 0.8, 1.8, -1.2, 2.4];

const pad = (value: number) => String(value).padStart(2, "0");

export function Moments({ gallery }: { gallery: Content["gallery"] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="momentos" className="relative bg-cream px-4 py-28 sm:px-8 sm:py-36">
      <SectionHeading index="03" label="Nossos momentos" title={gallery.title} accent={gallery.titleAccent} />
      <Reveal as="p" delay={0.2} className="mx-auto mt-5 max-w-md text-center text-[1.05rem] leading-relaxed font-light text-cocoa/70">
        {gallery.subtitle}
      </Reveal>

      <div className="mx-auto mt-16 max-w-6xl columns-2 gap-4 sm:gap-7 md:columns-3 md:gap-10">
        {gallery.photos.map((photo, index) => (
          <GalleryItem
            key={index}
            photo={photo}
            index={index}
            variant={VARIANTS[index % VARIANTS.length]}
            tilt={TILTS[index % TILTS.length]}
            onOpen={() => setOpenIndex(index)}
          />
        ))}
      </div>

      <Lightbox photos={gallery.photos} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}

type GalleryItemProps = {
  photo: Photo;
  index: number;
  variant: Variant;
  tilt: number;
  onOpen: () => void;
};

function GalleryItem({ photo, index, variant, tilt, onOpen }: GalleryItemProps) {
  const framed = variant !== "editorial";
  const offset = index === 1 ? "mt-10 md:mt-16" : index === 2 ? "md:mt-8" : "";

  return (
    <motion.figure
      className={`mb-7 break-inside-avoid sm:mb-10 ${offset}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ampliar foto: ${photo.caption ?? photo.alt}`}
        className="group relative block w-full text-left transition-transform duration-700 ease-(--ease-soft) hover:-translate-y-1.5 hover:rotate-0"
        style={{ rotate: `${framed ? tilt : tilt / 3}deg` }}
      >
        {variant === "taped" && (
          <span
            className="tape absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 sm:h-6 sm:w-20"
            style={{ rotate: `${-tilt * 2}deg` }}
            aria-hidden
          />
        )}
        <div
          className={
            framed
              ? "bg-[#fffdf9] p-2 pb-3 shadow-[0_22px_45px_-26px_rgba(73,59,57,0.6),0_1px_4px_rgba(73,59,57,0.08)] transition-shadow duration-700 group-hover:shadow-[0_30px_60px_-26px_rgba(73,59,57,0.65)] sm:p-3 sm:pb-4"
              : "overflow-hidden rounded-[14px] shadow-[0_22px_45px_-28px_rgba(73,59,57,0.55)]"
          }
        >
          <div className={`relative overflow-hidden ${framed ? "rounded-[2px]" : "rounded-[14px]"}`}>
            <PhotoImage
              photo={photo}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="h-auto w-full transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.04]"
            />
            <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/20 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          </div>
          {framed && photo.caption && (
            <figcaption className="mt-2.5 px-1 text-center font-script text-[1.2rem] leading-[1.1] text-cocoa/80 sm:mt-3.5 sm:text-[1.45rem]">
              {photo.caption}
            </figcaption>
          )}
        </div>
      </button>
      {!framed && photo.caption && (
        <figcaption className="mt-3 flex items-baseline gap-2.5 px-1">
          <span className="font-mono text-[9.5px] tracking-[0.2em] text-gold">{pad(index + 1)}</span>
          <span className="text-[0.92rem] leading-snug font-light text-cocoa/75 italic">{photo.caption}</span>
        </figcaption>
      )}
    </motion.figure>
  );
}
