"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import type { CSSProperties } from "react";
import type { Content } from "@/content/types";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { WordsReveal } from "@/components/ui/Reveal";
import { Divider, HeartGlyph, Sparkle } from "@/components/ui/Ornaments";

const PARTICLES = [
  { left: "6%", size: 10, delay: "0s", duration: "13s", drift: "30px", heart: true },
  { left: "14%", size: 6, delay: "4s", duration: "16s", drift: "-20px", heart: false },
  { left: "23%", size: 14, delay: "8s", duration: "15s", drift: "40px", heart: true },
  { left: "31%", size: 5, delay: "2s", duration: "18s", drift: "10px", heart: false },
  { left: "42%", size: 9, delay: "6s", duration: "14s", drift: "-30px", heart: true },
  { left: "51%", size: 6, delay: "10s", duration: "17s", drift: "25px", heart: false },
  { left: "60%", size: 12, delay: "1s", duration: "16s", drift: "-15px", heart: true },
  { left: "69%", size: 5, delay: "7s", duration: "19s", drift: "35px", heart: false },
  { left: "77%", size: 9, delay: "3s", duration: "15s", drift: "-35px", heart: true },
  { left: "85%", size: 7, delay: "9s", duration: "17s", drift: "20px", heart: false },
  { left: "93%", size: 11, delay: "5s", duration: "14s", drift: "-25px", heart: true },
];

const ease = [0.22, 1, 0.36, 1] as const;

type ClosingProps = {
  closing: Content["closing"];
  startDate: string;
};

export function Closing({ closing, startDate }: ClosingProps) {
  return (
    <section id="fim" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-cream">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.15, opacity: 0.3 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 4, ease }}
      >
        <PhotoImage photo={closing.photo} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/70 via-ink/35 to-ink" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_50%_45%,transparent_35%,rgba(29,22,21,0.75)_100%)]" />

      <motion.div
        className="absolute inset-x-0 top-0 z-10 h-[7svh] bg-ink"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease }}
        style={{ transformOrigin: "top" }}
        aria-hidden
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 h-[7svh] bg-ink"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease }}
        style={{ transformOrigin: "bottom" }}
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {PARTICLES.map((particle, index) => {
          const Glyph = particle.heart ? HeartGlyph : Sparkle;
          return (
            <Glyph
              key={index}
              className={`rise absolute -bottom-6 ${particle.heart ? "text-blush/80" : "text-gold-soft"}`}
              style={
                {
                  left: particle.left,
                  width: particle.size,
                  height: particle.size,
                  "--delay": particle.delay,
                  "--duration": particle.duration,
                  "--drift": particle.drift,
                } as CSSProperties
              }
            />
          );
        })}
      </div>

      <div className="my-auto px-7 py-[12svh] text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="flex justify-center"
        >
          <Sparkle className="h-5 w-5 text-gold-soft" />
        </motion.div>

        <p className="font-soft mx-auto mt-8 max-w-3xl text-[clamp(1.9rem,7.6vw,3.8rem)] leading-[1.14] font-light tracking-[-0.015em] italic">
          <WordsReveal text={closing.quote} delay={0.3} stagger={0.07} />
        </p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6, duration: 1.4, ease }}
        >
          <Divider className="mt-10 text-gold-soft" />
          <p className="mt-8 font-script text-[clamp(2.3rem,10vw,3.8rem)] leading-tight text-blush">
            {closing.dedication}
          </p>
          <p className="mt-6 font-mono text-[10px] tracking-[0.36em] text-cream/55 uppercase">
            {startDate} <span className="mx-1.5 text-gold-soft">—</span> {closing.finale}
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-12 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-cream/25 px-6 text-[0.92rem] text-cream/80 backdrop-blur-sm transition-colors duration-500 hover:border-cream/60 hover:bg-cream/10"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.4} />
            Viver tudo de novo
          </button>
        </motion.div>
      </div>
    </section>
  );
}
