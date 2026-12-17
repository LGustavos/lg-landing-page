import type { CSSProperties } from "react";

const BARS = [
  { delay: "0s", duration: "1s" },
  { delay: "0.25s", duration: "0.8s" },
  { delay: "0.5s", duration: "1.2s" },
  { delay: "0.15s", duration: "0.9s" },
];

export function Equalizer({ playing, className }: { playing: boolean; className?: string }) {
  return (
    <span data-playing={playing} className={`inline-flex h-4 items-end gap-[3px] ${className ?? ""}`} aria-hidden>
      {BARS.map((bar, index) => (
        <span
          key={index}
          className="eq-bar block h-full w-[3px] rounded-full bg-current"
          style={{ animationDelay: bar.delay, animationDuration: bar.duration } as CSSProperties}
        />
      ))}
    </span>
  );
}
