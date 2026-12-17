"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "inicio", label: "Início" },
  { id: "historia", label: "Nossa história" },
  { id: "momentos", label: "Nossos momentos" },
  { id: "motivos", label: "Motivos" },
  { id: "musica", label: "Nossa música" },
  { id: "carta", label: "Minha carta" },
  { id: "fim", label: "Para sempre" },
];

const pad = (value: number) => String(value).padStart(2, "0");

export function Navigation({ name }: { name: string }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setSolid(value > window.innerHeight * 0.75);
    const finale = document.getElementById("fim");
    setHidden(Boolean(finale) && value + 80 > (finale?.offsetTop ?? Infinity));
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-linear-to-r from-gold via-blush to-wine"
        style={{ scaleX: progress }}
        aria-hidden
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${hidden ? "-translate-y-full opacity-0" : ""} ${
          solid
            ? "border-b border-cocoa/10 bg-cream/80 text-cocoa backdrop-blur-md"
            : "pointer-events-none border-b border-transparent text-cream"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 pt-[env(safe-area-inset-top)] sm:px-8">
          <a
            href="#inicio"
            className={`font-script text-[1.9rem] leading-none transition-opacity duration-700 ${
              solid ? "pointer-events-auto opacity-100" : "opacity-0"
            }`}
          >
            {name}
          </a>

          <nav className={`hidden items-center gap-7 lg:flex ${solid ? "pointer-events-auto" : "opacity-0"}`}>
            {SECTIONS.slice(1).map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="font-mono text-[10px] tracking-[0.24em] uppercase opacity-70 transition-opacity hover:opacity-100"
              >
                {section.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={open}
            className={`pointer-events-auto mt-[env(safe-area-inset-top)] flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 lg:hidden ${
              solid ? "border-cocoa/15 bg-cream/60" : "mt-6 border-cream/25 bg-ink/20 backdrop-blur-md"
            }`}
          >
            <Menu className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[75] flex flex-col bg-ink px-7 pt-[max(1.5rem,env(safe-area-inset-top))] pb-10 text-cream"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="font-script text-[2rem] text-blush">{name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.4} />
              </button>
            </div>
            <ol className="my-auto space-y-1">
              {SECTIONS.map((section, index) => (
                <motion.li
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.05, duration: 0.6 }}
                >
                  <a
                    href={`#${section.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2"
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] text-gold-soft/70">{pad(index + 1)}</span>
                    <span className="font-soft text-[2rem] leading-tight font-light italic">{section.label}</span>
                  </a>
                </motion.li>
              ))}
            </ol>
            <p className="font-script text-xl text-cream/40">feito à mão, com amor</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
