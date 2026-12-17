import type { StaticImageData } from "next/image";

export type Photo = {
  src: StaticImageData | null;
  alt: string;
  caption?: string;
  position?: string;
};

export type MusicConfig = {
  title: string;
  artist: string;
  note: string;
  provider: "youtube" | "file";
  youtubeVideoId: string;
  startSeconds: number;
  audioSrc: string;
};

export type Content = {
  name: string;
  from: string;
  relationshipStart: string;
  hero: {
    photo: Photo;
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subtitle: string;
    cta: string;
  };
  story: {
    photo: Photo;
    title: string;
    titleAccent: string;
    paragraphs: string[];
    counterLabel: string;
  };
  gallery: {
    title: string;
    titleAccent: string;
    subtitle: string;
    photos: Photo[];
  };
  reasons: {
    title: string;
    titleAccent: string;
    intro: string;
    items: string[];
    ending: string;
  };
  music: MusicConfig;
  letter: {
    title: string;
    dateline: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
    signature: string;
  };
  closing: {
    photo: Photo;
    quote: string;
    dedication: string;
    finale: string;
  };
};
