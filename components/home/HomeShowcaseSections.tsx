"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const AI_ADAPTATION_PILLARS = [
  {
    num: "01",
    title: "Understand mechanics before prompting",
    desc: "Break Merkle trees, corrupt nodes, and stall validator finality yourself so you know how the system behaves before generating code.",
  },
  {
    num: "02",
    title: "Direct AI agents with tight specs",
    desc: "Every lesson packs a copy-ready prompt tuned for Cursor, Claude Code, Antigravity, and Kiro with pre-flight deploy checks.",
  },
  {
    num: "03",
    title: "Catch the bugs agents still ship",
    desc: "AI assistants compile reentrancy, missing nonces, and under-constrained Circom circuits cleanly. Spot-the-bug drills sharpen your review.",
  },
];

const LEARNING_BEATS = [
  {
    num: "01",
    title: "Problem First",
    desc: "Every chapter starts with a concrete engineering failure instead of a dry definition.",
  },
  {
    num: "02",
    title: "Plain Mental Model",
    desc: "Analogies and interactive labs you break with your own hands before reading implementation.",
  },
  {
    num: "03",
    title: "Technical Mechanics",
    desc: "What actually happens across storage slots, signatures, RPC calls, bundlers, and ZK constraints.",
  },
  {
    num: "04",
    title: "Mistakes I Made",
    desc: "First-person post-mortems from shipping ZKredential, ChainCure, Socio3, and erc4337-kit.",
  },
  {
    num: "05",
    title: "AI-Native Shortcut",
    desc: "A scoped prompt for your coding agent paired with exact security checks before deploying.",
  },
  {
    num: "06",
    title: "Checkpoint & Profile Radar",
    desc: "Quick scenario checks flag weak topics automatically on your profile so gaps never compound.",
  },
];

const TOP_MISTAKES = [
  {
    num: "01",
    title: "Thought MetaMask was the blockchain",
    summary: "MetaMask is a key manager. State lives across thousands of nodes.",
    track: "Track 0 · Module 4",
    href: "/mistakes",
  },
  {
    num: "02",
    title: "Stored full proposal text on-chain",
    summary: "Contract writes hit block gas limits. Keep bulky data on IPFS.",
    track: "Track 1 · Module 1",
    href: "/mistakes",
  },
  {
    num: "03",
    title: "Shipped stale ethers v5 code from tutorials",
    summary: "Mismatched provider APIs cost four hours. Always lock versions.",
    track: "Track 2 · Module 1",
    href: "/mistakes",
  },
  {
    num: "04",
    title: "Used SHA-256 inside a Circom circuit",
    summary: "Switched to Poseidon: 30,000+ constraints dropped to 904 (3 min to 0.4s).",
    track: "Track 5 · Module 2",
    href: "/mistakes",
  },
  {
    num: "05",
    title: "Forgot nonces in signature verification",
    summary: "Signed approvals replayed forever without a chain ID and nonce.",
    track: "Track 6 · Module 1",
    href: "/mistakes",
  },
  {
    num: "06",
    title: "Lost three days to ERC-4337 encoding",
    summary: "Broken paymasterAndData fields inspired erc4337-kit to automate checks.",
    track: "Track 4 · Module 1",
    href: "/mistakes",
  },
];

const STACK_LANE_ONE = [
  "Solidity",
  "viem",
  "ERC-4337",
  "Privy",
  "Pimlico",
  "Circom",
  "snarkjs",
];

const STACK_LANE_TWO = [
  "Next.js",
  "The Graph",
  "IPFS",
  "Base",
  "Cursor",
  "Claude Code",
  "Antigravity",
];

export function AIStrategyAndFlowSections() {
  const flowRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [hoveredBeat, setHoveredBeat] = useState<number | null>(null);
  const [scrollBeat, setScrollBeat] = useState(0);

  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ["start 75%", "end 60%"],
  });

  const smoothFlow = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothFlow, "change", (latest) => {
    const idx = Math.min(
      LEARNING_BEATS.length - 1,
      Math.max(0, Math.round(latest * (LEARNING_BEATS.length - 1)))
    );
    setScrollBeat(idx);
  });

  const colZeroY = useTransform(smoothFlow, [0, 1], [16, -12]);
  const colOneY = useTransform(smoothFlow, [0, 1], [44, -24]);
  const colTwoY = useTransform(smoothFlow, [0, 1], [72, -36]);
  const columnTransforms = [colZeroY, colOneY, colTwoY];

  const activeBeat = hoveredBeat ?? scrollBeat;

  return (
    <>
      {/* ── Repositioned: AI-Native Strategy (after Roadmap) ─────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-3"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Who writes boilerplate by hand anymore?
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Today&apos;s developers use AI coding agents from day one. Memorizing syntax templates is obsolete — knowing how to direct, constrain, and audit what your agent ships is the real skill.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AI_ADAPTATION_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.num}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t-2 border-text pt-6 space-y-3"
              >
                <span className="block font-mono text-sm font-semibold text-accent tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-tight text-text leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Repositioned: 6-Beat Parallax Staircase & Timeline ──── */}
      <section
        ref={flowRef}
        className="border-b border-border bg-bg px-4 py-24 sm:px-6 lg:px-8 overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3 max-w-2xl"
            >
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.06]">
                Built around how you actually ship with AI
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Six focused beats per chapter so you gain engineering intuition without drowning in textbook filler.
              </p>
            </motion.div>

            {/* Horizontal Live Beat Timeline */}
            <div className="w-full lg:w-80 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between text-xs font-mono text-muted tabular-nums">
                <span>Chapter loop</span>
                <span>0{activeBeat + 1} / 0{LEARNING_BEATS.length}</span>
              </div>
              <div className="relative h-0.5 w-full bg-border overflow-hidden">
                <motion.div
                  className="h-full bg-accent origin-left"
                  style={{ scaleX: prefersReduced ? 1 : smoothFlow }}
                />
              </div>
              <div className="grid grid-cols-6 gap-1 pt-1">
                {LEARNING_BEATS.map((beat, idx) => (
                  <span
                    key={beat.num}
                    className={`font-mono text-xs text-center tabular-nums transition-colors motion-reduce:transition-none ${
                      idx <= activeBeat ? "font-semibold text-accent" : "text-muted"
                    }`}
                  >
                    {beat.num}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3-Column Differential Scroll-Parallax Staircase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:pb-16">
            {[0, 1, 2].map((colIdx) => {
              const colBeats = LEARNING_BEATS.filter((_, i) => i % 3 === colIdx);
              const staggerTop =
                colIdx === 1 ? "md:mt-10" : colIdx === 2 ? "md:mt-20" : "";

              return (
                <motion.div
                  key={colIdx}
                  style={
                    prefersReduced ? undefined : { y: columnTransforms[colIdx] }
                  }
                  className={`space-y-6 ${staggerTop}`}
                >
                  {colBeats.map((step) => {
                    const globalIdx = LEARNING_BEATS.findIndex(
                      (b) => b.num === step.num
                    );
                    const isActive = globalIdx === activeBeat;

                    return (
                      <motion.article
                        key={step.num}
                        onMouseEnter={() => setHoveredBeat(globalIdx)}
                        onMouseLeave={() => setHoveredBeat(null)}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, y: 24, scale: 0.98 }
                        }
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.5,
                          delay: colIdx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`group relative rounded-2xl border bg-bg p-6 sm:p-7 overflow-hidden transition-colors duration-200 motion-reduce:transition-none ${
                          isActive
                            ? "border-accent/60 bg-bg2/50"
                            : "border-border hover:border-border2"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-0.5 bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none"
                        />

                        <div className="flex items-start justify-between gap-4 mb-4">
                          <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                            {step.num}
                          </span>
                          <span
                            aria-hidden="true"
                            className="font-display text-4xl font-bold tracking-tight tabular-nums text-border2/70 group-hover:text-accent/30 transition-colors motion-reduce:transition-none leading-none select-none"
                          >
                            {step.num}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-semibold tracking-tight text-text mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          {step.desc}
                        </p>
                      </motion.article>
                    );
                  })}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function MistakesStaggerSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      TOP_MISTAKES.length - 1,
      Math.max(0, Math.round(latest * (TOP_MISTAKES.length - 1)))
    );
    setActiveIdx(idx);
  });

  const activeMistake = TOP_MISTAKES[activeIdx] ?? TOP_MISTAKES[0];

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-border bg-bg text-text px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Editorial Rail with Live Scroll Number */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.05]">
              The things nobody tells you
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Woven into every lesson as first-class post-mortems, not hidden footnotes.
            </p>
          </motion.div>

          {/* Giant Scroll-Linked Counter & Progress Line */}
          <div className="hidden lg:block pt-6 border-t border-border space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-6xl font-bold tracking-tight text-accent tabular-nums leading-none">
                {activeMistake.num}
              </span>
              <span className="font-mono text-xs text-muted tabular-nums">
                {activeMistake.track}
              </span>
            </div>
            <div className="h-0.5 w-full bg-bg3 overflow-hidden">
              <motion.div
                className="h-full bg-accent origin-left"
                style={{ scaleX: prefersReduced ? 1 : smoothProgress }}
              />
            </div>
            <p className="text-sm font-semibold text-text leading-snug">
              {activeMistake.title}
            </p>
          </div>

          <div>
            <Link
              href="/mistakes"
              className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-1"
            >
              <span>See all mistakes</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Staggered Post-Mortem List with Vertical Scroll Line */}
        <div className="lg:col-span-8 relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-0.5 bg-border overflow-hidden pointer-events-none"
          >
            <motion.div
              className="w-full h-full bg-accent origin-top"
              style={{ scaleY: prefersReduced ? 1 : smoothProgress }}
            />
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            {TOP_MISTAKES.map((item, idx) => {
              const isFocused = idx === activeIdx;
              return (
                <motion.div
                  key={item.num}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, x: idx % 2 === 0 ? -20 : 20, y: 18 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className={`group relative block py-6 sm:py-7 transition-opacity duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl ${
                      isFocused
                        ? "opacity-100"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    {/* Hover horizontal sweep indicator */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 h-0.5 w-full bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums transition-colors motion-reduce:transition-none ${
                            isFocused ? "text-accent" : "text-muted group-hover:text-accent"
                          }`}
                        >
                          {item.num}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1.5">
                          {item.title}
                        </h3>
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-xs text-muted tabular-nums shrink-0 pl-8 sm:pl-0">
                        <span>{item.track}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity motion-reduce:transition-none" />
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-muted leading-relaxed pl-8 sm:pl-9">
                      {item.summary}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function KineticStackSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
  });

  const laneOneX = useTransform(smoothScroll, [0, 1], [32, -56]);
  const laneTwoX = useTransform(smoothScroll, [0, 1], [-56, 32]);

  return (
    <section
      ref={sectionRef}
      className="border-b border-border bg-bg px-4 py-24 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 max-w-3xl"
        >
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.06]">
            A realistic stack tested across shipped AI workflows
          </h2>
          <p className="text-base text-muted">
            Zero hype tools. Only libraries and AI agents used across live deployments.
          </p>
        </motion.div>

        {/* Counter-Gliding Kinetic Typography Lanes */}
        <div className="space-y-4 py-4">
          <motion.div
            style={prefersReduced ? undefined : { x: laneOneX }}
            className="flex flex-wrap md:flex-nowrap items-baseline gap-x-8 gap-y-3"
          >
            {STACK_LANE_ONE.map((tech, idx) => (
              <motion.span
                key={tech}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text/25 hover:text-text transition-colors duration-200 motion-reduce:transition-none whitespace-nowrap select-none cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { x: laneTwoX }}
            className="flex flex-wrap md:flex-nowrap items-baseline gap-x-8 gap-y-3 md:pl-12"
          >
            {STACK_LANE_TWO.map((tech, idx) => (
              <motion.span
                key={tech}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05 + 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text/25 hover:text-accent transition-colors duration-200 motion-reduce:transition-none whitespace-nowrap select-none cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ClosingCtaStaggerSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "center 65%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);

  return (
    <section ref={containerRef} className="bg-bg px-4 py-28 sm:px-6 lg:px-8">
      <motion.div
        style={prefersReduced ? undefined : { scale, opacity }}
        className="mx-auto max-w-4xl space-y-6"
      >
        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-text leading-[1.04]">
          Start where it actually{" "}
          <span className="text-accent">makes sense.</span>
        </h2>

        <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
          Your first lesson takes 15 minutes. No wallets or setup required before building real judgment.
        </p>

        <div className="pt-2">
          <Link
            href="/learn/track-0"
            className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent px-8 min-h-13 font-sans font-semibold text-base text-white hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span>Start Track 0</span>
            <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
