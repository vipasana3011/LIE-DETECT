import { useEffect, useState } from "react";

const STAGES = [
  "Initializing neural net…",
  "Parsing linguistic micro-signals…",
  "Cross-referencing aura field…",
  "Calibrating heartbeat resonance…",
  "Decoding subconscious patterns…",
  "Compiling truth matrix…",
];

export function ScanningOverlay({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stageInt = setInterval(() => {
      setStage((s) => Math.min(s + 1, STAGES.length - 1));
    }, 500);
    const progInt = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + 2;
      });
    }, 60);
    const done = setTimeout(onDone, 3200);
    return () => {
      clearInterval(stageInt);
      clearInterval(progInt);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-background/80 backdrop-blur-xl">
      <div className="relative w-full max-w-md p-8">
        <div className="glass relative overflow-hidden rounded-3xl p-8 animate-pulse-glow">
          <div className="absolute inset-x-0 top-0 h-1 scan-line animate-scan" />

          {/* Neural network animation */}
          <div className="relative mx-auto mb-6 h-40 w-40">
            <div className="absolute inset-0 animate-rotate-slow rounded-full border-2 border-dashed border-primary/60" />
            <div className="absolute inset-3 animate-rotate-slow rounded-full border border-accent/50" style={{ animationDirection: "reverse", animationDuration: "8s" }} />
            <div className="absolute inset-6 animate-pulse-glow rounded-full bg-gradient-to-br from-primary to-accent opacity-80" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                {Array.from({ length: 8 }).map((_, i) => {
                  const angle = (i / 8) * Math.PI * 2;
                  const x = 50 + Math.cos(angle) * 35;
                  const y = 50 + Math.sin(angle) * 35;
                  return (
                    <g key={i}>
                      <line x1="50" y1="50" x2={x} y2={y} stroke="oklch(0.85 0.25 340)" strokeWidth="0.5" opacity="0.6" />
                      <circle cx={x} cy={y} r="2.5" fill="oklch(0.85 0.25 340)" className="animate-blink" style={{ animationDelay: `${i * 0.15}s` }} />
                    </g>
                  );
                })}
                <circle cx="50" cy="50" r="4" fill="oklch(0.95 0.15 340)" />
              </svg>
            </div>
          </div>

          <p className="mb-3 text-center font-display text-sm uppercase tracking-[0.3em] neon-text">
            AI Scanning
          </p>
          <p className="mb-4 text-center text-sm text-muted-foreground min-h-[20px]">
            {STAGES[stage]}
          </p>

          <div className="relative h-2 overflow-hidden rounded-full bg-secondary/60">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, oklch(0.78 0.3 340), oklch(0.6 0.28 295))",
                boxShadow: "0 0 16px oklch(0.78 0.3 340)",
              }}
            />
          </div>
          <p className="mt-2 text-right font-display text-xs text-primary">{progress}%</p>
        </div>
      </div>
    </div>
  );
}
