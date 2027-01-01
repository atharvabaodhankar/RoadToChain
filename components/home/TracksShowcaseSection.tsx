"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { tracks, type Track } from "@/lib/curriculum";
import { scrollPageTo } from "./motion";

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

const HEADING = `${tracks.length} tracks, from zero to your own system`;
const INTRO =
  "Take them in order. Each track uses what the one before it taught you, so you never have to guess where to go next.";
const DESTINATION =
  "By the last track you can design a blockchain system yourself, and check the code an AI wrote for it.";

// Height of the strip the road is drawn in, and how far it swings.
const ROAD_ZONE = 64;
const ROAD_SWING = 40;
// The site header is 3.5rem tall; the pinned stage sits right under it.
const HEADER_PX = 56;

function lessonCount(track: Track) {
  return track.modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

function TrackCard({
  track,
  index,
  isCurrent,
  dimmed = false,
  onFocus,
}: {
  track: Track;
  index: number;
  isCurrent: boolean;
  dimmed?: boolean;
  onFocus?: (e: React.FocusEvent<HTMLAnchorElement>) => void;
}) {
  const isStart = index === 0;
  return (
    <Link
      href={`/learn/${track.slug}`}
      onFocus={onFocus}
      style={isCurrent ? { borderColor: track.color } : undefined}
      className={`group relative block overflow-hidden rounded-2xl border p-6 sm:p-7 transition-[opacity,border-color,background-color] duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
        isCurrent ? "bg-bg2" : "border-border bg-bg hover:border-border2 hover:bg-bg2/50"
      } ${dimmed ? "opacity-60 hover:opacity-100 focus-visible:opacity-100" : "opacity-100"}`}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: track.color }}
        className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-x-100 ${
          isCurrent ? "scale-x-100" : "scale-x-0"
        }`}
      />

      <div className="space-y-4">
        {(isStart || track.isSignature) && (
          <span className="block font-sans text-xs font-semibold text-accent">
            {isStart ? "Start here, free" : "Signature track"}
          </span>
        )}

        <div className="space-y-2">
          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text leading-snug">
            {track.name}
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            {TRACK_OUTCOMES[track.slug] ?? track.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="truncate font-sans text-xs text-muted">
            Project: {track.heroProject.name.split(" — ")[0]}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-sans text-sm font-semibold text-text transition-colors group-hover:text-accent motion-reduce:transition-none">
            <span>{isStart ? "Start Track 0" : `Open ${track.number}`}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── Phones, tablets, short windows and reduced motion: a plain list ── */

function StackedRoad() {
  const prefersReduced = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <section className="relative border-b border-border bg-bg px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <span className="inline-block font-sans text-sm font-semibold text-accent">
              The road
            </span>
            <h2 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-text sm:text-5xl lg:text-6xl">
              {HEADING}
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">{INTRO}</p>
          </div>
          <Link
            href="/curriculum"
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-text transition-colors hover:text-accent motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <span>See every lesson</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </div>

        <ol ref={listRef} className="relative mt-10 space-y-6 pl-8 sm:pl-10 md:mt-14 md:space-y-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2.5 top-2 w-1 overflow-hidden rounded-full bg-border"
          >
            <motion.span
              className="block h-full w-full origin-top bg-accent"
              style={{ scaleY: prefersReduced ? 1 : scrollYProgress }}
            />
          </span>

          {tracks.map((track, idx) => (
            <li
              key={track.id}
              className="rtc-rise relative grid grid-cols-1 items-center gap-3 md:grid-cols-[11rem_1fr] md:gap-8"
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: track.color }}
                className="absolute -left-[1.6rem] top-8 h-3.5 w-3.5 rounded-full border-2 border-bg sm:-left-[2.1rem]"
              />
              <div className="flex items-baseline gap-3 md:block md:space-y-2">
                <span
                  aria-hidden="true"
                  style={{ color: track.color }}
                  className="font-display text-4xl font-bold leading-none tracking-tight tabular-nums md:block md:text-7xl"
                >
                  {track.number}
                </span>
                <p className="font-mono text-xs tabular-nums text-muted">
                  {lessonCount(track)} lessons &middot; about {track.estimatedHours} hours
                </p>
              </div>
              <TrackCard track={track} index={idx} isCurrent={false} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Wide screens: the road runs sideways while the page is pinned ── */

interface RoadMetrics {
  travel: number;
  trackWidth: number;
  stageWidth: number;
  roadTop: number;
  nodes: number[]; // start, one per track, destination
  path: string;
}

function buildPath(nodes: number[]) {
  const mid = ROAD_ZONE / 2;
  let d = `M ${nodes[0]} ${mid}`;
  for (let i = 1; i < nodes.length; i++) {
    const cx = (nodes[i - 1] + nodes[i]) / 2;
    const cy = mid + (i % 2 === 1 ? -ROAD_SWING : ROAD_SWING);
    d += ` Q ${cx} ${cy} ${nodes[i]} ${mid}`;
  }
  return d;
}

function RoadPanel({
  track,
  index,
  x,
  nodeX,
  stageWidth,
  state,
  nodeRef,
  onCardFocus,
}: {
  track: Track;
  index: number;
  x: MotionValue<number>;
  nodeX: number | null;
  stageWidth: number;
  state: "current" | "passed" | "ahead";
  nodeRef: (el: HTMLSpanElement | null) => void;
  onCardFocus: (e: React.FocusEvent<HTMLAnchorElement>) => void;
}) {
  // The big number trails a little behind its card, which gives the row depth.
  const drift = useTransform(x, (v) => {
    if (nodeX === null) return 0;
    const fromRest = nodeX + v - stageWidth * 0.3;
    return Math.max(-90, Math.min(90, fromRest * 0.14));
  });
  const isCurrent = state === "current";

  return (
    <li className="mr-[var(--gap)] flex w-[var(--pw)] shrink-0 flex-col">
      <div className="flex h-[var(--top)] flex-col justify-end pb-3">
        <motion.div style={{ x: drift }} className="select-none">
          <span
            aria-hidden="true"
            style={isCurrent ? { color: track.color } : undefined}
            className={`block font-display font-bold leading-[0.82] tracking-tighter tabular-nums text-[length:var(--num)] transition-colors duration-500 motion-reduce:transition-none ${
              isCurrent ? "" : state === "passed" ? "text-text" : "text-border2"
            }`}
          >
            {track.number}
          </span>
          <p className="mt-3 font-mono text-xs tabular-nums text-muted">
            {lessonCount(track)} lessons &middot; about {track.estimatedHours} hours
          </p>
        </motion.div>
      </div>

      <div className="relative" style={{ height: ROAD_ZONE }}>
        <span
          ref={nodeRef}
          aria-hidden="true"
          style={state !== "ahead" ? { backgroundColor: track.color, borderColor: track.color } : undefined}
          className={`absolute left-0 top-1/2 z-10 h-4 w-4 -translate-y-1/2 rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
            state === "ahead" ? "border-border2 bg-bg" : ""
          } ${isCurrent ? "shadow-[0_0_0_6px_color-mix(in_srgb,var(--accent)_18%,transparent)]" : ""}`}
        />
      </div>

      <TrackCard
        track={track}
        index={index}
        isCurrent={isCurrent}
        dimmed={!isCurrent}
        onFocus={onCardFocus}
      />
    </li>
  );
}

function PinnedRoad() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const beaconRef = useRef<SVGCircleElement>(null);
  const nodeProgress = useRef<number[]>([]);
  const travelRef = useRef(0);

  const [metrics, setMetrics] = useState<RoadMetrics | null>(null);
  const [reached, setReached] = useState(0); // how many track nodes the tip has passed
  const [atEnd, setAtEnd] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: [`start ${HEADER_PX}px`, "end end"],
  });
  const x = useTransform(scrollYProgress, (p) => -p * travelRef.current);

  // Measure the row once it is laid out, and again whenever it changes size.
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const measure = () => {
      const trackRect = track.getBoundingClientRect();
      const nodes: number[] = [];
      let roadTop = 0;
      for (const el of nodeRefs.current) {
        if (!el) return;
        const r = el.getBoundingClientRect();
        nodes.push(Math.round(r.left - trackRect.left + r.width / 2));
        roadTop = r.top - trackRect.top + r.height / 2 - ROAD_ZONE / 2;
      }
      if (nodes.length !== tracks.length + 2) return;
      const trackWidth = track.offsetWidth;
      const stageWidth = stage.clientWidth;
      const next: RoadMetrics = {
        travel: Math.max(0, trackWidth - stageWidth),
        trackWidth,
        stageWidth,
        roadTop: Math.round(roadTop),
        nodes,
        path: buildPath(nodes),
      };
      travelRef.current = next.travel;
      setMetrics((prev) =>
        prev &&
        prev.travel === next.travel &&
        prev.stageWidth === next.stageWidth &&
        prev.roadTop === next.roadTop &&
        prev.path === next.path
          ? prev
          : next
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(stage);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, []);

  const update = useCallback(
    (progress: number) => {
      const path = pathRef.current;
      if (!path || !metrics) return;
      const p = Math.max(0, Math.min(1, progress));
      const total = path.getTotalLength();
      const tip = path.getPointAtLength(p * total);
      const beacon = beaconRef.current;
      if (beacon) {
        beacon.setAttribute("cx", String(tip.x));
        beacon.setAttribute("cy", String(tip.y));
      }
      // A track becomes the current one a little before the tip reaches its
      // node, so the highlighted card is the one in the middle of the screen.
      const n = metrics.nodes;
      let count = 0;
      for (let i = 1; i <= tracks.length; i++) {
        if (tip.x >= n[i] - (n[i] - n[i - 1]) * 0.45) count = i;
      }
      setReached((prev) => (prev === count ? prev : count));
      const last = n.length - 1;
      const end = tip.x >= n[last] - (n[last] - n[last - 1]) * 0.4;
      setAtEnd((prev) => (prev === end ? prev : end));
    },
    [metrics]
  );

  // Work out how far along the road each node sits, so a jump lands exactly on it.
  useEffect(() => {
    const path = pathRef.current;
    if (!path || !metrics) return;
    const total = path.getTotalLength();
    nodeProgress.current = metrics.nodes.map((nx) => {
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 24; i++) {
        const midLen = (lo + hi) / 2;
        if (path.getPointAtLength(midLen).x < nx) lo = midLen;
        else hi = midLen;
      }
      return total > 0 ? hi / total : 0;
    });
    x.set(-scrollYProgress.get() * metrics.travel);
    update(scrollYProgress.get());
  }, [metrics, scrollYProgress, update, x]);

  useMotionValueEvent(scrollYProgress, "change", update);

  const jumpToNode = useCallback(
    (nodeIndex: number) => {
      const section = sectionRef.current;
      if (!section || !metrics) return;
      const p = Math.min(1, (nodeProgress.current[nodeIndex] ?? 0) + 0.004);
      const top = section.getBoundingClientRect().top + window.scrollY - HEADER_PX;
      scrollPageTo(top + p * metrics.travel);
    },
    [metrics]
  );

  // Tabbing to a card that is off to the side brings it into view.
  const focusHandler = (idx: number) => (e: React.FocusEvent<HTMLAnchorElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const r = e.currentTarget.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    if (r.left < s.left + 8 || r.right > s.right - 8) jumpToNode(idx + 1);
  };

  const currentIndex = Math.max(0, Math.min(tracks.length - 1, reached - 1));
  const currentTrack = tracks[currentIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="The road: all tracks in order"
      className="relative border-b border-border bg-bg"
      style={{
        height: `calc(100svh - ${HEADER_PX}px + ${metrics?.travel ?? 0}px)`,
        ["--pw" as string]: "clamp(340px, 34vw, 520px)",
        ["--gap" as string]: "clamp(48px, 6vw, 112px)",
        ["--top" as string]: "clamp(128px, 27svh, 300px)",
        ["--num" as string]: "clamp(5.5rem, 21svh, 14rem)",
      }}
    >
      <div
        ref={stageRef}
        className="sticky flex flex-col overflow-clip"
        style={{ top: HEADER_PX, height: `calc(100svh - ${HEADER_PX}px)` }}
      >
        {/* Where you are on the road, and a way to jump */}
        <div className="relative z-20 shrink-0 border-b border-border bg-bg">
          <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <p className="flex min-w-0 items-baseline gap-3">
              <span className="font-sans text-sm font-semibold text-accent">The road</span>
              <span className="truncate font-sans text-sm font-semibold text-text">
                {atEnd ? "Your own system" : currentTrack.name}
              </span>
            </p>
            <div
              role="navigation"
              aria-label="Jump to track"
              className="flex shrink-0 items-center gap-1"
            >
              {tracks.map((t, i) => {
                const isCurrent = !atEnd && i === currentIndex;
                const isPassed = i < reached;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => jumpToNode(i + 1)}
                    aria-label={`Jump to ${t.number}: ${t.name}`}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`min-h-8 cursor-pointer rounded-lg px-2.5 font-mono text-xs font-semibold tabular-nums transition-colors active:scale-[0.96] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isCurrent
                        ? "bg-accent text-white"
                        : isPassed
                          ? "bg-bg3 text-text hover:bg-bg4"
                          : "text-muted hover:bg-bg2 hover:text-text"
                    }`}
                  >
                    {t.number}
                  </button>
                );
              })}
            </div>
          </div>
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px block h-0.5 origin-left bg-accent"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        <div className="flex min-h-0 flex-1 items-center">
          <motion.ol
            ref={trackRef}
            style={{ x }}
            className="relative flex w-max items-start pl-[max(1.5rem,calc((100vw-72rem)/2+2rem))] will-change-transform"
          >
            {/* The road itself */}
            {metrics && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-0 overflow-visible"
                style={{ top: metrics.roadTop }}
                width={metrics.trackWidth}
                height={ROAD_ZONE}
                viewBox={`0 0 ${metrics.trackWidth} ${ROAD_ZONE}`}
                fill="none"
              >
                <path
                  d={metrics.path}
                  stroke="var(--border)"
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <motion.path
                  ref={pathRef}
                  d={metrics.path}
                  stroke="var(--accent)"
                  strokeWidth={3}
                  strokeLinecap="round"
                  style={{ pathLength: scrollYProgress }}
                />
                <circle
                  ref={beaconRef}
                  cx={metrics.nodes[0]}
                  cy={ROAD_ZONE / 2}
                  r={7}
                  fill="var(--bg)"
                  stroke="var(--accent)"
                  strokeWidth={3}
                />
              </svg>
            )}

            {/* Opening panel: the heading slides away as the road begins */}
            <li className="mr-[var(--gap)] flex w-[min(46vw,640px)] shrink-0 flex-col">
              <div className="flex h-[var(--top)] flex-col justify-end pb-3">
                <h2 className="font-display font-bold leading-[1.02] tracking-tight text-text text-[length:clamp(2rem,6.4svh,3.75rem)]">
                  {HEADING}
                </h2>
              </div>
              <div className="relative" style={{ height: ROAD_ZONE }}>
                <span
                  ref={(el) => {
                    nodeRefs.current[0] = el;
                  }}
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 z-10 h-3 w-3 -translate-y-1/2 rounded-full bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-6 top-1/2 -translate-y-[160%] font-mono text-xs font-semibold text-muted"
                >
                  Start
                </span>
              </div>
              <div className="max-w-md space-y-5">
                <p className="text-base leading-relaxed text-muted">{INTRO}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href="/curriculum"
                    className="group inline-flex items-center gap-2 rounded font-sans text-sm font-semibold text-text transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>See every lesson</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    Keep scrolling &rarr;
                  </span>
                </div>
              </div>
            </li>

            {tracks.map((track, idx) => (
              <RoadPanel
                key={track.id}
                track={track}
                index={idx}
                x={x}
                nodeX={metrics ? metrics.nodes[idx + 1] : null}
                stageWidth={metrics?.stageWidth ?? 0}
                state={
                  !atEnd && idx === currentIndex
                    ? "current"
                    : idx < reached
                      ? "passed"
                      : "ahead"
                }
                nodeRef={(el) => {
                  nodeRefs.current[idx + 1] = el;
                }}
                onCardFocus={focusHandler(idx)}
              />
            ))}

            {/* Destination */}
            <li className="flex w-[max(var(--pw),56vw)] shrink-0 flex-col pr-[max(1.5rem,6vw)]">
              <div className="flex h-[var(--top)] flex-col justify-end pb-3">
                <p className="mb-2 font-mono text-xs font-semibold text-accent">Destination</p>
                <p
                  className={`font-display font-bold leading-[1.02] tracking-tight text-[length:clamp(2.25rem,8svh,5rem)] transition-colors duration-500 ${
                    atEnd ? "text-text" : "text-border2"
                  }`}
                >
                  Your own system
                </p>
              </div>
              <div className="relative" style={{ height: ROAD_ZONE }}>
                <span
                  ref={(el) => {
                    nodeRefs.current[tracks.length + 1] = el;
                  }}
                  aria-hidden="true"
                  className={`absolute left-0 top-1/2 z-10 h-5 w-5 -translate-y-1/2 rounded-full border-2 transition-colors duration-300 ${
                    atEnd ? "border-accent bg-accent" : "border-border2 bg-bg"
                  }`}
                />
              </div>
              <div className="max-w-md space-y-5">
                <p className="text-base leading-relaxed text-muted">{DESTINATION}</p>
                <Link
                  href={`/learn/${tracks[0].slug}`}
                  onFocus={(e) => {
                    const stage = stageRef.current;
                    if (!stage) return;
                    if (e.currentTarget.getBoundingClientRect().right > stage.getBoundingClientRect().right) {
                      jumpToNode(tracks.length + 1);
                    }
                  }}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-sans text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <span>Start at Track 0</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </li>
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

export default function TracksShowcaseSection() {
  const prefersReduced = useReducedMotion();
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const decide = () =>
      setPinned(!prefersReduced && window.innerWidth >= 1024 && window.innerHeight >= 600);
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, [prefersReduced]);

  return pinned ? <PinnedRoad /> : <StackedRoad />;
}
