"use client";

import { motion } from "framer-motion";
import type { Content } from "@/content/types";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { Reveal } from "@/components/ui/Reveal";
import { Divider, Sprig } from "@/components/ui/Ornaments";
import { TogetherCounter } from "./TogetherCounter";

type OurStoryProps = {
  story: Content["story"];
  start: string;
  startLabel: string;
};

export function OurStory({ story, start, startLabel }: OurStoryProps) {
  return (
    <section id="historia" className="paper relative overflow-hidden px-6 pt-28 pb-24 sm:px-10 sm:pt-36">
      <Sprig className="absolute top-14 -right-6 w-40 rotate-[160deg] text-gold/50 sm:right-10 sm:w-56" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-12 md:gap-10">
        <motion.figure
          className="relative mx-auto w-[82%] max-w-sm md:col-span-5 md:w-full"
          initial={{ opacity: 0, y: 50, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="tape absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 rotate-[4deg]" aria-hidden />
          <div className="bg-[#fffdf9] p-3 pb-5 shadow-[0_30px_60px_-30px_rgba(73,59,57,0.55),0_2px_6px_rgba(73,59,57,0.08)]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <PhotoImage
                photo={story.photo}
                fill
                sizes="(min-width: 768px) 380px, 80vw"
                className="object-cover sepia-[0.12]"
              />
            </div>
            {story.photo.caption && (
              <figcaption className="mt-4 px-2 text-center font-script text-[1.5rem] leading-[1.15] text-cocoa/80">
                {story.photo.caption}
              </figcaption>
            )}
          </div>
        </motion.figure>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal as="p" className="font-mono text-[10.5px] tracking-[0.34em] text-gold uppercase">
            N° 02 <span className="mx-2 opacity-60">—</span> Nossa história
          </Reveal>
          <Reveal as="h2" delay={0.1} className="mt-5">
            <span className="font-soft block text-[clamp(2.1rem,8.4vw,3.9rem)] leading-[1.05] font-light tracking-[-0.02em] text-cocoa">
              {story.title}
            </span>
            <span className="block font-script text-[clamp(2.9rem,12vw,5.2rem)] leading-[1.1] text-wine">
              {story.titleAccent}
            </span>
          </Reveal>

          <div className="mt-8 space-y-5">
            {story.paragraphs.map((paragraph, index) => (
              <Reveal
                key={index}
                as="p"
                delay={0.1 + index * 0.08}
                className={`text-[1.08rem] leading-[1.75] font-light text-cocoa/85 sm:text-[1.15rem] ${
                  index === 0
                    ? "first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-script first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-wine"
                    : ""
                }`}
              >
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal className="mx-auto mt-24 max-w-3xl border-y border-cocoa/10 py-12 sm:mt-32">
        <TogetherCounter start={start} label={story.counterLabel} />
        <p className="mt-8 text-center text-[0.95rem] text-cocoa/60 italic">desde {startLabel}, e contando</p>
        <Divider className="mt-6 text-gold" />
      </Reveal>
    </section>
  );
}
