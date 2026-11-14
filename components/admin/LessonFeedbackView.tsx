"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ThumbsUp, ThumbsDown, Loader2, ExternalLink } from "lucide-react";

interface Hotspot {
  lessonKey: string;
  up: number;
  down: number;
  total: number;
  confusionRate: number;
}

interface RecentIssue {
  lessonKey: string;
  issues: string;
  timestamp: number;
}

export default function LessonFeedbackView() {
  const [loading, setLoading] = useState(true);
  const [totals, setTotals] = useState({ up: 0, down: 0 });
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [recentIssues, setRecentIssues] = useState<RecentIssue[]>([]);

  useEffect(() => {
    fetch("/api/admin/feedback-stats")
      .then((r) => r.json())
      .then((data) => {
        setTotals(data.totals || { up: 0, down: 0 });
        setHotspots(data.hotspots || []);
        setRecentIssues(data.recentIssues || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-xs font-mono text-dim gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-accent" />
        <span>Loading Redis feedback telemetry...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-bg2/40 p-4">
          <div className="font-mono text-[10px] uppercase text-dim">Redis Upvotes</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2 mt-1">
            <ThumbsUp className="w-4 h-4" /> {totals.up}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-bg2/40 p-4">
          <div className="font-mono text-[10px] uppercase text-dim">Redis Downvotes</div>
          <div className="text-2xl font-bold font-mono text-rose-400 flex items-center gap-2 mt-1">
            <ThumbsDown className="w-4 h-4" /> {totals.down}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-bg2/40 p-4">
          <div className="font-mono text-[10px] uppercase text-dim">Tracked Lessons</div>
          <div className="text-2xl font-bold font-mono text-text mt-1">{hotspots.length}</div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-bg2/30 overflow-hidden">
        <div className="px-4 py-3 border-b border-border/60 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="font-mono text-xs font-bold text-text uppercase tracking-wider">
            Confusing Topics & Feedback Hotspots
          </h3>
        </div>
        {hotspots.length === 0 ? (
          <div className="p-6 text-xs font-mono text-dim text-center">
            No Redis feedback recorded yet.
          </div>
        ) : (
          <div className="divide-y divide-border/40">
            {hotspots.map((h) => (
              <div key={h.lessonKey} className="px-4 py-3 flex items-center justify-between gap-4 text-xs">
                <Link
                  href={`/learn/${h.lessonKey}`}
                  className="font-mono text-text hover:text-accent inline-flex items-center gap-1.5 truncate"
                >
                  <span>{h.lessonKey}</span>
                  <ExternalLink className="w-3 h-3 text-dim shrink-0" />
                </Link>
                <div className="flex items-center gap-3 font-mono text-[11px] shrink-0">
                  <span className="text-emerald-400">+{h.up}</span>
                  <span className="text-rose-400">-{h.down}</span>
                  <span className="px-2 py-0.5 rounded bg-bg border border-border text-muted">
                    {h.confusionRate}% friction
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {recentIssues.length > 0 && (
        <div className="rounded-xl border border-border bg-bg2/30 overflow-hidden">
          <div className="px-4 py-3 border-b border-border/60">
            <h3 className="font-mono text-xs font-bold text-text uppercase tracking-wider">
              Recent Anonymous Issue Reports
            </h3>
          </div>
          <div className="divide-y divide-border/40">
            {recentIssues.map((item, idx) => (
              <div key={idx} className="px-4 py-3 space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-dim">
                  <span className="text-accent">{item.lessonKey}</span>
                  <span>{new Date(item.timestamp).toLocaleString()}</span>
                </div>
                <p className="text-xs text-text">{item.issues}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
