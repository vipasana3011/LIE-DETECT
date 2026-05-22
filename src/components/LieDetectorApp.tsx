import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Volume2, VolumeX, Sun, Moon } from "lucide-react";
import { analyzeText, AnalysisResult } from "@/lib/analyze";
import { ScanningOverlay } from "./ScanningOverlay";
import { ResultDashboard } from "./ResultDashboard";
import { HistoryPanel } from "./HistoryPanel";
import { ParticleField } from "./ParticleField";
import { CursorGlow } from "./CursorGlow";

const STORAGE_KEY = "truthscan-history";

export function LieDetectorApp() {
  const [text, setText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [sound, setSound] = useState(false);
  const [interrogation, setInterrogation] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  const saveHistory = (h: AnalysisResult[]) => {
    setHistory(h);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(h)); } catch {}
  };

  const playBeep = () => {
    if (!sound) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch {}
  };

  const handleAnalyze = () => {
    if (text.trim().length < 3) return;
    setScanning(true);
    playBeep();
  };

  const handleScanDone = () => {
    const r = analyzeText(text);
    setResult(r);
    setScanning(false);
    saveHistory([r, ...history].slice(0, 20));
    playBeep();
  };

  const handleReset = () => {
    setResult(null);
    setText("");
  };

  return (
    <div className={`relative min-h-screen overflow-hidden bg-cyber-grid ${interrogation ? "saturate-150 contrast-125" : ""}`}>
      <div className="absolute inset-0 grid-lines opacity-40" />
      <ParticleField />
      <CursorGlow />

      {/* Floating glow orbs */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-accent/30 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-8 md:py-12">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse-glow rounded-full" />
              <div className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-accent">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-gradient md:text-3xl">TruthScan AI</h1>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Neural Lie Detection · v2.0</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setSound((s) => !s)} variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
              {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
            <Button onClick={() => setLight((l) => !l)} variant="ghost" size="icon" className="rounded-full hover:bg-primary/10">
              {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
            <Button
              onClick={() => setInterrogation((i) => !i)}
              variant="outline"
              size="sm"
              className={`rounded-full border-primary/50 ${interrogation ? "neon-border bg-primary/20" : ""}`}
            >
              <Zap className="mr-2 h-3.5 w-3.5" /> Interrogation
            </Button>
          </div>
        </header>

        {/* Hero */}
        {!result && (
          <section className="mb-8 text-center">
            <p className="mb-2 inline-block rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-primary">
              Powered by synthetic neural intuition
            </p>
            <h2 className="font-display text-4xl font-bold leading-tight text-gradient md:text-6xl">
              Detect lies in real time.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
              Type any confession, message, or statement. Our AI scans linguistic micro-signals, aura frequencies, and emotional resonance to reveal the truth.
            </p>
          </section>
        )}

        {/* Input */}
        {!result && (
          <section className="glass relative overflow-hidden rounded-3xl p-6 animate-fade-up">
            <div className="absolute inset-x-0 top-0 h-px scan-line" />
            <label className="mb-3 block font-display text-xs uppercase tracking-[0.25em] neon-text">
              Confession Input
            </label>
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, 1000))}
                placeholder="Type your confession here…"
                rows={6}
                className="w-full resize-none rounded-2xl border border-primary/30 bg-background/40 p-4 font-body text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition-all focus:border-primary focus:shadow-[0_0_30px_oklch(0.78_0.3_340_/_0.4)]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{
                background: text ? "linear-gradient(135deg, transparent, oklch(0.78 0.3 340 / 0.05))" : "transparent",
              }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{text.length} / 1000 characters</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-truth" /> AI Online
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                onClick={handleAnalyze}
                disabled={text.trim().length < 3}
                className="neon-button rounded-full px-8 py-6 text-base font-bold uppercase tracking-widest disabled:opacity-40"
              >
                <Sparkles className="mr-2 h-4 w-4" /> Analyze Truth
              </Button>
              <Button
                onClick={() => setText("")}
                variant="ghost"
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                Clear
              </Button>
            </div>
          </section>
        )}

        {/* Result */}
        {result && (
          <section className="mb-10">
            <ResultDashboard result={result} onReset={handleReset} />
          </section>
        )}

        {/* History */}
        <section className="mt-10">
          <HistoryPanel
            history={history}
            onClear={() => saveHistory([])}
            onDelete={(id) => saveHistory(history.filter((h) => h.id !== id))}
            onSelect={(r) => {
              setResult(r);
              setText(r.text);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </section>

        <footer className="mt-12 text-center text-xs text-muted-foreground">
          <p>For entertainment only · TruthScan AI does not perform real deception detection ✨</p>
        </footer>
      </div>

      {scanning && <ScanningOverlay onDone={handleScanDone} />}
    </div>
  );
}
