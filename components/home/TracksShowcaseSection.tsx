"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { tracks } from "@/lib/curriculum";

// Smooth S-bend winding road path aligned to 8 alternating stops in 800x1600 space
const WINDING_ROAD_PATH = [
  "M 400 40",
  "C 260 110, 260 170, 400 240",
  "C 540 310, 540 370, 400 440",
  "C 260 510, 260 570, 400 640",
  "C 540 710, 540 770, 400 840",
  "C 260 910, 260 970, 400 1040",
  "C 540 1110, 540 1170, 400 1240",
  "C 260 1310, 260 1390, 400 1480",
  "L 400 1560",
].join(" ");

export default function TracksShowcaseSection() {
  const roadRef = useRef<HTMLDivElement | null>(null);
  const stopRefs = useRef<Array<HTMLLIElement | null>>([]);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: roadRef,
    offset: ["start 70%", "end 75%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      tracks.length - 1,
      Math.max(0, Math.round(latest * (tracks.length - 1)))
    );
    setActiveIndex(idx);
  });

  const jumpToStop = (idx: number) => {
    const el = stopRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section className="relative border-b border-border bg-bg px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Section Header + Quick Milestone Jumper */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block font-sans text-sm font-semibold text-accent">
              Engineering Roadmap
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.03]">
              8 tracks from shipped production systems
            </h2>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Follow the road from first-principles mental models to gasless smart accounts, zero-knowledge proofs, and live security audits.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-4 shrink-0">
            <Link
              href="/curriculum"
              className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-1"
            >
              <span>Explore full curriculum map</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>

            {/* Quick Waypoint Strip */}
            <div
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-bg2 p-1 flex-wrap"
              role="navigation"
              aria-label="Jump to track stop"
            >
              {tracks.map((t, i) => {
                const isReached = i <= activeIndex;
                const isCurrent = i === activeIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => jumpToStop(i)}
                    className={`min-h-8 px-2.5 rounded-lg font-mono text-xs font-semibold tabular-nums active:scale-[0.96] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                      isCurrent
                        ? "bg-accent text-white"
                        : isReached
                          ? "text-text bg-bg hover:bg-bg3"
                          : "text-muted hover:text-text"
                    }`}
                  >
                    {t.number}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Scroll-Drawn Staggered Roadmap */}
        <div ref={roadRef} className="relative pt-4 pb-8">
          {/* Desktop Winding S-Curve Highway SVG */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-0 left-0 right-0 pointer-events-none z-0"
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 800 1600"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Subtle dotted shoulder guide */}
              <path
                d={WINDING_ROAD_PATH}
                stroke="var(--border)"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0.35"
              />
              {/* Resting road spine */}
              <path
                d={WINDING_ROAD_PATH}
                stroke="var(--border2)"
                strokeWidth="2"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
              {/* Live scroll-drawn active road */}
              <motion.path
                d={WINDING_ROAD_PATH}
                stroke="var(--accent)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: prefersReduced ? 1 : pathLength }}
              />
            </svg>
          </div>

          {/* Mobile Vertical Scroll Spine */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-4 w-0.5 bg-border overflow-hidden pointer-events-none"
          >
            <motion.div
              className="w-full h-full bg-accent origin-top"
              style={{ scaleY: prefersReduced ? 1 : smoothProgress }}
            />
          </div>

          {/* 8 Staggered Alternating Stops */}
          <ol className="relative z-10 space-y-10 md:space-y-16">
            {tracks.map((track, idx) => {
              const isLeft = idx % 2 === 0;
              const isReached = idx <= activeIndex;
              const isStart = idx === 0;
              const actualLessons = track.modules.reduce(
                (sum, m) => sum + m.lessons.length,
                0
              );

              return (
                <li
                  key={track.id}
                  ref={(el) => {
                    stopRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 pl-10 md:pl-0"
                >
                  {/* Mobile Node Pin */}
                  <span
                    aria-hidden="true"
                    className={`md:hidden absolute left-[9px] top-8 w-4 h-4 rounded-full border-2 transition-colors motion-reduce:transition-none ${
                      isReached
                        ? "bg-accent border-accent scale-110"
                        : "bg-bg border-border2"
                    }`}
                  />

                  {/* Opposite Giant Milestone Number (Desktop Left when Card is Right, and vice versa) */}
                  <div
                    className={`hidden md:flex md:col-span-5 flex-col justify-center ${
                      isLeft
                        ? "md:order-3 md:items-start md:pl-10 text-left"
                        : "md:order-1 md:items-end md:pr-10 text-right"
                    }`}
                  >
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="space-y-1 select-none"
                    >
                      <span
                        className={`block font-display text-6xl lg:text-7xl font-bold tracking-tight tabular-nums leading-none transition-colors duration-300 motion-reduce:transition-none ${
                          isReached ? "text-text" : "text-border2"
                        }`}
                      >
                        0{idx}
                      </span>
                      <span className="block font-sans text-sm font-semibold text-muted">
                        {track.heroProject.name}
                      </span>
                      <span className="block font-mono text-xs text-muted tabular-nums">
                        {track.modules.length} mod &middot; {actualLessons} lessons &middot; {track.estimatedHours}h
                      </span>
                    </motion.div>
                  </div>

                  {/* Center Waypoint Pin on the Road */}
                  <div className="hidden md:flex md:order-2 md:col-span-2 justify-center items-center">
                    <motion.div
                      animate={
                        prefersReduced
                          ? undefined
                          : { scale: isReached ? 1.15 : 1 }
                      }
                      transition={{ duration: 0.25 }}
                      className={`w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold tabular-nums border-2 transition-colors duration-300 motion-reduce:transition-none ${
                        isReached
                          ? "bg-accent border-accent text-white"
                          : "bg-bg border-border2 text-muted"
                      }`}
                    >
                      {track.number}
                    </motion.div>
                  </div>

                  {/* Track Card */}
                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, x: isLeft ? -32 : 32, y: 12 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`md:col-span-5 ${
                      isLeft ? "md:order-1" : "md:order-3"
                    }`}
                  >
                    <Link
                      href={`/learn/${track.slug}`}
                      className={`group relative block rounded-2xl border p-6 sm:p-7 overflow-hidden transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        track.isSignature
                          ? "border-2 border-accent bg-bg2"
                          : isStart
                            ? "border-border2 bg-bg2/60 hover:border-accent"
                            : "border-border bg-bg hover:border-border2 hover:bg-bg2/50"
                      }`}
                    >
                      {/* Animated top border sheen on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none"
                        style={{ backgroundColor: track.color }}
                      />

                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-xs font-semibold tabular-nums"
                            style={{ color: track.color }}
                          >
                            Track {track.number}
                          </span>
                          {isStart && (
                            <span className="font-sans text-xs font-semibold text-accent">
                              Start here, free
                            </span>
                          )}
                          {track.isSignature && (
                            <span className="font-sans text-xs font-semibold text-accent">
                              Signature track
                            </span>
                          )}
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text leading-snug group-hover:text-accent transition-colors motion-reduce:transition-none">
                            {track.name}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed">
                            {track.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                          <span className="md:hidden font-mono text-xs text-muted tabular-nums">
                            {track.modules.length} mod &middot; {actualLessons} lessons &middot; {track.estimatedHours}h
                          </span>
                          <span className="hidden md:inline font-sans text-xs text-muted truncate">
                            Capstone: {track.heroProject.name}
                          </span>

                          <span className="inline-flex items-center gap-1 font-sans text-sm font-semibold text-text group-hover:text-accent transition-colors motion-reduce:transition-none shrink-0">
                            <span>
                              {isStart ? "Start Track 0" : `Open ${track.number}`}
                            </span>
                            <ArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
