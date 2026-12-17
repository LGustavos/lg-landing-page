"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { unlock, type UnlockState } from "@/app/entrada/actions";
import { HeartGlyph, Sparkle, StarField } from "@/components/ui/Ornaments";

const initialState: UnlockState = { status: "idle", attempt: 0 };

const GENTLE_ERRORS = [
  "Quase, meu amor… tenta mais uma vez.",
  "Hmm, não é essa. Pensa no dia em que tudo começou.",
  "Tá pertinho! Fecha os olhos e lembra da nossa data.",
  "Sem pressa. Eu espero você quantas vezes precisar.",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function UnlockScreen() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState("");

  const [state, formAction, pending] = useActionState(
    async (previous: UnlockState, formData: FormData) => {
      const result = await unlock(previous, formData);
      if (result.status !== "success") {
        setCode("");
        inputRef.current?.focus();
      }
      return result;
    },
    initialState,
  );

  const success = state.status === "success";

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => router.replace("/"), 2900);
    return () => clearTimeout(timer);
  }, [success, router]);

  const handleChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    setCode(digits);
    if (digits.length === 4) {
      requestAnimationFrame(() => formRef.current?.requestSubmit());
    }
  };

  return (
    <main className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-ink px-6 py-16 text-cream">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_100%,rgba(120,61,75,0.55),transparent_70%),radial-gradient(60%_40%_at_50%_0%,rgba(176,141,87,0.12),transparent_70%)]" />
      <StarField className="-z-10 text-gold-soft/70" />
      <div className="pointer-events-none absolute inset-3 rounded-[3px] border border-gold-soft/20 sm:inset-6" />

      <p className="absolute top-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.42em] whitespace-nowrap text-gold-soft/70 uppercase sm:top-11">
        uma surpresa · para você
      </p>

      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            className="flex max-w-md flex-col items-center text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative flex h-28 w-28 items-center justify-center">
              {[0, 1, 2].map((ring) => (
                <motion.span
                  key={ring}
                  className="absolute inset-0 rounded-full border border-gold-soft/50"
                  initial={{ scale: 0.6, opacity: 0.8 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 2.2, delay: ring * 0.45, repeat: Infinity, ease: "easeOut" }}
                />
              ))}
              <motion.div
                initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 160, damping: 12 }}
              >
                <HeartGlyph className="heartbeat h-14 w-14 text-wine drop-shadow-[0_0_24px_rgba(235,200,200,0.45)]" />
              </motion.div>
            </div>
            <motion.p
              className="mt-10 font-script text-[clamp(2.6rem,11vw,4rem)] leading-tight text-blush"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.1, ease }}
            >
              Eu sabia que você lembraria! ❤️
            </motion.p>
            <motion.p
              className="mt-4 font-mono text-[10px] tracking-[0.36em] text-cream/50 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 1 }}
            >
              abrindo sua surpresa
            </motion.p>
            <motion.div
              className="fixed inset-0 z-50 bg-ink"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.3, duration: 0.6 }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="form"
            className="flex w-full max-w-md flex-col items-center text-center"
            exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease }}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-soft/40 text-gold-soft"
            >
              <LockKeyhole className="h-5 w-5" strokeWidth={1.3} />
            </motion.div>

            <motion.h1
              className="font-soft mt-9 text-[clamp(2.1rem,9vw,3.4rem)] leading-[1.08] font-light tracking-[-0.015em] italic"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1.1, ease }}
            >
              Preparei algo especial para você...
            </motion.h1>
            <motion.p
              className="mt-5 max-w-sm text-[1.05rem] leading-relaxed font-light text-cream/70"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 1.1, ease }}
            >
              Mas antes, preciso saber se você lembra da nossa data especial.
            </motion.p>

            <motion.form
              ref={formRef}
              action={formAction}
              className="mt-11 flex w-full flex-col items-center"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 1, ease }}
            >
              <motion.label
                key={state.attempt}
                className="relative flex cursor-text items-center gap-2.5 sm:gap-3"
                animate={state.status === "error" ? { x: [0, -12, 11, -7, 6, -2, 0] } : undefined}
                transition={{ duration: 0.55 }}
              >
                <span className="sr-only">Nossa data especial, dia e mês</span>
                {[0, 1, 2, 3].map((slot) => {
                  const filled = slot < code.length;
                  const active = slot === Math.min(code.length, 3) && !pending;
                  return (
                    <span key={slot} className="flex items-center gap-2.5 sm:gap-3">
                      {slot === 2 && <span className="font-light text-3xl text-gold-soft/50">/</span>}
                      <span
                        className={`flex h-16 w-12 items-center justify-center rounded-[10px] border font-soft text-3xl font-light transition-all duration-300 sm:h-[4.5rem] sm:w-14 ${
                          filled
                            ? "border-gold-soft/70 bg-cream/[0.06] text-cream"
                            : active
                              ? "border-blush/60 bg-cream/[0.03]"
                              : "border-cream/15"
                        }`}
                      >
                        {filled ? code[slot] : <span className="h-1 w-1 rounded-full bg-cream/25" />}
                      </span>
                    </span>
                  );
                })}
                <input
                  ref={inputRef}
                  name="code"
                  value={code}
                  onChange={(event) => handleChange(event.target.value)}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  maxLength={4}
                  autoFocus
                  disabled={pending}
                  aria-describedby="unlock-hint"
                  className="absolute inset-0 h-full w-full cursor-text opacity-0"
                />
              </motion.label>

              <p id="unlock-hint" className="mt-4 font-mono text-[10px] tracking-[0.34em] text-cream/40 uppercase">
                dia / mês
              </p>

              <div className="mt-6 min-h-[3.25rem]" aria-live="polite">
                <AnimatePresence mode="wait">
                  {state.status === "error" && !pending && (
                    <motion.p
                      key={state.attempt}
                      className="flex items-center gap-2 text-[0.98rem] font-light text-blush italic"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <Sparkle className="h-3 w-3 text-gold-soft" />
                      {GENTLE_ERRORS[(state.attempt - 1) % GENTLE_ERRORS.length]}
                    </motion.p>
                  )}
                  {state.status === "unavailable" && (
                    <motion.p key="unavailable" className="text-[0.95rem] text-blush italic" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      A surpresa ainda está sendo preparada. Tenta de novo daqui a pouquinho.
                    </motion.p>
                  )}
                  {pending && (
                    <motion.p
                      key="pending"
                      className="font-mono text-[10px] tracking-[0.36em] text-gold-soft/80 uppercase"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    >
                      conferindo…
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="submit"
                disabled={code.length < 4 || pending}
                className="group mt-2 inline-flex min-h-12 items-center gap-3 rounded-full border border-gold-soft/40 px-7 text-[0.95rem] text-cream/90 transition-all duration-500 hover:border-gold-soft hover:bg-cream/[0.06] disabled:cursor-not-allowed disabled:opacity-35"
              >
                Abrir minha surpresa
                <HeartGlyph className="h-3.5 w-3.5 text-blush transition-transform duration-500 group-hover:scale-125" />
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-script text-xl whitespace-nowrap text-cream/35 sm:bottom-11">
        feito à mão, com amor
      </p>
    </main>
  );
}
