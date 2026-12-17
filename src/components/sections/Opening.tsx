"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { Content } from "@/content/types";
import { useMusic } from "@/components/music/MusicProvider";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { HeartGlyph, Sparkle } from "@/components/ui/Ornaments";

const ease = [0.22, 1, 0.36, 1] as const;

type OpeningProps = {
  name: string;
  startDate: string;
  hero: Content["hero"];
};

export function Opening({ name, startDate, hero }: OpeningProps) {
  const { play } = useMusic();

  const start = () => {
    play();
    document.getElementById("historia")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-cream"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.14, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3.2, ease }}
      >
        <PhotoImage photo={hero.photo} fill preload sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/55 via-ink/15 to-ink/95" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_40%,rgba(29,22,21,0.65)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-wine/10 mix-blend-multiply" />

      <motion.div
        className="pointer-events-none absolute inset-3 rounded-[3px] border border-gold-soft/25 sm:inset-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1.6 }}
      />

      <motion.div
        className="flex items-center justify-between px-7 pt-[max(1.75rem,env(safe-area-inset-top))] font-mono text-[10px] tracking-[0.36em] text-cream/70 uppercase sm:px-12 sm:pt-12"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1.2, ease }}
      >
        <span>N° 01</span>
        <span className="hidden lg:inline">{startDate}</span>
      </motion.div>

      <div className="mt-auto px-7 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-12 sm:pb-16 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <motion.p
            className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.42em] text-gold-soft uppercase"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 1.2, ease }}
          >
            <Sparkle className="h-2.5 w-2.5" />
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            className="-ml-1 font-script text-[clamp(5.2rem,27vw,12.5rem)] leading-[0.95] text-cream drop-shadow-[0_8px_40px_rgba(29,22,21,0.5)]"
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.1, duration: 1.8, ease }}
          >
            {name}
          </motion.h1>

          <motion.p
            className="font-soft mt-2 max-w-2xl text-[clamp(1.4rem,5.6vw,2.5rem)] leading-[1.2] font-light tracking-[-0.01em]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 1.4, ease }}
          >
            <span className="text-cream/85 italic">{hero.headline}</span>{" "}
            <span className="text-blush">{hero.headlineAccent}</span>
          </motion.p>

          <motion.div
            className="mt-7 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 1.3, ease }}
          >
            <p className="max-w-xs text-[0.98rem] leading-relaxed font-light text-cream/65">{hero.subtitle}</p>
            <button
              type="button"
              onClick={start}
              className="group inline-flex min-h-[3.4rem] w-full items-center justify-center gap-3 rounded-full border border-cream/30 bg-cream/10 px-8 text-[1.02rem] text-cream backdrop-blur-md transition-all duration-500 hover:border-cream/70 hover:bg-cream hover:text-wine sm:w-auto"
            >
              {hero.cta}
              <HeartGlyph className="h-4 w-4 text-blush transition-all duration-500 group-hover:scale-110 group-hover:text-wine" />
            </button>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 flex justify-center text-cream/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { delay: 3, duration: 1 }, y: { delay: 3, duration: 2.4, repeat: Infinity } }}
          aria-hidden
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1.2} />
        </motion.div>
      </div>
    </section>
  );
}
