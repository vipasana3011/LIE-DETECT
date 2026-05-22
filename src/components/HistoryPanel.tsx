import { AnalysisResult } from "@/lib/analyze";
import { Trash2, History } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  history: AnalysisResult[];
  onClear: () => void;
  onDelete: (id: string) => void;
  onSelect: (r: AnalysisResult) => void;
}

export function HistoryPanel({ history, onClear, onDelete, onSelect }: Props) {
  if (history.length === 0) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <History className="mx-auto mb-3 h-10 w-10 text-primary/60" />
        <p className="text-sm text-muted-foreground">No scans yet. Your past confessions will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg uppercase tracking-widest neon-text">Scan History</h3>
        <Button onClick={onClear} variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">
          <Trash2 className="mr-2 h-4 w-4" /> Clear all
        </Button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {history.map((r) => (
          <button
            key={r.id}
            onClick={() => onSelect(r)}
            className="glass group relative overflow-hidden rounded-2xl p-4 text-left transition-all hover:scale-[1.02] hover:neon-border"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-display text-sm neon-text">{r.verdict}</span>
              <span className="text-xs text-muted-foreground">
                {new Date(r.timestamp).toLocaleDateString()}
              </span>
            </div>
            <p className="mb-3 line-clamp-2 text-xs text-muted-foreground">"{r.text}"</p>
            <div className="flex items-center gap-3 text-xs">
              <span className="rounded-full bg-truth/20 px-2 py-0.5 text-truth">T {r.truth}%</span>
              <span className="rounded-full bg-primary/20 px-2 py-0.5 text-primary">L {r.lie}%</span>
              <span className="ml-auto text-muted-foreground">{r.aura}</span>
            </div>
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(r.id);
              }}
              className="absolute right-2 top-2 rounded-full p-1.5 opacity-0 transition-opacity hover:bg-destructive/20 group-hover:opacity-100"
            >
              <Trash2 className="h-3.5 w-3.5 text-destructive" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
