export function HeartbeatMonitor({ bpm = 88 }: { bpm?: number }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Heartbeat</span>
        <span className="font-display text-sm neon-text">
          <span className="inline-block animate-heartbeat">♥</span> {bpm} BPM
        </span>
      </div>
      <svg viewBox="0 0 300 60" className="h-12 w-full">
        <defs>
          <linearGradient id="ekg" x1="0" x2="1">
            <stop offset="0" stopColor="oklch(0.85 0.25 340)" stopOpacity="0" />
            <stop offset="0.5" stopColor="oklch(0.85 0.25 340)" />
            <stop offset="1" stopColor="oklch(0.85 0.25 340)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke="url(#ekg)"
          strokeWidth="2"
          points="0,30 40,30 50,30 60,10 70,50 80,20 90,30 130,30 140,30 150,5 160,55 170,25 180,30 220,30 230,30 240,12 250,48 260,28 270,30 300,30"
          style={{ filter: "drop-shadow(0 0 6px oklch(0.85 0.25 340))" }}
        />
      </svg>
    </div>
  );
}
