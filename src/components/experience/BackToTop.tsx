"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setVisible(value > window.innerHeight * 1.2);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Voltar ao topo"
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-cocoa/10 bg-cream/85 text-wine shadow-[0_14px_30px_-14px_rgba(29,22,21,0.6)] backdrop-blur-md transition-transform active:scale-95"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.4 }}
        >
          <ArrowUp className="h-[18px] w-[18px]" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
