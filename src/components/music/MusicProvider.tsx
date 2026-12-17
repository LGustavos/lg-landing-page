"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { MusicConfig } from "@/content/types";

export type MusicStatus = "idle" | "loading" | "playing" | "paused" | "blocked" | "unavailable";

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  destroy(): void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { ENDED: number; PLAYING: number; PAUSED: number; BUFFERING: number };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApi: Promise<YTNamespace> | null = null;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  youtubeApi ??= new Promise<YTNamespace>((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      youtubeApi = null;
      reject(new Error("YouTube API indisponível"));
    };
    document.head.appendChild(script);
  });
  return youtubeApi;
}

type MusicContextValue = {
  status: MusicStatus;
  title: string;
  artist: string;
  provider: MusicConfig["provider"];
  hasStarted: boolean;
  isPlaying: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  registerHost: (element: HTMLDivElement | null) => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) throw new Error("useMusic precisa estar dentro de MusicProvider");
  return context;
}

export function MusicProvider({ config, children }: { config: MusicConfig; children: ReactNode }) {
  const isYouTube = config.provider === "youtube";
  const configured = isYouTube ? Boolean(config.youtubeVideoId) : Boolean(config.audioSrc);

  const [status, setStatus] = useState<MusicStatus>(configured ? "idle" : "unavailable");
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const watchdogRef = useRef<number | undefined>(undefined);

  const armWatchdog = useCallback(() => {
    window.clearTimeout(watchdogRef.current);
    watchdogRef.current = window.setTimeout(() => {
      setStatus((current) => (current === "loading" ? "blocked" : current));
    }, 4500);
  }, []);

  useEffect(() => {
    if (!isYouTube || !config.youtubeVideoId || !host) return;

    let cancelled = false;
    const mount = document.createElement("div");
    host.appendChild(mount);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        playerRef.current = new YT.Player(mount, {
          videoId: config.youtubeVideoId,
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: {
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            start: config.startSeconds,
          },
          events: {
            onReady: () => {
              readyRef.current = true;
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                playerRef.current?.playVideo();
              }
            },
            onStateChange: ({ data }) => {
              if (data === YT.PlayerState.PLAYING) {
                window.clearTimeout(watchdogRef.current);
                setStatus("playing");
              } else if (data === YT.PlayerState.PAUSED) {
                setStatus("paused");
              } else if (data === YT.PlayerState.BUFFERING) {
                setStatus((current) => (current === "playing" ? current : "loading"));
              } else if (data === YT.PlayerState.ENDED) {
                playerRef.current?.seekTo(config.startSeconds, true);
                playerRef.current?.playVideo();
              }
            },
            onError: () => setStatus("unavailable"),
          },
        });
      })
      .catch(() => {
        if (!cancelled) setStatus("unavailable");
      });

    return () => {
      cancelled = true;
      readyRef.current = false;
      playerRef.current?.destroy();
      playerRef.current = null;
      host.replaceChildren();
    };
  }, [host, isYouTube, config.youtubeVideoId, config.startSeconds]);

  useEffect(() => {
    return () => {
      window.clearTimeout(watchdogRef.current);
      audioRef.current?.pause();
    };
  }, []);

  const play = useCallback(() => {
    if (!configured) return;

    if (!isYouTube) {
      let audio = audioRef.current;
      if (!audio) {
        audio = new Audio(config.audioSrc);
        audio.loop = true;
        audio.preload = "auto";
        audio.addEventListener("playing", () => setStatus("playing"));
        audio.addEventListener("pause", () => setStatus("paused"));
        audio.addEventListener("waiting", () => setStatus("loading"));
        audio.addEventListener("error", () => setStatus("unavailable"));
        audioRef.current = audio;
      }
      setStatus("loading");
      audio.play().catch(() => setStatus("blocked"));
      return;
    }

    setStatus("loading");
    armWatchdog();
    if (readyRef.current && playerRef.current) {
      playerRef.current.playVideo();
    } else {
      pendingPlayRef.current = true;
    }
  }, [configured, isYouTube, config.audioSrc, armWatchdog]);

  const pause = useCallback(() => {
    window.clearTimeout(watchdogRef.current);
    pendingPlayRef.current = false;
    if (isYouTube) playerRef.current?.pauseVideo();
    else audioRef.current?.pause();
    setStatus("paused");
  }, [isYouTube]);

  const isPlaying = status === "playing";

  const toggle = useCallback(() => {
    if (status === "playing" || status === "loading") pause();
    else play();
  }, [status, pause, play]);

  const value = useMemo<MusicContextValue>(
    () => ({
      status,
      title: config.title,
      artist: config.artist,
      provider: config.provider,
      hasStarted: status !== "idle" && status !== "unavailable",
      isPlaying,
      play,
      pause,
      toggle,
      registerHost: setHost,
    }),
    [status, config.title, config.artist, config.provider, isPlaying, play, pause, toggle],
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}
