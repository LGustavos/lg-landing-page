"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useMusic } from "./MusicProvider";
import { Equalizer } from "./Equalizer";

export function MiniPlayer() {
  const { hasStarted, isPlaying, status, title, artist, toggle, provider } = useMusic();
  const blocked = status === "blocked";

  return (
    <AnimatePresence>
      {hasStarted && (
        <motion.div
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 max-w-[calc(100vw-6rem)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            data-playing={isPlaying}
            className="flex items-center gap-3 rounded-full border border-cream/10 bg-ink/88 py-1.5 pr-1.5 pl-1.5 text-cream shadow-[0_18px_40px_-18px_rgba(29,22,21,0.8)] backdrop-blur-md"
          >
            <span className="vinyl spin-record relative block h-10 w-10 shrink-0 rounded-full">
              <span className="absolute inset-[34%] rounded-full bg-wine" />
              <span className="absolute inset-[46%] rounded-full bg-ink" />
            </span>
            <a href="#musica" className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[0.9rem] italic">{title}</span>
              <span className="flex items-center gap-2 font-mono text-[9.5px] tracking-[0.18em] text-cream/55 uppercase">
                <Equalizer playing={isPlaying} className="h-2.5 text-blush" />
                <span className="truncate">
                  {blocked ? (provider === "youtube" ? "toque no play" : "toque para ouvir") : artist}
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={toggle}
              aria-label={isPlaying ? "Pausar música" : "Tocar música"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-wine transition-transform duration-300 active:scale-95"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              ) : (
                <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={0} />
              )}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
