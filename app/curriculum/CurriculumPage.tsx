"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Track } from "@/lib/curriculum";
import ModuleAccordion from "@/components/curriculum/ModuleAccordion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import GithubMetrics from "@/components/portfolio/GithubMetrics";
import CurriculumDependencyMap from "@/components/curriculum/CurriculumDependencyMap";
import { LEARNING_PATHS } from "@/lib/learning-paths";
import { CurriculumNetworkBanner } from "@/components/ui/TabAmbientEffect";

interface CurriculumPageProps {
  tracks: Track[];
}

export default function CurriculumPage({ tracks }: CurriculumPageProps) {
  const [activeTrackId, setActiveTrackId] = useState<number>(0);
  const [selectedPathId, setSelectedPathId] = useState<string>("all");
  const prefersReduced = useReducedMotion();
  const totalHours = tracks.reduce((sum, t) => sum + t.estimatedHours, 0);
  const totalLessons = tracks.reduce(
    (sum, t) => sum + t.modules.reduce((n, m) => n + m.lessons.length, 0),
    0
  );

  const activePath =
    LEARNING_PATHS.find((p) => p.id === selectedPathId) || LEARNING_PATHS[0];
  const visibleTracks = tracks.filter((t) =>
    activePath.trackIds.includes(t.id)
  );

  // Set up intersection observer to track active section on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -45% 0px",
      threshold: 0.12,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const trackId = parseInt(entry.target.id.replace("track-", ""), 10);
          if (!isNaN(trackId)) {
            setActiveTrackId(trackId);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    visibleTracks.forEach((track) => {
      const el = document.getElementById(`track-${track.id}`);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [visibleTracks]);

  // Ensure filtered tracks become visible before smooth scrolling to them
  const scrollToTrack = (trackId: number) => {
    if (!activePath.trackIds.includes(trackId)) {
      setSelectedPathId("all");
      requestAnimationFrame(() => {
        document.getElementById(`track-${trackId}`)?.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      });
      return;
    }

    document.getElementById(`track-${trackId}`)?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="relative min-h-screen bg-bg text-text selection:bg-accent/30 overflow-x-clip font-sans">

      {/* ── HERO HEADER SECTION ────────────────────────────────────────── */}
      <section className="relative overflow-hidden z-10 border-b border-border px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        <CurriculumNetworkBanner />
        <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-bg2/80 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-muted">
              <span 
                className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" 
                style={{ 
                  boxShadow: "0 0 8px var(--color-accent)",
                  animationDuration: "3s"
                }} 
              />
              8 Tracks &middot; One System
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-text font-sans">
              8 Tracks.<br />
              <span className="font-serif italic text-accent font-normal">
                One System.
              </span>
            </h1>
            
            <p className="max-w-md text-sm text-muted leading-relaxed font-sans">
              A free blockchain course in order, from your first question to designing your own system. <strong className="text-text font-semibold">Each track is built around one project.</strong>
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollToTrack(0)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:bg-accent-hover cursor-pointer"
              >
                Begin from Track 0 &rarr;
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("roadmap-blueprint");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "center" });
                  } else {
                    scrollToTrack(0);
                  }
                }}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-bg px-5 py-2.5 font-mono text-xs font-semibold text-muted hover:text-text hover:border-border2 transition-all cursor-pointer"
              >
                See the roadmap
              </button>
            </div>

            {/* Premium Interactive Stat Row */}
            <div className="pt-6 grid grid-cols-4 gap-4 border-t border-border">
              {[
                { label: "FOUNDATIONS", value: "T0" },
                { label: "LESSONS", value: String(totalLessons) },
                { label: "HOURS CONTENT", value: `~${totalHours}h` },
                { label: "EXPERT SYSTEMS", value: "T7" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-mono text-base font-bold text-text tracking-tight">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[9px] text-dim tracking-wider uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <CurriculumDependencyMap
              tracks={tracks}
              activeTrackId={activeTrackId}
              onSelectTrack={scrollToTrack}
            />
          </div>

        </div>

        {/* Live Github Portfolio Integration */}
        <div className="mt-16 pt-12 border-t border-border/40">
          <GithubMetrics />
        </div>
        </div>
      </section>

      {/* ── RIGHT TRACK INDEX RAIL ───────────────────────────────────────── */}
      <nav
        aria-label="Track quick navigation"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-1 rounded-2xl border border-border bg-bg p-1.5"
      >
        {visibleTracks.map((track) => {
          const isCurrent = activeTrackId === track.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => scrollToTrack(track.id)}
              aria-label={`Scroll to ${track.number}: ${track.name}`}
              aria-current={isCurrent ? "true" : undefined}
              className={`min-h-8 min-w-9 px-2 rounded-lg font-mono text-xs font-semibold tabular-nums active:scale-[0.96] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                isCurrent
                  ? "bg-accent text-white"
                  : "text-muted hover:text-text hover:bg-bg2"
              }`}
            >
              {track.number}
            </button>
          );
        })}
      </nav>

      {/* ── GOAL FILTER BAR ──────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-border bg-bg px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block font-sans text-sm font-semibold text-accent">
                Curated paths
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text">
                Filter syllabus by engineering goal
              </h2>
            </div>

            {/* Segmented Path Switcher */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Engineering learning paths"
            >
              {LEARNING_PATHS.map((path) => {
                const isSelected = path.id === selectedPathId;
                return (
                  <button
                    key={path.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedPathId(path.id)}
                    className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-xl font-sans text-sm font-semibold active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                      isSelected
                        ? "bg-accent text-white"
                        : "border border-border bg-bg text-text hover:border-border2 hover:bg-bg2"
                    }`}
                  >
                    <span>{path.title}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? "text-white/85" : "text-muted"
                      }`}
                    >
                      {path.trackIds.length}T
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Goal Summary Strip */}
          <div className="pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm sm:text-base text-text">
                {activePath.subtitle}
              </p>
              <p className="font-mono text-xs text-muted tabular-nums">
                Tracks {activePath.trackIds.map((id) => `T${id}`).join(" → ")} &middot; ~
                {activePath.estimatedHours}h total
              </p>
            </div>

            <Link
              href={activePath.startUrl}
              className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-accent hover:opacity-85 transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg shrink-0"
            >
              <span>Start {activePath.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRACKS & MODULES (STICKY SPLIT EDITORIAL SECTIONS) ───────────── */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto divide-y divide-border">
        {visibleTracks.map((track) => {
          const isCurrent = activeTrackId === track.id;
          const actualLessons = track.modules.reduce(
            (sum, m) => sum + m.lessons.length,
            0
          );

          return (
            <div
              key={track.id}
              id={`track-${track.id}`}
              className="py-16 md:py-24 scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            >
              {/* Left Sticky Identity Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className={`font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight tabular-nums leading-none transition-colors duration-300 motion-reduce:transition-none ${
                        isCurrent ? "text-accent" : "text-text"
                      }`}
                    >
                      {track.number}
                    </span>

                    {track.isSignature && (
                      <span className="font-sans text-xs font-semibold text-accent">
                        Signature track
                      </span>
                    )}
                    {track.id === 0 && (
                      <span className="font-sans text-xs font-semibold text-accent">
                        Start here, free
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text leading-tight">
                    {track.name}
                  </h2>

                  <p className="font-sans text-sm font-semibold text-accent">
                    {track.tagline}
                  </p>

                  <p className="text-base text-muted leading-relaxed">
                    {track.description}
                  </p>
                </div>

                {/* Track Telemetry Row */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3.5 border-y border-border font-mono text-xs text-muted tabular-nums">
                  <span>{track.modules.length} modules</span>
                  <span>{actualLessons} lessons</span>
                  <span>~{track.estimatedHours}h</span>
                  {track.prerequisites.length > 0 && (
                    <span>
                      Requires{" "}
                      {track.prerequisites.map((p) => `T${p}`).join(" + ")}
                    </span>
                  )}
                </div>

                {/* Capstone Callout (flat editorial rail, no nested box) */}
                <div className="border-l-2 border-accent pl-4 space-y-1">
                  <div className="font-sans text-sm font-semibold text-text">
                    Build: {track.heroProject.name}
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    {track.heroProject.description}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    href={`/learn/${track.slug}`}
                    className={`group inline-flex items-center justify-center gap-2 min-h-11 px-6 rounded-xl font-sans text-sm font-semibold active:scale-[0.98] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
                      track.id === 0 || isCurrent
                        ? "bg-accent text-white hover:opacity-90"
                        : "border border-border2 bg-bg text-text hover:border-accent hover:text-accent"
                    }`}
                  >
                    <span>
                      {track.id === 0
                        ? "Start Track 0"
                        : `Open ${track.number}`}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Scrollable Module Accordions */}
              <motion.div
                initial={prefersReduced ? false : { y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs text-muted tabular-nums">
                  <span>Syllabus</span>
                  <span>
                    {track.modules.length} modules &middot; {actualLessons}{" "}
                    lessons
                  </span>
                </div>

                <div className="rounded-2xl border border-border overflow-hidden divide-y divide-border bg-bg">
                  {track.modules.map((module, moduleIdx) => (
                    <ModuleAccordion
                      key={module.id}
                      module={module}
                      trackSlug={track.slug}
                      trackColor="var(--accent)"
                      defaultOpen={moduleIdx === 0 && track.id === 0}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
