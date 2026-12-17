"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Content } from "@/content/types";
import { Reveal, WordsReveal } from "@/components/ui/Reveal";
import { Sparkle } from "@/components/ui/Ornaments";

const ease = [0.22, 1, 0.36, 1] as const;

export function Letter({ letter, initial }: { letter: Content["letter"]; initial: string }) {
  const [open, setOpen] = useState(false);

  return (
    <section id="carta" className="relative overflow-hidden bg-cream px-5 py-28 sm:py-36">
      <div className="text-center">
        <Reveal as="p" className="font-mono text-[10.5px] tracking-[0.34em] text-gold uppercase">
          N° 06 <span className="mx-2 opacity-60">—</span> Minha carta para você
        </Reveal>
        <Reveal as="h2" delay={0.1} className="font-soft mx-auto mt-5 max-w-2xl text-[clamp(2.1rem,8.5vw,3.9rem)] leading-[1.08] font-light tracking-[-0.02em] text-cocoa italic">
          {letter.title}
        </Reveal>
      </div>

      <div className="mx-auto mt-14 max-w-2xl">
        <AnimatePresence mode="wait" initial={false}>
          {!open ? (
            <motion.div
              key="envelope"
              className="relative mx-auto aspect-[4/3] w-full max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96, transition: { duration: 0.6, ease } }}
            >
              <Reveal className="h-full w-full">
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="group relative block h-full w-full overflow-hidden rounded-[6px] bg-blush/70 shadow-[0_40px_70px_-35px_rgba(73,59,57,0.6)]"
                  aria-label="Abrir a carta"
                >
                  <span className="paper absolute inset-0 opacity-50" />
                  <span
                    className="absolute inset-x-0 top-0 h-[58%] bg-[#e4bdbd] shadow-[0_6px_14px_-8px_rgba(73,59,57,0.4)] transition-transform duration-700 ease-(--ease-soft) group-hover:-translate-y-1"
                    style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
                  />
                  <span
                    className="absolute inset-x-0 bottom-0 h-[62%] bg-[#efd2d2]"
                    style={{ clipPath: "polygon(0 100%, 50% 18%, 100% 100%)" }}
                  />
                  <span className="absolute top-[58%] left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-wine shadow-[0_10px_20px_-6px_rgba(74,36,48,0.7),inset_0_-4px_8px_rgba(0,0,0,0.25),inset_0_3px_6px_rgba(255,255,255,0.15)] transition-transform duration-500 group-hover:scale-105 group-active:scale-95">
                    <span className="absolute inset-2 rounded-full border border-gold-soft/40" />
                    <span className="font-script text-[2.4rem] leading-none text-gold-soft">{initial}</span>
                  </span>
                  <span className="absolute inset-x-0 bottom-6 text-center font-mono text-[10px] tracking-[0.34em] text-wine/80 uppercase">
                    toque no selo para abrir
                  </span>
                </button>
              </Reveal>
            </motion.div>
          ) : (
            <motion.article
              key="letter"
              className="paper relative rounded-[4px] px-7 pt-12 pb-14 shadow-[0_40px_80px_-40px_rgba(73,59,57,0.55),0_1px_3px_rgba(73,59,57,0.08)] sm:px-14 sm:pt-16 sm:pb-16"
              initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 1.6, ease }}
            >
              <span className="absolute top-0 bottom-0 left-5 w-px bg-wine/15 sm:left-9" aria-hidden />
              <p className="text-right font-mono text-[10px] tracking-[0.28em] text-cocoa/45 uppercase">
                {letter.dateline}
              </p>
              <p className="mt-6 font-script text-[2.6rem] leading-none text-wine sm:text-[3.2rem]">
                <WordsReveal text={letter.greeting} delay={0.6} />
              </p>
              <div className="mt-6 space-y-[2rem] text-[1.1rem] leading-[2rem] font-light text-cocoa/90 sm:text-[1.18rem]">
                {letter.paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    <WordsReveal text={paragraph} delay={0.9 + index * 0.3} stagger={0.028} />
                  </p>
                ))}
              </div>
              <p className="font-soft mt-[2rem] text-[1.35rem] leading-[2rem] text-wine italic">
                <WordsReveal text={letter.closing} delay={1.2} />
              </p>
              <motion.div
                className="mt-10 flex items-center justify-end gap-3"
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.6, duration: 1.2, ease }}
              >
                <Sparkle className="h-3 w-3 text-gold" />
                <span className="font-script text-[2rem] leading-none text-cocoa">{letter.signature}</span>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
