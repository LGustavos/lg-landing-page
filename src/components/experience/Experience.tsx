"use client";

import { MotionConfig } from "framer-motion";
import type { Content } from "@/content/types";
import { MusicProvider } from "@/components/music/MusicProvider";
import { MiniPlayer } from "@/components/music/MiniPlayer";
import { Opening } from "@/components/sections/Opening";
import { OurStory } from "@/components/sections/OurStory";
import { Moments } from "@/components/sections/Moments";
import { Reasons } from "@/components/sections/Reasons";
import { OurSong } from "@/components/sections/OurSong";
import { Letter } from "@/components/sections/Letter";
import { Closing } from "@/components/sections/Closing";
import { Navigation } from "./Navigation";
import { BackToTop } from "./BackToTop";

const TIME_ZONE = "America/Sao_Paulo";

export function Experience({ content }: { content: Content }) {
  const start = new Date(content.relationshipStart);
  const shortDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: TIME_ZONE,
  })
    .format(start)
    .replaceAll("/", " · ");
  const longDate = new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(start);

  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider config={content.music}>
        <Navigation name={content.name} />
        <main className="overflow-x-clip">
          <Opening name={content.name} startDate={shortDate} hero={content.hero} />
          <OurStory story={content.story} start={content.relationshipStart} startLabel={longDate} />
          <Moments gallery={content.gallery} />
          <Reasons reasons={content.reasons} />
          <OurSong music={content.music} cover={content.hero.photo} />
          <Letter letter={content.letter} initial={content.name.charAt(0)} />
          <Closing closing={content.closing} startDate={shortDate} />
        </main>
        <MiniPlayer />
        <BackToTop />
        <div className="film-grain" aria-hidden />
      </MusicProvider>
    </MotionConfig>
  );
}
