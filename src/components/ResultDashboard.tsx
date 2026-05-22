import { AnalysisResult } from "@/lib/analyze";
import { CircularMeter } from "./CircularMeter";
import { StatBar } from "./StatBar";
import { HeartbeatMonitor } from "./HeartbeatMonitor";
import { Button } from "@/components/ui/button";
import { Share2, RotateCcw, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

export function ResultDashboard({ result, onReset }: { result: AnalysisResult; onReset: () => void }) {
  const [showDanger, setShowDanger] = useState(false);

  useEffect(() => {
    if (result.lie > 70) {
      setShowDanger(true);
      const t = setTimeout(() => setShowDanger(false), 2500);
      return () => clearTimeout(t);
    }
  }, [result]);

  const handleShare = async () => {
    const text = `🔮 TruthScan AI Verdict: ${result.verdict}\nTruth: ${result.truth}% | Lie: ${result.lie}%\nAura: ${result.aura}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "TruthScan AI Result", text });
      } else {
        await navigator.clipboard.writeText(text);
        alert("Result copied to clipboard ✨");
      }
    } catch {}
  };

  const dangerous = result.lie > 60;

  return (
    <div className="space-y-6 animate-fade-up">
      {showDanger && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-destructive/20 backdrop-blur-sm pointer-events-none">
          <div className="glass rounded-3xl border-2 border-destructive p-8 animate-pulse-glow">
            <AlertTriangle className="mx-auto mb-2 h-16 w-16 text-destructive" />
            <p className="font-display text-2xl uppercase tracking-widest text-destructive">
              Danger Detected
            </p>
          </div>
        </div>
      )}

      {/* Verdict banner */}
      <div className="glass relative overflow-hidden rounded-3xl p-6 text-center">
        <div className="absolute inset-x-0 top-0 h-px scan-line animate-scan" />
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">AI Verdict</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-gradient md:text-4xl">
          {result.verdict}
        </h2>
        <p className="mt-3 text-sm italic text-muted-foreground">"{result.comment}"</p>
      </div>

      {/* Main meters */}
      <div className="glass rounded-3xl p-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          <CircularMeter value={result.truth} label="Truth" color="oklch(0.78 0.22 170)" />
          <CircularMeter value={result.lie} label="Lie" color={dangerous ? "oklch(0.7 0.3 20)" : "oklch(0.78 0.3 340)"} />
          <CircularMeter value={result.confidence} label="Confidence" color="oklch(0.7 0.28 295)" />
        </div>
      </div>

      {/* Bars + heartbeat */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass space-y-4 rounded-3xl p-6">
          <h3 className="font-display text-sm uppercase tracking-[0.25em] neon-text">Bio-Signal Analysis</h3>
          <StatBar label="Emotional Stability" value={result.emotional} color="oklch(0.78 0.22 170)" />
          <StatBar label="Suspicion Level" value={result.suspicion} color="oklch(0.7 0.3 20)" />
          <StatBar label="Stress Meter" value={result.stress} color="oklch(0.78 0.3 340)" />
        </div>

        <div className="space-y-4">
          <HeartbeatMonitor bpm={60 + Math.round(result.stress * 0.6)} />
          <div className="glass rounded-2xl p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Voice Vibration</span>
              <span className="font-display text-xs neon-text">{Math.round(result.stress * 0.8)} Hz</span>
            </div>
            <div className="flex h-12 items-center gap-1">
              {Array.from({ length: 40 }).map((_, i) => {
                const h = 10 + Math.random() * (result.stress * 0.8);
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-full"
                    style={{
                      height: `${h}%`,
                      background: "linear-gradient(180deg, oklch(0.85 0.25 340), oklch(0.6 0.28 295))",
                      boxShadow: "0 0 6px oklch(0.78 0.3 340)",
                      animation: `pulse-glow ${0.6 + Math.random()}s ease-in-out infinite`,
                      animationDelay: `${i * 0.03}s`,
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div className="glass rounded-2xl p-4 text-center">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Aura Reading</span>
            <p className="mt-1 font-display text-xl neon-text">{result.aura}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={handleShare} className="neon-button rounded-full px-6">
          <Share2 className="mr-2 h-4 w-4" /> Share Result
        </Button>
        <Button onClick={onReset} variant="outline" className="rounded-full border-primary/50 px-6 hover:bg-primary/10">
          <RotateCcw className="mr-2 h-4 w-4" /> New Scan
        </Button>
      </div>
    </div>
  );
}
