import type { CSSProperties, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function Sparkle(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 0c.6 6.1 2.9 10.4 12 12-9.1 1.6-11.4 5.9-12 12-.6-6.1-2.9-10.4-12-12C9.1 10.4 11.4 6.1 12 0z" />
    </svg>
  );
}

export function HeartGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 21s-8.5-5.3-8.5-11.4C3.5 6.5 5.8 4.5 8.4 4.5c1.6 0 2.9.9 3.6 2.2.7-1.3 2-2.2 3.6-2.2 2.6 0 4.9 2 4.9 5.1C20.5 15.7 12 21 12 21z" />
    </svg>
  );
}

export function Sprig({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      className={className}
      style={style}
      aria-hidden
    >
      <path d="M4 52C30 44 58 30 116 8" />
      <path d="M26 45c-2-8 2-14 9-17-1 8-4 13-9 17z" />
      <path d="M26 45c6-6 13-7 19-4-6 5-12 6-19 4z" />
      <path d="M52 33c-1-8 4-13 11-15-2 8-6 12-11 15z" />
      <path d="M52 33c7-5 14-5 19-1-6 4-13 5-19 1z" />
      <path d="M80 21c0-7 5-12 12-13-3 7-7 11-12 13z" />
      <path d="M80 21c7-3 13-2 17 2-6 3-12 3-17-2z" />
      <circle cx="112" cy="10" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="104" cy="6" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ""}`} aria-hidden>
      <span className="h-px w-12 bg-current opacity-40" />
      <HeartGlyph className="h-2.5 w-2.5" />
      <span className="h-px w-12 bg-current opacity-40" />
    </div>
  );
}

const STARS = [
  { top: "12%", left: "8%", size: 10, delay: "0s", duration: "4.2s" },
  { top: "22%", left: "86%", size: 7, delay: "1.1s", duration: "3.6s" },
  { top: "64%", left: "5%", size: 6, delay: "2.2s", duration: "5s" },
  { top: "78%", left: "90%", size: 11, delay: "0.6s", duration: "4.6s" },
  { top: "40%", left: "94%", size: 5, delay: "1.7s", duration: "3.2s" },
  { top: "88%", left: "18%", size: 8, delay: "2.8s", duration: "4s" },
];

export function StarField({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className ?? ""}`} aria-hidden>
      {STARS.map((star, index) => (
        <Sparkle
          key={index}
          className="twinkle absolute"
          style={
            {
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              "--delay": star.delay,
              "--duration": star.duration,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
