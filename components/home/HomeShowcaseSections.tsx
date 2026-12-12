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

interface StackTool {
  name: string;
  role: string;
  shippedIn: string;
  href: string;
}

interface StackLayer {
  num: string;
  layer: string;
  scope: string;
  tools: StackTool[];
}

const STACK_LAYERS: StackLayer[] = [
  {
    num: "01",
    layer: "Contracts & Gasless Accounts",
    scope: "Base · Smart Wallets · Bundlers",
    tools: [
      {
        name: "Solidity",
        role: "Core on-chain state machines, audited for storage layout and reentrancy before deploy.",
        shippedIn: "Track 1 · ChainCure",
        href: "/learn/track-1",
      },
      {
        name: "ERC-4337",
        role: "Smart account UserOperations enabling session keys, batching, and sponsored gas.",
        shippedIn: "Track 4 · erc4337-kit",
        href: "/learn/track-4",
      },
      {
        name: "Pimlico",
        role: "Paymaster and bundler infrastructure so new users never fund ETH gas first.",
        shippedIn: "Track 4 · Paymasters",
        href: "/learn/track-4",
      },
      {
        name: "Base",
        role: "Low-fee OP Stack L2 rollup used for live consumer transactions and sub-cent state writes.",
        shippedIn: "Track 3 · Socio3",
        href: "/learn/track-3",
      },
    ],
  },
  {
    num: "02",
    layer: "Zero-Knowledge Proofs",
    scope: "Browser Proving · Constraints",
    tools: [
      {
        name: "Circom",
        role: "Arithmetic circuits compiled with Poseidon hashing for 904-constraint proofs.",
        shippedIn: "Track 5 · ZeroLeak",
        href: "/learn/track-5",
      },
      {
        name: "snarkjs",
        role: "Sub-second Groth16 proof generation right inside the user browser with zero server trust.",
        shippedIn: "Track 5 · ProofChain",
        href: "/learn/track-5",
      },
    ],
  },
  {
    num: "03",
    layer: "Client, Keys & Indexing",
    scope: "RPC · Auth · Event Subgraphs",
    tools: [
      {
        name: "viem",
        role: "Type-safe ABI encoding and strict chain client calls without stale provider bugs.",
        shippedIn: "Track 2 · RPC & ABI",
        href: "/learn/track-2",
      },
      {
        name: "Privy",
        role: "Embedded signers tied to email or social login without browser extension popups.",
        shippedIn: "Track 4 · Embedded Auth",
        href: "/learn/track-4",
      },
      {
        name: "Next.js",
        role: "Full-stack app router pairing server metadata reads with reactive wallet actions.",
        shippedIn: "Track 2 · dApp UI",
        href: "/learn/track-2",
      },
      {
        name: "The Graph",
        role: "Indexed GraphQL subgraphs replacing slow eth_getLogs scans in React effects.",
        shippedIn: "Track 3 · Indexing",
        href: "/learn/track-3",
      },
      {
        name: "IPFS",
        role: "Content-addressed pinning for large payloads while only 32-byte hashes sit on-chain.",
        shippedIn: "Track 1 · Storage",
        href: "/learn/track-1",
      },
    ],
  },
  {
    num: "04",
    layer: "AI Coding Agents",
    scope: "Spec Prompts · Security Audits",
    tools: [
      {
        name: "Cursor",
        role: "Multi-file Solidity and viem scaffolding constrained by explicit architecture checklists.",
        shippedIn: "Track 0–7 Shortcuts",
        href: "/learn/track-0",
      },
      {
        name: "Claude Code",
        role: "Terminal agent workflows for Foundry tests, invariants, and deploy verification.",
        shippedIn: "Track 6 · Security",
        href: "/learn/track-6",
      },
      {
        name: "Antigravity",
        role: "End-to-end spec execution, UI verification, and contract-to-frontend integration.",
        shippedIn: "All Capstone Tracks",
        href: "/learn/track-7",
      },
    ],
  },
];

const ALL_STACK_TOOLS = STACK_LAYERS.flatMap((l) => l.tools);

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
      <section className="border-b border-border px-4 py-16 md:py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-10 md:space-y-12">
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
        className="border-b border-border bg-bg px-4 py-16 md:py-24 sm:px-6 lg:px-8 overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl space-y-10 md:space-y-14">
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
              <div className="flex items-center justify-between gap-2 pt-1">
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

          {/* Mobile Sequential 01-06 Beats (no overlapping Y-parallax or column scrambling) */}
          <div className="md:hidden grid grid-cols-1 gap-4">
            {LEARNING_BEATS.map((step, globalIdx) => {
              const isActive = globalIdx === activeBeat;
              return (
                <article
                  key={step.num}
                  className={`rounded-2xl border bg-bg p-5 transition-colors duration-200 motion-reduce:transition-none ${
                    isActive ? "border-accent/60 bg-bg2/50" : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                      {step.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-2xl font-bold tracking-tight tabular-nums text-border2/70 leading-none select-none"
                    >
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-text mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Desktop 3-Column Differential Scroll-Parallax Staircase */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 md:pb-16">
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
      className="relative border-b border-border bg-bg text-text px-4 py-16 md:py-24 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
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
        <div className="lg:col-span-8 relative pl-5 sm:pl-10">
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
                      : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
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
  const [selectedTool, setSelectedTool] = useState<string>("ERC-4337");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const ruleZero = useTransform(smoothScroll, [0.02, 0.32], [0, 1]);
  const ruleOne = useTransform(smoothScroll, [0.18, 0.52], [0, 1]);
  const ruleTwo = useTransform(smoothScroll, [0.36, 0.72], [0, 1]);
  const ruleThree = useTransform(smoothScroll, [0.54, 0.9], [0, 1]);
  const ruleScales = [ruleZero, ruleOne, ruleTwo, ruleThree];

  const activeTool =
    ALL_STACK_TOOLS.find((t) => t.name === selectedTool) ?? ALL_STACK_TOOLS[1];

  return (
    <section
      ref={sectionRef}
      className="border-b border-border bg-bg px-4 py-16 md:py-24 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl space-y-8 md:space-y-12">
        {/* Header + Interactive Spec Status */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3 max-w-2xl"
          >
            <span className="inline-block font-sans text-sm font-semibold text-accent">
              Production Tooling
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.06]">
              A realistic stack tested across shipped AI workflows
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Zero hype tools. Select any layer below to inspect how it fits inside live deployments.
            </p>
          </motion.div>

          <Link
            href={activeTool.href}
            className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-1 shrink-0"
          >
            <span className="font-mono text-xs text-accent tabular-nums">
              {activeTool.shippedIn}
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* 4 Scroll-Drawn Architectural Layers */}
        <div>
          {STACK_LAYERS.map((group, idx) => (
            <motion.div
              key={group.num}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, x: idx % 2 === 0 ? -18 : 18 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative py-5 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-start lg:items-center"
            >
              {/* Scroll-wiped top hairline rule */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-border overflow-hidden"
              >
                <motion.span
                  className="block h-full w-full bg-accent origin-left"
                  style={{ scaleX: prefersReduced ? 1 : ruleScales[idx] }}
                />
              </div>

              {/* Layer Identity */}
              <div className="lg:col-span-4 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                    {group.num}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-text tracking-tight">
                    {group.layer}
                  </h3>
                </div>
                <p className="font-sans text-sm text-muted">
                  {group.scope}
                </p>
              </div>

              {/* Crisp Interactive Tool Buttons (zero clipping on mobile or desktop) */}
              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {group.tools.map((tool) => {
                  const isSelected = selectedTool === tool.name;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() => setSelectedTool(tool.name)}
                      onMouseEnter={() => setSelectedTool(tool.name)}
                      aria-pressed={isSelected}
                      className={`min-h-11 px-4 rounded-xl font-display text-base sm:text-lg font-semibold tracking-tight active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                        isSelected
                          ? "border-2 border-accent bg-bg text-accent"
                          : "border border-border bg-bg2 text-text hover:border-border3 hover:bg-bg"
                      }`}
                    >
                      {tool.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {/* Live Selected Tool Readout */}
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
              <span className="font-display text-xl font-bold text-text shrink-0">
                {activeTool.name}
              </span>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {activeTool.role}
              </p>
            </div>
            <Link
              href={activeTool.href}
              className="group inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent hover:opacity-85 transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg shrink-0"
            >
              <span>Inspect in curriculum</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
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
    <section ref={containerRef} className="bg-bg px-4 py-20 md:py-28 sm:px-6 lg:px-8">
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
