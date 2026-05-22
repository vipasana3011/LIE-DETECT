import { useEffect, useState } from "react";

export function StatBar({ label, value, color = "oklch(0.78 0.3 340)" }: { label: string; value: number; color?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setV(value), 100);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs uppercase tracking-widest">
        <span className="text-muted-foreground">{label}</span>
        <span className="neon-text font-display font-bold">{Math.round(v)}%</span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-secondary/60">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${v}%`,
            background: `linear-gradient(90deg, ${color}, oklch(0.7 0.3 300))`,
            boxShadow: `0 0 12px ${color}`,
          }}
        />
        <div className="absolute inset-0 animate-shimmer opacity-30" style={{
          background: "linear-gradient(90deg, transparent, oklch(1 0 0 / 0.4), transparent)",
          backgroundSize: "200% 100%",
        }} />
      </div>
    </div>
  );
}
