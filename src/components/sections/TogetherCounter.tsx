"use client";

import { useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
};
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

const pad = (value: number) => String(value).padStart(2, "0");

export function TogetherCounter({ start, label }: { start: string; label: string }) {
  const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const startSeconds = Math.floor(new Date(start).getTime() / 1000);
  const diff = now === null ? null : Math.abs(now - startSeconds);
  const upcoming = now !== null && now < startSeconds;

  const units = [
    { label: "dias", value: diff === null ? "—" : String(Math.floor(diff / 86400)) },
    { label: "horas", value: diff === null ? "—" : pad(Math.floor((diff % 86400) / 3600)) },
    { label: "min", value: diff === null ? "—" : pad(Math.floor((diff % 3600) / 60)) },
    { label: "seg", value: diff === null ? "—" : pad(diff % 60) },
  ];

  return (
    <div className="text-center">
      <p className="font-mono text-[10.5px] tracking-[0.36em] text-gold uppercase">
        {upcoming ? "Faltam" : label}
      </p>
      <div className="mt-6 grid grid-cols-4 items-start gap-2 sm:gap-8" aria-live="off">
        {units.map((unit, index) => (
          <div key={unit.label} className="relative">
            {index > 0 && (
              <span className="absolute top-3 -left-1 h-8 w-px bg-cocoa/15 sm:-left-4 sm:h-12" aria-hidden />
            )}
            <span className="font-soft block text-[clamp(2rem,10vw,4.2rem)] leading-none font-light text-wine tabular-nums">
              {unit.value}
            </span>
            <span className="mt-2 block font-mono text-[10px] tracking-[0.28em] text-cocoa/55 uppercase">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
