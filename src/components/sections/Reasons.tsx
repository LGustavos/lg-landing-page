"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { Content } from "@/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { HeartGlyph, Sparkle, StarField } from "@/components/ui/Ornaments";

const pad = (value: number) => String(value).padStart(2, "0");
const ease = [0.22, 1, 0.36, 1] as const;

export function Reasons({ reasons }: { reasons: Content["reasons"] }) {
  const [step, setStep] = useState(0);
  const total = reasons.items.length;
  const finished = step >= total;

  const advance = () => setStep((current) => (current >= total ? 0 : current + 1));

  return (
    <section id="motivos" className="relative isolate overflow-hidden bg-wine-deep px-6 py-28 text-cream sm:py-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_20%_0%,rgba(120,61,75,0.9),transparent_70%),radial-gradient(60%_50%_at_100%_100%,rgba(176,141,87,0.18),transparent_70%)]" />
      <StarField className="-z-10 text-gold-soft/50" />

      <SectionHeading index="04" label="Motivos" title={reasons.title} accent={reasons.titleAccent} tone="dark" />
      <Reveal as="p" delay={0.2} className="mx-auto mt-5 max-w-sm text-center text-[1.05rem] leading-relaxed font-light text-cream/65">
        {reasons.intro}
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-5xl items-center gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <div className="relative mx-auto h-[20rem] w-full max-w-[22rem] sm:h-[22rem]">
            <div className="absolute inset-0 translate-y-3 rotate-[-5deg] rounded-[6px] bg-cream/12" aria-hidden />
            <div className="absolute inset-0 translate-y-1.5 rotate-[3.5deg] rounded-[6px] bg-cream/20" aria-hidden />

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.button
                key={step}
                type="button"
                onClick={advance}
                aria-label={finished ? "Ler os motivos de novo" : "Mostrar o próximo motivo"}
                className="paper absolute inset-0 flex flex-col rounded-[6px] p-7 text-left text-cocoa shadow-[0_40px_70px_-30px_rgba(0,0,0,0.6)] sm:p-9"
                initial={{ opacity: 0, scale: 0.92, y: 18, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, x: 220, rotate: 14, transition: { duration: 0.55, ease } }}
                transition={{ duration: 0.7, ease }}
                whileTap={{ scale: 0.98 }}
              >
                {step === 0 ? (
                  <CardIntro />
                ) : finished ? (
                  <CardEnding text={reasons.ending} />
                ) : null}
                {step > 0 && !finished && (
                  <>
                    <span className="flex items-center justify-between font-mono text-[10px] tracking-[0.3em] text-gold uppercase">
                      <span>Motivo nº {pad(step)}</span>
                      <span className="text-cocoa/40">
                        {pad(step)} / {pad(total)}
                      </span>
                    </span>
                    <span className="font-soft my-auto block text-[clamp(1.6rem,6.6vw,2.1rem)] leading-[1.22] font-light text-cocoa italic">
                      {reasons.items[step - 1]}
                    </span>
                    <span className="flex items-center justify-between">
                      <HeartGlyph className="h-4 w-4 text-wine" />
                      <span className="font-script text-xl text-cocoa/55">toque para o próximo</span>
                    </span>
                  </>
                )}
              </motion.button>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex flex-col items-center gap-6">
            <div className="flex gap-2" aria-hidden>
              {reasons.items.map((_, index) => (
                <span
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index < step ? "w-5 bg-blush" : "w-1.5 bg-cream/25"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={advance}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-cream/25 px-6 text-[0.95rem] text-cream/90 transition-colors duration-500 hover:border-cream/60 hover:bg-cream/10"
            >
              {finished ? (
                <>
                  <RotateCcw className="h-4 w-4" strokeWidth={1.4} /> Ler de novo
                </>
              ) : (
                <>
                  {step === 0 ? "Começar" : "Próximo motivo"} <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.34em] text-gold-soft/70 uppercase">
            {step === 0 ? "a lista vai aparecendo aqui" : "os que você já leu"}
          </p>
          <ol className="mt-6 space-y-4" aria-live="polite">
            <AnimatePresence initial={false}>
              {reasons.items.slice(0, Math.min(step, total)).map((item, index) => (
                <motion.li
                  key={item}
                  className="flex items-baseline gap-4 border-b border-cream/10 pb-4"
                  initial={{ opacity: 0, x: -16, filter: "blur(4px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.8, delay: 0.25, ease }}
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-gold-soft/70">{pad(index + 1)}</span>
                  <span className="text-[1.08rem] leading-snug font-light text-cream/85">{item}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
          {step === 0 && (
            <p className="mt-2 text-[0.95rem] text-cream/40 italic">Toque no cartão para descobrir cada um.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function CardIntro() {
  return (
    <>
      <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">para você ler devagar</span>
      <span className="my-auto block">
        <Sparkle className="mb-5 h-5 w-5 text-gold" />
        <span className="font-soft block text-[clamp(1.7rem,7vw,2.3rem)] leading-[1.15] font-light text-cocoa">
          Separei alguns motivos.
        </span>
        <span className="mt-1 block font-script text-[2.4rem] leading-none text-wine">um de cada vez</span>
      </span>
      <span className="font-script text-xl text-cocoa/55">toque para abrir</span>
    </>
  );
}

function CardEnding({ text }: { text: string }) {
  return (
    <>
      <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">e não para por aqui</span>
      <span className="my-auto block">
        <HeartGlyph className="heartbeat mb-5 h-7 w-7 text-wine" />
        <span className="font-soft block text-[clamp(1.45rem,6vw,1.9rem)] leading-[1.25] font-light text-cocoa italic">
          {text}
        </span>
      </span>
      <span className="font-script text-xl text-cocoa/55">toque para ler de novo</span>
    </>
  );
}
