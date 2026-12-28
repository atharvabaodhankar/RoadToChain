"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

// Landing-page wording: what a learner can do after each track, in plain words.
const TRACK_OUTCOMES: Record<string, string> = {
  "track-0":
    "Explain what a blockchain is, what a wallet really holds, and why every transaction costs a fee. You start with no crypto knowledge at all.",
  "track-1":
    "Read a smart contract, which is a program that lives on a blockchain, and say what it does. Then find the common mistakes when AI writes one.",
  "track-2":
    "Build a voting website that talks to a blockchain. When it gets slow, find out why and fix it.",
  "track-3":
    "Decide what belongs on a blockchain and what belongs in an ordinary database. You'll take real apps apart to see how they chose.",
  "track-4":
    "Let people sign in with Google or email and use your app without buying crypto first. You'll learn how an app can pay its users' fees.",
  "track-5":
    "Let someone prove a fact, such as holding a degree, without showing the private details behind it. Learn when that's worth the effort.",
  "track-6":
    "Find the ways attackers take money from an app, and close them before launch. Then keep the app running when something breaks.",
  "track-7":
    "Learn from famous failures, review code for hidden bugs, and design a blockchain system of your own.",
};

interface MeasuredStop {
  pinX: number;
  pinY: number;
  cardX: number;
  isLeft: boolean;
}

interface RoadGeometry {
  width: number;
  height: number;
  mainPath: string;
  startPoint: { x: number; y: number };
  endPoint: { x: number; y: number };
  stops: MeasuredStop[];
}

// Measures layout box coordinates ignoring CSS transforms (framer-motion / translate)
function getOffsetRelativeTo(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== ancestor) {
    left += cur.offsetLeft;
    top += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return {
    left,
    top,
    width: el.offsetWidth,
    height: el.offsetHeight,
  };
}

function buildRoadGeometry(
  width: number,
  height: number,
  stops: MeasuredStop[]
): RoadGeometry | null {
  if (width <= 0 || height <= 0 || stops.length === 0) return null;

  const centerX = width / 2;
  const first = stops[0];
  const last = stops[stops.length - 1];

  const startPoint = {
    x: centerX,
    y: Math.max(28, first.pinY - 72),
  };
  const endPoint = {
    x: centerX,
    y: Math.min(height - 36, last.pinY + 72),
  };

  const segments: string[] = [
    `M ${startPoint.x.toFixed(1)} ${startPoint.y.toFixed(1)}`,
  ];

  const leadMidY = (startPoint.y + first.pinY) / 2;
  segments.push(
    `C ${startPoint.x.toFixed(1)} ${leadMidY.toFixed(1)}, ${first.pinX.toFixed(1)} ${leadMidY.toFixed(1)}, ${first.pinX.toFixed(1)} ${first.pinY.toFixed(1)}`
  );

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    const midY = (a.pinY + b.pinY) / 2;
    segments.push(
      `C ${a.pinX.toFixed(1)} ${midY.toFixed(1)}, ${b.pinX.toFixed(1)} ${midY.toFixed(1)}, ${b.pinX.toFixed(1)} ${b.pinY.toFixed(1)}`
    );
  }

  const tailMidY = (last.pinY + endPoint.y) / 2;
  segments.push(
    `C ${last.pinX.toFixed(1)} ${tailMidY.toFixed(1)}, ${endPoint.x.toFixed(1)} ${tailMidY.toFixed(1)}, ${endPoint.x.toFixed(1)} ${endPoint.y.toFixed(1)}`
  );

  return {
    width,
    height,
    mainPath: segments.join(" "),
    startPoint,
    endPoint,
    stops,
  };
}

export default function TracksShowcaseSection() {
  const roadRef = useRef<HTMLDivElement | null>(null);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const beaconRef = useRef<SVGCircleElement | null>(null);
  const stopRefs = useRef<Array<HTMLLIElement | null>>([]);
  const pinRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [geometry, setGeometry] = useState<RoadGeometry | null>(null);

  const { scrollYProgress } = useScroll({
    target: roadRef,
    offset: ["start 65%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.0005,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  const measureRoad = useCallback(() => {
    const container = roadRef.current;
    if (!container) return;

    // Matches Tailwind md: breakpoint (768px) where desktop pins become visible
    const width = container.offsetWidth;
    const height = container.offsetHeight;
    if (width < 768) {
      setGeometry(null);
      return;
    }

    const measuredStops: MeasuredStop[] = [];
    for (let i = 0; i < tracks.length; i++) {
      const pinEl = pinRefs.current[i];
      const cardEl = cardRefs.current[i];
      if (!pinEl || !cardEl) return;

      const pinBox = getOffsetRelativeTo(pinEl, container);
      const cardBox = getOffsetRelativeTo(cardEl, container);
      const isLeft = i % 2 === 0;

      measuredStops.push({
        pinX: pinBox.left + pinBox.width / 2,
        pinY: pinBox.top + pinBox.height / 2,
        cardX: isLeft ? cardBox.left + cardBox.width : cardBox.left,
        isLeft,
      });
    }

    setGeometry(buildRoadGeometry(width, height, measuredStops));
  }, []);

  useEffect(() => {
    measureRoad();
    const container = roadRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      measureRoad();
    });
    observer.observe(container);
    window.addEventListener("resize", measureRoad);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureRoad);
    };
  }, [measureRoad]);

  // Move beacon directly via SVG attribute ref; update React state only when active stop changes
  const updateProgress = useCallback(
    (progress: number) => {
      const clamped = Math.min(1, Math.max(0, progress));
      const pathEl = activePathRef.current;

      if (pathEl && geometry) {
        const total = pathEl.getTotalLength();
        if (total > 0) {
          const pt = pathEl.getPointAtLength(total * clamped);
          beaconRef.current?.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
          );

          let nearestIdx = 0;
          let minDist = Infinity;
          for (let i = 0; i < geometry.stops.length; i++) {
            const d = Math.abs(geometry.stops[i].pinY - pt.y);
            if (d < minDist) {
              minDist = d;
              nearestIdx = i;
            }
          }
          setActiveIndex((prev) => (prev === nearestIdx ? prev : nearestIdx));
          return;
        }
      }

      const fallbackIdx = Math.min(
        tracks.length - 1,
        Math.max(0, Math.round(clamped * (tracks.length - 1)))
      );
      setActiveIndex((prev) => (prev === fallbackIdx ? prev : fallbackIdx));
    },
    [geometry]
  );

  useEffect(() => {
    updateProgress(prefersReduced ? 1 : smoothProgress.get());
  }, [geometry, prefersReduced, smoothProgress, updateProgress]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    updateProgress(prefersReduced ? 1 : latest);
  });

  const jumpToStop = (idx: number) => {
    const el = stopRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "center",
    });
  };

  const activeTrack = tracks[activeIndex] ?? tracks[0];
  const isEndReached = activeIndex === tracks.length - 1;

  return (
    <section className="relative border-b border-border bg-bg px-4 py-16 md:py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8 md:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block font-sans text-sm font-semibold text-accent">
              The road
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.03]">
              {tracks.length} tracks, from zero to your own system
            </h2>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Take them in order. Each track uses what the one before it taught you, so you never have to guess where to go next.
            </p>
          </div>

          <Link
            href="/curriculum"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-1 shrink-0"
          >
            <span>See every lesson</span>
            <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Sticky Track Switcher */}
        <div className="sticky top-16 md:top-20 z-30 flex justify-center pointer-events-none">
          <div
            className="pointer-events-auto w-full sm:w-auto max-w-full inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 rounded-2xl border border-border bg-bg px-3 py-2"
            role="navigation"
            aria-label="Jump to track"
          >
            <span className="font-sans text-xs font-semibold text-text max-w-full sm:max-w-44 truncate sm:pl-1">
              {activeTrack.name}
            </span>

            <div className="flex flex-wrap items-center justify-center gap-1">
              {tracks.map((t, i) => {
                const isReached = i <= activeIndex;
                const isCurrent = i === activeIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => jumpToStop(i)}
                    aria-label={`Jump to ${t.number}: ${t.name}`}
                    className={`min-h-8 px-2 sm:px-2.5 rounded-lg font-mono text-xs font-semibold tabular-nums active:scale-[0.96] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                      isCurrent
                        ? "bg-accent text-white"
                        : isReached
                          ? "bg-bg3 text-text hover:bg-bg4"
                          : "text-muted hover:text-text hover:bg-bg2"
                    }`}
                  >
                    {t.number}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll-Drawn Road */}
        <div ref={roadRef} className="relative pt-6 pb-6 md:pt-16 md:pb-16">
          {geometry && (
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 pointer-events-none z-0"
            >
              <svg
                width={geometry.width}
                height={geometry.height}
                viewBox={`0 0 ${geometry.width} ${geometry.height}`}
                fill="none"
              >
                <text
                  x={geometry.startPoint.x}
                  y={geometry.startPoint.y - 18}
                  textAnchor="middle"
                  fontSize={12}
                  className="fill-muted font-sans font-semibold"
                >
                  Start
                </text>

                {/* Branch lines connecting track nodes to cards */}
                {geometry.stops.map((stop, idx) => {
                  const isReached = idx <= activeIndex;
                  return (
                    <g key={tracks[idx].id}>
                      <line
                        x1={stop.pinX}
                        y1={stop.pinY}
                        x2={stop.cardX}
                        y2={stop.pinY}
                        stroke={isReached ? "var(--accent)" : "var(--border)"}
                        strokeWidth={isReached ? 2 : 1.5}
                      />
                      <circle
                        cx={stop.cardX}
                        cy={stop.pinY}
                        r={3.5}
                        fill={isReached ? "var(--accent)" : "var(--bg)"}
                        stroke={isReached ? "var(--accent)" : "var(--border2)"}
                        strokeWidth={1.5}
                      />
                    </g>
                  );
                })}

                {/* Resting 4px track line */}
                <path
                  d={geometry.mainPath}
                  stroke="var(--border)"
                  strokeWidth={4}
                  strokeLinecap="round"
                />

                {/* Active scroll-drawn 4px purple fill */}
                <motion.path
                  ref={activePathRef}
                  d={geometry.mainPath}
                  stroke="var(--accent)"
                  strokeWidth={4}
                  strokeLinecap="round"
                  style={{ pathLength: prefersReduced ? 1 : pathLength }}
                />

                {/* Start dot */}
                <circle
                  cx={geometry.startPoint.x}
                  cy={geometry.startPoint.y}
                  r={4.5}
                  fill="var(--accent)"
                />

                {/* Destination terminal */}
                <g transform={`translate(${geometry.endPoint.x}, ${geometry.endPoint.y})`}>
                  <circle
                    r={5}
                    fill={isEndReached ? "var(--accent)" : "var(--bg)"}
                    stroke={isEndReached ? "var(--accent)" : "var(--border2)"}
                    strokeWidth={2}
                  />
                  <text
                    x={0}
                    y={24}
                    textAnchor="middle"
                    fontSize={12}
                    className={`font-sans font-semibold ${
                      isEndReached ? "fill-accent" : "fill-muted"
                    }`}
                  >
                    Your own system
                  </text>
                </g>

                {/* Live tip beacon moved strictly via ref */}
                {!prefersReduced && (
                  <circle
                    ref={beaconRef}
                    cx={0}
                    cy={0}
                    r={6}
                    fill="var(--bg)"
                    stroke="var(--accent)"
                    strokeWidth={2.5}
                  />
                )}
              </svg>
            </div>
          )}

          {/* Mobile Vertical Track Line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-3 w-1 rounded-full bg-border overflow-hidden pointer-events-none"
          >
            <motion.div
              className="w-full h-full bg-accent origin-top"
              style={{ scaleY: prefersReduced ? 1 : smoothProgress }}
            />
          </div>

          {/* 8 Staggered Track Stops */}
          <ol className="relative z-10 space-y-6 md:space-y-20">
            {tracks.map((track, idx) => {
              const isLeft = idx % 2 === 0;
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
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
                  className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-6 pl-8 sm:pl-10 md:pl-0"
                >
                  {/* Mobile 16px Node */}
                  <span
                    aria-hidden="true"
                    className={`md:hidden absolute left-1.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 transition-colors motion-reduce:transition-none ${
                      isCurrent
                        ? "bg-accent border-bg ring-2 ring-accent"
                        : isReached
                          ? "bg-accent border-accent"
                          : "bg-bg border-border2"
                    }`}
                  />

                  {/* Opposite Giant Milepost (T0-T7) */}
                  <div
                    className={`hidden md:flex md:col-span-5 flex-col justify-center ${
                      isLeft
                        ? "md:order-3 md:items-start md:pl-10 text-left"
                        : "md:order-1 md:items-end md:pr-10 text-right"
                    }`}
                  >
                    <motion.div
                      initial={prefersReduced ? false : { y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="space-y-2 select-none"
                    >
                      <span
                        aria-hidden="true"
                        className={`block font-display text-7xl lg:text-8xl font-bold tracking-tight tabular-nums leading-none transition-colors duration-300 motion-reduce:transition-none ${
                          isCurrent
                            ? "text-accent"
                            : isReached
                              ? "text-text"
                              : "text-border2"
                        }`}
                      >
                        {track.number}
                      </span>

                      <p className="font-mono text-xs text-muted tabular-nums">
                        {actualLessons} lessons &middot; about {track.estimatedHours} hours
                      </p>
                    </motion.div>
                  </div>

                  {/* Center 16px Road Node */}
                  <div className="hidden md:flex md:order-2 md:col-span-2 justify-center items-center">
                    <div
                      ref={(el) => {
                        pinRefs.current[idx] = el;
                      }}
                      className={`w-4 h-4 rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none ${
                        isLeft ? "md:ml-10" : "md:mr-10"
                      } ${
                        isCurrent
                          ? "bg-accent border-bg ring-4 ring-accent/25"
                          : isReached
                            ? "bg-accent border-accent"
                            : "bg-bg border-border2"
                      }`}
                    />
                  </div>

                  {/* Track Card (animates opacity and y only so layout box stays fixed) */}
                  <motion.div
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    initial={prefersReduced ? false : { y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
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
                          ? isCurrent
                            ? "border-2 border-accent bg-bg2"
                            : "border-2 border-accent/70 bg-bg2 hover:border-accent"
                          : isCurrent
                            ? "border-2 border-accent bg-bg"
                            : isStart
                              ? "border-border2 bg-bg2/60 hover:border-accent"
                              : "border-border bg-bg hover:border-border2 hover:bg-bg2/50"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none"
                      />

                      <div className={track.isSignature ? "space-y-5 py-2" : "space-y-4"}>
                        <div className={`items-center justify-between gap-2 ${isStart || track.isSignature ? "flex" : "flex md:hidden"}`}>
                          <span className="md:hidden font-mono text-xs font-semibold text-accent tabular-nums">
                            {track.number}
                          </span>
                          {(isStart || track.isSignature) && (
                            <span className="font-sans text-xs font-semibold text-accent">
                              {isStart ? "Start here, free" : "Signature track"}
                            </span>
                          )}
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text leading-snug group-hover:text-accent transition-colors motion-reduce:transition-none">
                            {track.name}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed">
                            {TRACK_OUTCOMES[track.slug] ?? track.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                          <span className="md:hidden font-mono text-xs text-muted tabular-nums">
                            {actualLessons} lessons &middot; {track.estimatedHours} hours
                          </span>
                          <span className="hidden md:inline font-sans text-xs text-muted truncate">
                            Project: {track.heroProject.name.split(" — ")[0]}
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
