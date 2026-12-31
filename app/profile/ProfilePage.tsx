"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Award,
  Bookmark,
  StickyNote,
  CheckCircle2,
  ArrowUpRight,
  LogIn,
  Trash2,
  CheckSquare,
} from "lucide-react";
import {
  RtcNodeIcon,
  RtcAgentIcon,
  RtcKeyIcon,
  RtcShieldIcon,
  RtcWarningIcon,
  RtcBlocksIcon,
  RtcCompassIcon,
} from "@/components/ui/RtcIcons";
import { ReferenceDotField } from "@/components/ui/TabAmbientEffect";
import { useProgress } from "@/app/context/ProgressContext";
import { tracks, Track, findLesson, lessonModuleSlug } from "@/lib/curriculum";
import { MASTERY_BADGES } from "@/lib/badges";
import { aggregateWeakTopics, getOverallQuizStats } from "@/lib/quiz-analytics";
import TrackCertificateModal from "@/components/profile/TrackCertificateModal";

function ProgressRing({
  percent,
  color,
  size = 56,
  strokeWidth = 4,
}: {
  percent: number;
  color: string;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-border"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none"
        />
      </svg>
      <span className="absolute font-mono text-xs font-bold tabular-nums text-text">
        {clamped}%
      </span>
    </div>
  );
}

function findLessonMeta(trackSlug: string, moduleSlug: string, lessonSlug: string) {
  const found = findLesson(trackSlug, moduleSlug, lessonSlug);
  return { track: found?.track, mod: found?.mod, lesson: found?.lesson };
}

export default function ProfilePage() {
  const {
    user,
    isFirebaseConfigured,
    signInWithGoogle,
    completed,
    bookmarks,
    notes,
    deleteNote,
    toggleBookmark,
    simulatorUsage,
    getStreakDays,
    quizResults,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<"tracks" | "bookmarks" | "notes" | "quizzes">("tracks");
  const [certTrack, setCertTrack] = useState<Track | null>(null);

  const totalLessons = useMemo(
    () => tracks.reduce((sum, t) => sum + t.modules.reduce((mSum, m) => mSum + m.lessons.length, 0), 0),
    []
  );

  const overallPercent = totalLessons > 0 ? Math.round((completed.length / totalLessons) * 100) : 0;

  const trackProgress = useMemo(() => {
    const completedSet = new Set(
      completed.map((c) => {
        const moduleSlug = findLesson(c.trackSlug, c.moduleSlug, c.lessonSlug)?.moduleSlug ?? c.moduleSlug;
        return `${c.trackSlug}:${moduleSlug}:${c.lessonSlug}`;
      })
    );
    return tracks.map((track) => {
      const trackLessons = track.modules.flatMap((m) =>
        m.lessons.map((l) => ({ moduleSlug: lessonModuleSlug(m, l), lessonSlug: l.slug }))
      );
      const done = trackLessons.filter((item) =>
        completedSet.has(`${track.slug}:${item.moduleSlug}:${item.lessonSlug}`)
      ).length;
      const pct = trackLessons.length > 0 ? Math.round((done / trackLessons.length) * 100) : 0;
      const firstMod = track.modules[0];
      const firstLesson = firstMod?.lessons[0];
      const href = firstLesson && firstMod
        ? `/learn/${track.slug}/${lessonModuleSlug(firstMod, firstLesson)}/${firstLesson.slug}`
        : `/learn/${track.slug}`;
      return { track, total: trackLessons.length, done, pct, href };
    });
  }, [completed]);

  const simulatorRuns = useMemo(
    () => Object.values(simulatorUsage).reduce((sum, count) => sum + count, 0),
    [simulatorUsage]
  );
  const uniqueSimulators = useMemo(() => Object.keys(simulatorUsage).length, [simulatorUsage]);
  const streakDays = getStreakDays();
  const completedTrackSlugs = useMemo(
    () => trackProgress.filter((tp) => tp.total > 0 && tp.pct >= 100).map((tp) => tp.track.slug),
    [trackProgress]
  );

  const badgeStats = useMemo(
    () => ({
      completedCount: completed.length,
      simulatorRuns,
      uniqueSimulators,
      streakDays,
      completedTrackSlugs,
    }),
    [completed.length, simulatorRuns, uniqueSimulators, streakDays, completedTrackSlugs]
  );

  const unlockedBadgesCount = useMemo(
    () => MASTERY_BADGES.filter((b) => b.checkUnlocked(badgeStats)).length,
    [badgeStats]
  );

  const weakTopics = useMemo(() => aggregateWeakTopics(quizResults), [quizResults]);
  const quizStats = useMemo(() => getOverallQuizStats(quizResults), [quizResults]);

  const sortedNotes = useMemo(
    () => Object.entries(notes).sort(([, a], [, b]) => b.updatedAt - a.updatedAt),
    [notes]
  );

  const sortedQuizzes = useMemo(
    () => Object.values(quizResults).sort((a, b) => b.completedAt - a.completedAt),
    [quizResults]
  );

  const displayName = user?.displayName || user?.email?.split("@")[0] || "Local Builder";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const renderBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <RtcKeyIcon className="w-5 h-5" />;
      case "Cpu":
        return <RtcAgentIcon className="w-5 h-5" />;
      case "Flame":
        return <RtcCompassIcon className="w-5 h-5" />;
      case "ShieldCheck":
        return <RtcShieldIcon className="w-5 h-5" />;
      default:
        return <RtcBlocksIcon className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text pt-16 pb-24">
      {/* Editorial Hero Header with Ambient Field */}
      <section className="relative overflow-hidden border-b border-border py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <ReferenceDotField />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
              <RtcNodeIcon className="w-4 h-4" />
              <span>Learner Telemetry &amp; Proof-of-Skill</span>
            </div>

            <div className="flex items-center gap-4 sm:gap-5">
              <div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-border bg-bg2 flex items-center justify-center font-mono text-lg sm:text-xl font-bold text-accent shrink-0"
                aria-hidden="true"
              >
                {initials || "RB"}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.05]">
                {displayName}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              {user
                ? "Your completed chapters, quiz diagnostics, bookmarks, and engineering notes are synced across devices."
                : "Progress is saved locally in your browser. Sign in with Google whenever you want cloud sync and shareable track certificates."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-4 px-5 py-3.5 rounded-2xl border border-border bg-bg/90">
              <ProgressRing percent={overallPercent} color="var(--accent)" size={56} strokeWidth={5} />
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                  Overall Mastery
                </div>
                <div className="text-lg font-bold tracking-tight tabular-nums text-text">
                  {completed.length} / {totalLessons} chapters
                </div>
              </div>
            </div>

            {!user && isFirebaseConfigured && (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-accent text-white font-mono text-sm font-semibold hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-transform motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sync with Google</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* KPI Metric Strip */}
        <section aria-label="Key learning metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-border bg-bg2/60 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                Completed
              </span>
              <RtcBlocksIcon className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-text">
              {completed.length}
              <span className="text-base font-normal text-muted"> / {totalLessons}</span>
            </div>
            <p className="text-xs font-mono text-muted">Curriculum chapters shipped</p>
          </div>

          <div className="rounded-2xl border border-border bg-bg2/60 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                Active Streak
              </span>
              <RtcCompassIcon className="w-4 h-4 text-amber-700 dark:text-amber-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-text">
              {streakDays}
              <span className="text-base font-normal text-muted"> days</span>
            </div>
            <p className="text-xs font-mono text-muted">Consecutive build days</p>
          </div>

          <div className="rounded-2xl border border-border bg-bg2/60 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                Lab &amp; AI Drills
              </span>
              <RtcAgentIcon className="w-4 h-4 text-accent" />
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-text">
              {simulatorRuns}
            </div>
            <p className="text-xs font-mono text-muted">Interactive runs executed</p>
          </div>

          <div className="rounded-2xl border border-border bg-bg2/60 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                Quiz Accuracy
              </span>
              <RtcShieldIcon className="w-4 h-4 text-indigo-700 dark:text-indigo-400" />
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-mono tabular-nums tracking-tight text-text">
              {quizStats.quizzesTaken > 0 ? `${quizStats.averagePercentage}%` : "—"}
            </div>
            <p className="text-xs font-mono text-muted">
              {quizStats.quizzesTaken > 0
                ? `${quizStats.totalCorrect}/${quizStats.totalQuestions} answers verified`
                : "No checkpoints taken yet"}
            </p>
          </div>
        </section>

        {/* Weak Topics & Checkpoint Telemetry */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border pb-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                Diagnostic Radar
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
                Weak Topics &amp; Checkpoint Focus
              </h2>
            </div>
            {quizStats.quizzesTaken > 0 && (
              <span className="font-mono text-xs text-muted tabular-nums">
                {quizStats.quizzesTaken} checkpoints &bull; {quizStats.averagePercentage}% accuracy
              </span>
            )}
          </div>

          {quizStats.quizzesTaken === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-bg2/30 p-8 sm:p-10 space-y-3">
              <div className="inline-flex p-3 rounded-xl bg-accent/10 text-accent">
                <RtcNodeIcon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-text">
                No diagnostics recorded yet
              </h3>
              <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                Complete the 3-question checkpoint at the end of any chapter or module. Topics below 70% accuracy automatically surface here with direct review links.
              </p>
            </div>
          ) : weakTopics.length === 0 ? (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/5 p-6 flex items-center gap-4 text-sm sm:text-base text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
              <span>
                Zero weak topics flagged across your completed checkpoints ({quizStats.totalCorrect}/{quizStats.totalQuestions} correct). Ready for the next track.
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {weakTopics.map((wt) => (
                <div
                  key={wt.topic}
                  className="rounded-2xl border border-amber-200 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/5 p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-amber-900 dark:text-amber-300">
                      <RtcWarningIcon className="w-5 h-5 shrink-0" />
                      <h3 className="text-lg font-semibold tracking-tight">{wt.topic}</h3>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 shrink-0">
                      {wt.correct}/{wt.total} ({wt.accuracy}%)
                    </span>
                  </div>

                  <p className="text-sm text-text/90 leading-relaxed">
                    You missed questions in <strong>{wt.topic}</strong>. Review the module below and retake its checkpoint before moving on:
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {wt.recommendedLessons.map((rec) => {
                      const href = rec.lessonSlug
                        ? `/learn/${rec.trackSlug}/${rec.moduleSlug}/${rec.lessonSlug}`
                        : `/learn/${rec.trackSlug}`;
                      return (
                        <Link
                          key={rec.quizId}
                          href={href}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-bg text-xs font-mono font-semibold text-text hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors motion-reduce:transition-none"
                        >
                          <RtcBlocksIcon className="w-3.5 h-3.5 text-accent" />
                          <span>{rec.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Mastery Badges */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border pb-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                Proof of Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
                Mastery Badges
              </h2>
            </div>
            <span className="font-mono text-xs text-muted tabular-nums">
              {unlockedBadgesCount} / {MASTERY_BADGES.length} unlocked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MASTERY_BADGES.map((badge) => {
              const unlocked = badge.checkUnlocked(badgeStats);
              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl border p-5 space-y-3 transition-colors motion-reduce:transition-none ${
                    unlocked
                      ? "bg-bg2/70 border-border"
                      : "bg-bg2/20 border-border/50 opacity-55"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      unlocked ? "bg-accent/15 text-accent" : "bg-bg border border-border text-muted"
                    }`}
                  >
                    {renderBadgeIcon(badge.icon)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold tracking-tight text-text">{badge.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{badge.description}</p>
                  </div>
                  <div className="pt-1 font-mono text-xs font-semibold">
                    {unlocked ? (
                      <span className="text-emerald-700 dark:text-emerald-400">UNLOCKED</span>
                    ) : (
                      <span className="text-muted">LOCKED</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tabs & Detailed Views */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 border-b border-border pb-px overflow-x-auto" role="tablist" aria-label="Profile sections">
            {(
              [
                { id: "tracks", label: "Track Progress", icon: RtcBlocksIcon },
                { id: "quizzes", label: `Quizzes (${quizStats.quizzesTaken})`, icon: CheckSquare },
                { id: "bookmarks", label: `Bookmarks (${bookmarks.length})`, icon: Bookmark },
                { id: "notes", label: `Personal Notes (${sortedNotes.length})`, icon: StickyNote },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-3 font-mono text-xs sm:text-sm font-semibold border-b-2 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "border-accent text-text"
                      : "border-transparent text-muted hover:text-text"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === "tracks" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {trackProgress.map(({ track, total, done, pct, href }) => (
                <div
                  key={track.slug}
                  className="rounded-2xl border border-border bg-bg2/50 p-6 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span
                        className="font-mono text-xs uppercase tracking-wider font-bold"
                        style={{ color: track.color }}
                      >
                        Track {track.number}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-text">
                        {track.name}
                      </h3>
                      <p className="text-sm text-muted font-mono tabular-nums">
                        {done} of {total} chapters completed
                      </p>
                    </div>
                    <ProgressRing percent={pct} color={track.color} size={58} strokeWidth={4.5} />
                  </div>

                  <div className="space-y-4">
                    <div className="h-2 w-full rounded-xl bg-border/60 overflow-hidden">
                      <div
                        className="h-full rounded-xl transition-[width] duration-500 ease-out motion-reduce:transition-none"
                        style={{ width: `${pct}%`, backgroundColor: track.color }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
                      >
                        <span>{done === 0 ? "Start Track" : "Continue Track"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>

                      {pct >= 100 && (
                        <button
                          type="button"
                          onClick={() => setCertTrack(track)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 font-mono text-xs font-semibold hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-transform motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "bookmarks" && (
            <div className="space-y-3">
              {bookmarks.length === 0 ? (
                <div className="rounded-2xl border border-border bg-bg2/40 p-8 sm:p-10 space-y-2">
                  <h3 className="text-lg font-semibold tracking-tight text-text">No bookmarks saved</h3>
                  <p className="text-sm text-muted">
                    Use the Bookmark button inside any lesson to keep your quick-reference chapters here.
                  </p>
                </div>
              ) : (
                bookmarks.map((bm) => {
                  const meta = findLessonMeta(bm.trackSlug, bm.moduleSlug, bm.lessonSlug);
                  const lessonTitle = meta.lesson?.title || bm.lessonSlug.replace(/-/g, " ");
                  return (
                    <div
                      key={`${bm.trackSlug}:${bm.moduleSlug}:${bm.lessonSlug}`}
                      className="rounded-2xl border border-border bg-bg2/40 p-5 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                          {bm.trackSlug} / {bm.moduleSlug}
                        </div>
                        <Link
                          href={`/learn/${bm.trackSlug}/${bm.moduleSlug}/${bm.lessonSlug}`}
                          className="text-lg font-semibold tracking-tight text-text hover:text-accent transition-colors motion-reduce:transition-none"
                        >
                          {lessonTitle}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(bm.trackSlug, bm.moduleSlug, bm.lessonSlug)}
                        className="p-2.5 rounded-xl border border-transparent text-muted hover:text-rose-700 dark:hover:text-rose-400 hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none transition-colors motion-reduce:transition-none cursor-pointer"
                        aria-label={`Remove bookmark for ${lessonTitle}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === "quizzes" && (
            <div className="space-y-3">
              {sortedQuizzes.length === 0 ? (
                <div className="rounded-2xl border border-border bg-bg2/40 p-8 sm:p-10 space-y-2">
                  <h3 className="text-lg font-semibold tracking-tight text-text">No checkpoints completed</h3>
                  <p className="text-sm text-muted">
                    Finish a lesson or module quiz to track your topic-level strengths and gaps here.
                  </p>
                </div>
              ) : (
                sortedQuizzes.map((res) => {
                  const pct = Math.round((res.score / Math.max(1, res.total)) * 100);
                  const passed = pct >= 70;
                  const href = res.lessonSlug
                    ? `/learn/${res.trackSlug}/${res.moduleSlug}/${res.lessonSlug}`
                    : `/learn/${res.trackSlug}`;
                  const topicSummary = Object.keys(res.topicBreakdown || {}).join(" · ") || "Checkpoint";
                  return (
                    <div
                      key={res.quizId}
                      className="rounded-2xl border border-border bg-bg2/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
                          {topicSummary} &bull; {res.trackSlug}
                        </div>
                        <Link
                          href={href}
                          className="text-lg font-semibold tracking-tight text-text hover:text-accent transition-colors motion-reduce:transition-none inline-flex items-center gap-1.5"
                        >
                          <span>{res.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-muted" />
                        </Link>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums px-3 py-1.5 rounded-xl border ${
                            passed
                              ? "border-emerald-300 dark:border-emerald-500/30 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                              : "border-amber-300 dark:border-amber-500/30 bg-amber-100 dark:bg-amber-500/10 text-amber-900 dark:text-amber-300"
                          }`}
                        >
                          {res.score}/{res.total} ({pct}%)
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === "notes" && (
            <div className="space-y-3">
              {sortedNotes.length === 0 ? (
                <div className="rounded-2xl border border-border bg-bg2/40 p-8 sm:p-10 space-y-2">
                  <h3 className="text-lg font-semibold tracking-tight text-text">No personal notes yet</h3>
                  <p className="text-sm text-muted">
                    Capture prompt templates, deployment gotchas, and security reminders inside any lesson.
                  </p>
                </div>
              ) : (
                sortedNotes.map(([noteKey, note]) => {
                  const parts = noteKey.includes(":")
                    ? noteKey.split(":")
                    : noteKey.includes("/")
                      ? noteKey.split("/")
                      : ["", "", noteKey];
                  const [trackSlug = "", moduleSlug = "", lessonSlug = noteKey] = parts;
                  const meta = findLessonMeta(trackSlug, moduleSlug, lessonSlug);
                  const noteTitle = meta.lesson?.title || lessonSlug.replace(/-/g, " ");
                  return (
                    <div
                      key={noteKey}
                      className="rounded-2xl border border-border bg-bg2/40 p-5 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-2 max-w-3xl">
                        <div className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                          {noteTitle}
                        </div>
                        <p className="text-sm sm:text-base text-text whitespace-pre-wrap leading-relaxed">
                          {note.content}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteNote(trackSlug, moduleSlug, lessonSlug)}
                        className="p-2.5 rounded-xl border border-transparent text-muted hover:text-rose-700 dark:hover:text-rose-400 hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none transition-colors motion-reduce:transition-none cursor-pointer shrink-0"
                        aria-label={`Delete note for ${noteTitle}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </section>
      </div>

      {certTrack && (
        <TrackCertificateModal
          trackNumber={certTrack.number}
          trackName={certTrack.name}
          trackColor={certTrack.color}
          learnerName={user?.displayName || user?.email || "RoadToChain Builder"}
          onClose={() => setCertTrack(null)}
        />
      )}
    </div>
  );
}
