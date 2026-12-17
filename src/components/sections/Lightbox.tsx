"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/types";
import { PhotoImage } from "@/components/ui/PhotoImage";

type LightboxProps = {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
};

const pad = (value: number) => String(value).padStart(2, "0");

export function Lightbox({ photos, index, onChange }: LightboxProps) {
  const [direction, setDirection] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDirection(step);
      onChange((index + step + photos.length) % photos.length);
    },
    [index, onChange, photos.length],
  );

  const close = useCallback(() => onChange(null), [onChange]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, go]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          className="fixed inset-0 z-[80] flex flex-col bg-ink/96 text-cream backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-2 sm:px-8 sm:pt-6">
            <span className="font-mono text-[11px] tracking-[0.3em] text-cream/60">
              {pad(index + 1)} <span className="text-cream/30">/ {pad(photos.length)}</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Fechar"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 transition-colors hover:bg-cream/10"
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden" onClick={close}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={index}
                custom={direction}
                className="absolute inset-0 px-4 py-2 sm:px-24"
                variants={{
                  enter: (dir: number) => ({ opacity: 0, x: dir * 80, scale: 0.97 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (dir: number) => ({ opacity: 0, x: dir * -80, scale: 0.97 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                drag={photos.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <div className="relative h-full w-full" onClick={(event) => event.stopPropagation()}>
                  <PhotoImage
                    photo={photo}
                    fill
                    sizes="100vw"
                    className="pointer-events-none object-contain select-none"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Foto anterior"
                  className="absolute top-1/2 left-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/15 bg-ink/40 transition-colors hover:bg-cream/10 sm:left-8 sm:flex"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    go(1);
                  }}
                  aria-label="Próxima foto"
                  className="absolute top-1/2 right-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/15 bg-ink/40 transition-colors hover:bg-cream/10 sm:right-8 sm:flex"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:justify-center sm:px-8 sm:pb-8">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/15 sm:hidden"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                className="text-center font-script text-[1.7rem] leading-tight text-blush sm:text-[2.1rem]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {photo.caption ?? ""}
              </motion.p>
            </AnimatePresence>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próxima foto"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/15 sm:hidden"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
