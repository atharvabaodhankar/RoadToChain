"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tracks } from "@/lib/curriculum";
import HeroSection from "@/components/hero/HeroSection";
import WhyExistsSection from "@/components/why-exists/WhyExistsSection";

const aiAdaptationPillars = [
  {
    num: "01",
    title: "Understand the mechanics before you prompt",
    desc: "Interactive labs let you break Merkle trees, corrupt full nodes, stall 2/3 validator finality, and watch hash links snap — so you understand the system before generating code.",
  },
  {
    num: "02",
    title: "Generate boilerplate with copy-ready agent specs",
    desc: "Skip typing Solidity and wiring hooks by hand. Every chapter includes an AI-Native Shortcut prompt tuned for Cursor, Claude Code, Antigravity, and Kiro with pre-flight deploy checks.",
  },
  {
    num: "03",
    title: "Spot the production bugs agents still write",
    desc: "AI assistants compile bugs cleanly — missing nonces, eth_getLogs polling loops, under-constrained Circom <-- lines. Our Spot-the-Bug labs and quizzes train your review eye.",
  },
];

const learningSteps = [
  {
    num: "01",
    title: "Problem First",
    desc: "Every chapter starts with a concrete engineering failure — not a dictionary definition.",
  },
  {
    num: "02",
    title: "Plain Mental Model",
    desc: "Clear analogies and live objects you manipulate directly before reading any implementation.",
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
    desc: "A scoped prompt for your coding agent paired with exact security checks to run before deploy.",
  },
  {
    num: "06",
    title: "Checkpoint & Profile Radar",
    desc: "Quick scenario checks flag weak topics automatically on your profile so gaps never compound.",
  },
];

const topMistakes = [
  {
    title: "I thought MetaMask was the blockchain",
    desc: "Asked 'is MetaMask down?' when a transaction failed. MetaMask is a key manager — the state lives across thousands of nodes.",
    track: "Track 0 · Module 4",
  },
  {
    title: "Stored full proposal text on-chain",
    desc: "Contract calls got wildly expensive and hit block gas limits. Blockchains verify state; store bulky data off-chain on IPFS.",
    track: "Track 1 · Module 1",
  },
  {
    title: "Let an AI agent ship deprecated ethers v5 code",
    desc: "Spent hours fighting mismatched provider and signer APIs generated from stale training data. Always verify package versions and patterns.",
    track: "Track 2 · Module 1",
  },
  {
    title: "Used SHA-256 inside a Circom circuit",
    desc: "Constraints exploded past 30,000 and proofs took 3 minutes. Switching to Poseidon dropped ZKredential to 904 constraints and 0.4s.",
    track: "Track 5 · Module 2",
  },
  {
    title: "Forgot nonces in signature verification",
    desc: "An off-chain signature worked forever because nothing prevented replay. Always bind domain separators, chain IDs, and nonces.",
    track: "Track 6 · Module 1",
  },
  {
    title: "Lost a hackathon to an ERC-4337 encoding bug",
    desc: "Wrong paymasterAndData gas fields burned 3 days of debugging. Built erc4337-kit afterward so builders ship gasless UX cleanly.",
    track: "Track 4 · Module 1",
  },
];

const stackGroups = [
  {
    category: "Contracts & Cryptography",
    items: "Solidity · Hardhat · OpenZeppelin · Circom · snarkjs",
  },
  {
    category: "Frontend & Account Abstraction",
    items: "Next.js · viem · wagmi · Privy · Pimlico · ERC-4337",
  },
  {
    category: "Indexing, Deployment & Agents",
    items: "The Graph · IPFS + Pinata · Base · Polygon Amoy · Cursor · Claude Code",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-text overflow-x-hidden">
      <HeroSection />

      <WhyExistsSection />

      {/* ── AI-Native Adaptation Strategy ──────────────────────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Who writes boilerplate by hand anymore?
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Modern developers use AI coding agents from day one. Memorizing syntax templates is obsolete — knowing how to direct, constrain, and audit what your agent ships is the real skill.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiAdaptationPillars.map((pillar) => (
              <article
                key={pillar.num}
                className="rounded-2xl border border-border bg-bg p-6 space-y-4"
              >
                <span className="block font-mono text-sm font-semibold text-accent tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="font-sans text-lg font-semibold tracking-tight text-text leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Problem-First Learning Flow ──────────────────────────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Built around how you actually ship with AI
            </h2>
            <p className="text-base text-muted max-w-2xl leading-relaxed">
              Every chapter follows six tight beats so you gain mental models fast without drowning in textbook filler.
            </p>
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            {learningSteps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-5"
              >
                <span className="font-mono text-sm font-semibold text-accent tabular-nums shrink-0 w-10">
                  {step.num}
                </span>
                <div className="space-y-1">
                  <h3 className="font-sans text-base font-semibold text-text">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tracks Overview ──────────────────────────────────────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              8 tracks from shipped production systems
            </h2>
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <span>Full curriculum map</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {tracks.map((track) => (
              <article
                key={track.id}
                className="rounded-2xl border border-border bg-bg p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      Track {track.number}
                    </span>
                    {track.isSignature && (
                      <span className="font-mono text-xs font-semibold text-text">
                        Signature track
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-text">
                    {track.name}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {track.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-muted tabular-nums">
                    {track.moduleCount} modules &middot; {track.lessonCount} lessons &middot; {track.estimatedHours}h
                  </span>
                  <Link
                    href={`/learn/${track.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
                  >
                    <span>Begin</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Architectural Comparison (AI Prompt Target) ─────────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Architecture decides what your AI builds
            </h2>
            <p className="text-base text-muted leading-relaxed max-w-2xl">
              If you prompt an agent without modern account abstraction, it defaults to 2021 MetaMask popups that lose mobile users. Know the target pattern before you generate code.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-bg2 grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="p-6 space-y-4">
              <div className="text-sm font-semibold text-danger">
                Legacy wallet pattern (what agents default to)
              </div>
              <pre className="overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-text">
                <code>{`// Requires MetaMask browser extension
// Fails on mobile webviews
// User must buy native gas first

const provider = new ethers.BrowserProvider(
  window.ethereum
);
const signer = await provider.getSigner();
await contract.connect(signer).vote(proposalId);`}</code>
              </pre>
            </div>

            <div className="p-6 space-y-4">
              <div className="text-sm font-semibold text-success">
                ERC-4337 + embedded signer pattern (what we build)
              </div>
              <pre className="overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-text">
                <code>{`// User signs in with Google -> signer ready
// Gas sponsored via Pimlico Paymaster
// Zero browser extension or seed phrase popups

const { user } = usePrivy();
const userOp = await smartAccount.sendTransaction({
  to: contractAddress,
  data: encodeFunctionData({
    abi, functionName: "vote", args: [proposalId],
  }),
});`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mistakes I Made ──────────────────────────────────────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
                The things nobody tells you
              </h2>
              <p className="text-base text-muted">
                Real failure modes woven into lessons — not hidden in disclaimers.
              </p>
            </div>
            <Link
              href="/mistakes"
              className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-muted hover:text-text transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <span>See all mistakes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topMistakes.map((m) => (
              <article
                key={m.title}
                className="rounded-2xl border border-border bg-bg p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <h3 className="font-sans text-base font-semibold tracking-tight text-text leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {m.desc}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted pt-3 border-t border-border">
                  {m.track}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Production Stack ────────────────────────────────────── */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            A realistic stack built for modern AI workflows
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stackGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-border bg-bg p-6 space-y-2"
              >
                <h3 className="font-sans text-base font-semibold text-text">
                  {group.category}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-muted leading-relaxed">
                  {group.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Footer Section ──────────────────────────────────────── */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Start where it actually makes sense.
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Track 0 takes 15 minutes. No wallets, no setup — build real systems judgment before you send your next prompt.
          </p>
          <div>
            <Link
              href="/learn/track-0"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-7 min-h-12 font-semibold text-sm text-white hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>Begin Track 0</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
