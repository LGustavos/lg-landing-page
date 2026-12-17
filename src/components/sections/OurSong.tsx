"use client";

import { Pause, Play } from "lucide-react";
import type { Content, Photo } from "@/content/types";
import { useMusic, type MusicStatus } from "@/components/music/MusicProvider";
import { Equalizer } from "@/components/music/Equalizer";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Sprig } from "@/components/ui/Ornaments";

const STATUS_LABEL: Record<MusicStatus, string> = {
  idle: "Pronta para tocar",
  loading: "Carregando…",
  playing: "Tocando agora",
  paused: "Pausada",
  blocked: "Toque no play para ouvir",
  unavailable: "Música indisponível no momento",
};

type OurSongProps = {
  music: Content["music"];
  cover: Photo;
};

export function OurSong({ music, cover }: OurSongProps) {
  const { status, isPlaying, toggle, registerHost, provider } = useMusic();
  const unavailable = status === "unavailable";

  return (
    <section id="musica" className="paper relative overflow-hidden px-6 py-28 sm:py-36">
      <Sprig className="absolute bottom-16 -left-8 w-44 text-gold/45 sm:left-10 sm:w-60" />

      <SectionHeading index="05" label="Nossa música" title="A trilha sonora" accent="de nós dois" />

      <div className="mx-auto mt-16 grid max-w-5xl items-center gap-14 md:grid-cols-2 md:gap-16">
        <Reveal className="mx-auto w-full max-w-[22rem]">
          <div
            data-playing={isPlaying}
            className="relative aspect-square rounded-[28px] bg-linear-to-br from-cocoa to-ink p-[9%] shadow-[0_40px_80px_-40px_rgba(29,22,21,0.8)]"
          >
            <div className="vinyl spin-record relative h-full w-full rounded-full">
              <div className="vinyl-sheen absolute inset-0 rounded-full" />
              <div className="absolute inset-[31%] overflow-hidden rounded-full ring-4 ring-wine/80">
                <PhotoImage photo={cover} fill sizes="140px" className="object-cover" />
              </div>
              <div className="absolute inset-[48.5%] rounded-full bg-paper ring-1 ring-ink/40" />
            </div>

            <div
              className="absolute top-[7%] right-[8%] h-[62%] w-[14%] origin-[50%_12%] transition-transform duration-[1.2s] ease-(--ease-soft)"
              style={{ transform: `rotate(${isPlaying ? 24 : 4}deg)` }}
              aria-hidden
            >
              <span className="absolute top-0 left-1/2 h-[22%] w-[90%] -translate-x-1/2 rounded-full bg-linear-to-b from-gold-soft to-gold shadow-md" />
              <span className="absolute top-[10%] left-1/2 h-[78%] w-[9%] -translate-x-1/2 rounded-full bg-linear-to-b from-gold-soft via-[#e8dcc6] to-gold" />
              <span className="absolute bottom-0 left-1/2 h-[14%] w-[42%] -translate-x-[30%] rotate-[18deg] rounded-[3px] bg-ink ring-1 ring-gold/40" />
            </div>
          </div>
        </Reveal>

        <div className="text-center md:text-left">
          <Reveal
            as="p"
            className="flex items-center justify-center gap-3 font-mono text-[10.5px] tracking-[0.32em] text-gold uppercase md:justify-start"
          >
            <Equalizer playing={isPlaying} className="text-wine" />
            <span aria-live="polite">{STATUS_LABEL[status]}</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="font-soft mt-5 text-[clamp(2.3rem,9vw,3.6rem)] leading-[1.02] font-light tracking-[-0.02em] text-cocoa italic">
              {music.title}
            </h3>
            <p className="mt-3 text-[1.1rem] text-cocoa/65">{music.artist}</p>
            <p className="mt-6 font-script text-[1.9rem] leading-snug text-wine">{music.note}</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-9 flex flex-col items-center gap-8 md:items-start">
            <button
              type="button"
              onClick={toggle}
              disabled={unavailable}
              aria-label={isPlaying ? "Pausar nossa música" : "Tocar nossa música"}
              className="group relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-wine text-cream shadow-[0_18px_40px_-16px_rgba(120,61,75,0.9)] transition-transform duration-500 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isPlaying && <span className="absolute inset-0 animate-ping rounded-full bg-wine/30" aria-hidden />}
              {isPlaying ? (
                <Pause className="h-6 w-6" fill="currentColor" strokeWidth={0} />
              ) : (
                <Play className="ml-1 h-6 w-6" fill="currentColor" strokeWidth={0} />
              )}
            </button>

            {provider === "youtube" && !unavailable && (
              <figure className="w-full max-w-[19rem]">
                <div className="overflow-hidden rounded-[12px] bg-ink p-1.5 shadow-[0_20px_40px_-24px_rgba(29,22,21,0.7)]">
                  <div ref={registerHost} className="aspect-video w-full overflow-hidden rounded-[8px] bg-ink" />
                </div>
                <figcaption className="mt-2.5 font-mono text-[9.5px] tracking-[0.24em] text-cocoa/45 uppercase">
                  player oficial · youtube
                </figcaption>
              </figure>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
