import { HeartGlyph } from "./Ornaments";

export function Splash() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 bg-ink text-gold-soft">
      <HeartGlyph className="heartbeat h-7 w-7 text-wine" />
      <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-cream/50">abrindo com carinho</p>
    </div>
  );
}
