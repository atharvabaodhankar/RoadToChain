"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Flame,
  Award,
  Bookmark,
  StickyNote,
  Cpu,
  Zap,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  LogIn,
  Trash2,
} from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";
import { tracks, Track } from "@/lib/curriculum";
import { MASTERY_BADGES } from "@/lib/badges";
import TrackCertificateModal from "@/components/profile/TrackCertificateModal";

export default function ProfilePage() {
  const {
    user,
    signInWithGoogle,
    isFirebaseConfigured,
    completed,
    bookmarks,
    notes,
    simulatorUsage,
    getCompletedCountForTrack,
    getTrackProgress,
    getStreakDays,
    toggleBookmark,
    deleteNote,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<"tracks" | "bookmarks" | "notes">("tracks");
  const [certTrack, setCertTrack] = useState<Track | null>(null);

  const streakDays = getStreakDays();
  const simulatorRuns = Object.values(simulatorUsage).reduce((a, b) => a + b, 0);
  const uniqueSimulators = Object.keys(simulatorUsage).length;

  const completedTrackSlugs = useMemo(() => {
    return tracks
      .filter((t) => {
        const total = t.modules.reduce((acc, m) => acc + m.lessons.length, 0);
        return total > 0 && getCompletedCountForTrack(t.slug) >= total;
      })
      .map((t) => t.slug);
  }, [getCompletedCountForTrack]);

  const badgeStats = {
    completedCount: completed.length,
    simulatorRuns,
    uniqueSimulators,
    streakDays,
    completedTrackSlugs,
  };

  const noteEntries = Object.entries(notes || {}).sort(
    (a, b) => b[1].updatedAt - a[1].updatedAt
  );

  const renderBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className="w-4 h-4" />;
      case "Cpu":
        return <Cpu className="w-4 h-4" />;
      case "Flame":
        return <Flame className="w-4 h-4" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-4 h-4" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="rounded-2xl border border-border bg-bg2/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Learner Telemetry & Proof-of-Skill
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {user?.displayName || user?.email || "Local Engineering Profile"}
            </h1>
            <p className="text-xs text-muted max-w-xl">
              {user
                ? "Your progress, bookmarks, and personal engineering notes are synced to Firebase."
                : "Progress is saved in your browser. Sign in with Google to sync across devices."}
            </p>
          </div>

          {!user && isFirebaseConfigured && (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white font-mono text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            >
              <LogIn className="w-4 h-4" />
              <span>Sync with Google</span>
            </button>
          )}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-border bg-bg2/30 p-4 space-y-1">
            <div className="font-mono text-[10px] uppercase text-dim flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Lessons Completed</span>
            </div>
            <div className="text-2xl font-bold font-mono">{completed.length}</div>
          </div>

          <div className="rounded-xl border border-border bg-bg2/30 p-4 space-y-1">
            <div className="font-mono text-[10px] uppercase text-dim flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Active Streak</span>
            </div>
            <div className="text-2xl font-bold font-mono">
              {streakDays} {streakDays === 1 ? "day" : "days"}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-bg2/30 p-4 space-y-1">
            <div className="font-mono text-[10px] uppercase text-dim flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span>Simulator Runs</span>
            </div>
            <div className="text-2xl font-bold font-mono">{simulatorRuns}</div>
          </div>

          <div className="rounded-xl border border-border bg-bg2/30 p-4 space-y-1">
            <div className="font-mono text-[10px] uppercase text-dim flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-purple-400" />
              <span>Saved Bookmarks</span>
            </div>
            <div className="text-2xl font-bold font-mono">{bookmarks.length}</div>
          </div>
        </div>

        {/* Mastery Badges */}
        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted font-bold">
            Mastery Badges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {MASTERY_BADGES.map((badge) => {
              const unlocked = badge.checkUnlocked(badgeStats);
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-4 space-y-2 transition-all ${
                    unlocked
                      ? "bg-bg2/60 border-border shadow-sm"
                      : "bg-bg2/20 border-border/40 opacity-50 grayscale"
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center border"
                    style={{
                      color: badge.color,
                      borderColor: `${badge.color}40`,
                      backgroundColor: `${badge.color}15`,
                    }}
                  >
                    {renderBadgeIcon(badge.icon)}
                  </div>
                  <div className="text-xs font-bold text-text">{badge.title}</div>
                  <p className="text-[11px] text-muted leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tabs */}
        <div className="space-y-6">
          <div className="border-b border-border flex items-center gap-2">
            {(
              [
                { id: "tracks" as const, label: `Track Progress (${tracks.length})` },
                { id: "bookmarks" as const, label: `Bookmarks (${bookmarks.length})` },
                { id: "notes" as const, label: `Personal Notes (${noteEntries.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 font-mono text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "border-accent text-accent"
                    : "border-transparent text-muted hover:text-text"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "tracks" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tracks.map((track) => {
                const total = track.modules.reduce((acc, m) => acc + m.lessons.length, 0);
                const done = getCompletedCountForTrack(track.slug);
                const pct = getTrackProgress(track.slug, total);
                return (
                  <div
                    key={track.slug}
                    className="rounded-xl border border-border bg-bg2/30 p-5 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded border"
                          style={{
                            color: track.color,
                            borderColor: `${track.color}40`,
                            backgroundColor: `${track.color}12`,
                          }}
                        >
                          {track.number}
                        </span>
                        <span className="font-mono text-[11px] text-dim">
                          {done}/{total} lessons
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-text truncate">
                        {track.name}
                      </h3>
                      <div className="w-full h-1.5 rounded-full bg-bg border border-border/60 overflow-hidden mt-2">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: track.color }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="font-mono text-lg font-bold" style={{ color: track.color }}>
                        {pct}%
                      </span>
                      <div className="flex items-center gap-2">
                        {pct >= 100 && (
                          <button
                            type="button"
                            onClick={() => setCertTrack(track)}
                            className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer"
                          >
                            <Award className="w-3 h-3" />
                            <span>Certificate</span>
                          </button>
                        )}
                        <Link
                          href={`/learn/${track.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-text"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "bookmarks" && (
            <div className="space-y-3">
              {bookmarks.length === 0 ? (
                <div className="rounded-xl border border-border bg-bg2/20 p-8 text-center text-xs font-mono text-dim">
                  No bookmarked lessons yet. Click Bookmark on any lesson to save it here.
                </div>
              ) : (
                bookmarks.map((bm) => (
                  <div
                    key={`${bm.trackSlug}/${bm.moduleSlug}/${bm.lessonSlug}`}
                    className="rounded-xl border border-border bg-bg2/30 p-4 flex items-center justify-between gap-4"
                  >
                    <Link
                      href={`/learn/${bm.trackSlug}/${bm.moduleSlug}/${bm.lessonSlug}`}
                      className="font-mono text-xs text-text hover:text-accent flex items-center gap-2"
                    >
                      <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                      <span>
                        {bm.trackSlug} / {bm.moduleSlug} / {bm.lessonSlug}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(bm.trackSlug, bm.moduleSlug, bm.lessonSlug)}
                      className="font-mono text-[11px] text-dim hover:text-rose-400 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "notes" && (
            <div className="space-y-3">
              {noteEntries.length === 0 ? (
                <div className="rounded-xl border border-border bg-bg2/20 p-8 text-center text-xs font-mono text-dim">
                  No personal notes saved yet. Use the Personal Engineering Notes drawer inside any lesson.
                </div>
              ) : (
                noteEntries.map(([key, note]) => {
                  const [trackSlug, moduleSlug, lessonSlug] = key.split("/");
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-border bg-bg2/30 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/learn/${key}`}
                          className="font-mono text-xs text-accent hover:underline flex items-center gap-1.5"
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>{key}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteNote(trackSlug, moduleSlug, lessonSlug)}
                          className="text-dim hover:text-rose-400 cursor-pointer"
                          aria-label="Delete note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-text whitespace-pre-wrap font-mono bg-bg/60 p-3 rounded-lg border border-border/50">
                        {note.content}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      {certTrack && (
        <TrackCertificateModal
          trackNumber={certTrack.number}
          trackName={certTrack.name}
          trackColor={certTrack.color}
          learnerName={user?.displayName || user?.email || "RoadToChain Engineer"}
          onClose={() => setCertTrack(null)}
        />
      )}
    </div>
  );
}
