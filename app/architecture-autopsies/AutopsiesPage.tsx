"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AutopsyBlueprintBanner } from "@/components/ui/TabAmbientEffect";


interface Autopsy {
  id: string;
  name: string;
  tagline: string;
  goal: string;
  prototype: string;
  pain: string;
  fixes: string[];
  lessons: string;
  color: string;
  badge: string;
  trackId: string;
  githubUrl: string;
}

const autopsies: Autopsy[] = [
  {
    id: "chainelect",
    name: "ChainElect",
    tagline: "The Naive Voting System Gas Collapse",
    goal: "Build a decentralized voting platform where election logs are immutably verified.",
    prototype: "React client calling Solidity contract functions directly via MetaMask, storing all voter addresses in a dynamic on-chain array.",
    pain: "As voter count scaled to 714, the gas cost of iterating the array to count votes exceeded the Block Gas Limit. Transactions began to revert automatically, and public RPC node endpoints rate-limited the API keys.",
    fixes: [
      "Refactored storage array iteration into O(1) Solidity mapping lookups",
      "Packed storage variables (uint8, address, bool) in slots to save gas",
      "Delegated vote counting off-chain via indexer event logs"
    ],
    lessons: "Solidity contract storage is a consensus notary, not a database. Never loop over unbounded dynamic arrays on-chain.",
    color: "#3b82f6", // blue
    badge: "Solidity Limits",
    trackId: "0",
    githubUrl: "https://github.com/atharvabaodhankar/ChainElect"
  },
  {
    id: "proofchain",
    name: "ProofChain",
    tagline: "The Leaked API Key Security Failure",
    goal: "Immutably verify document integrity and ownership.",
    prototype: "Client-side uploads directly to Pinata and smart contracts using secret keys hardcoded in frontend React code.",
    pain: "Anyone inspecting the browser bundle or dev tools network tab could copy-paste the private IPFS API keys, causing immediate storage exhaustion attacks.",
    fixes: [
      "Created a secure Node.js Express API gateway proxy layer",
      "Moved all private API keys to server-side .env configurations",
      "Compressed document payloads before pinning to reduce IPFS costs"
    ],
    lessons: "Client-side JS is a public document. Never store secret credentials, credentials proxies, or private keys in the browser.",
    color: "#f59e0b", // amber
    badge: "Gateway Design",
    trackId: "3",
    githubUrl: "https://github.com/atharvabaodhankar/ProofChain"
  },
  {
    id: "socio3v1",
    name: "Socio3 V1",
    tagline: "The Direct RPC Query Freeze",
    goal: "Deploy a decentralized social media platform with post feeds.",
    prototype: "React frontend calling getAllPosts() on the smart contract directly via a standard Alchemy RPC endpoint, sorting arrays in JavaScript.",
    pain: "Loading 10 posts took 150ms. At 1,000 posts, serialization and memory overhead caused 4-second loading page freezes. At 10,000 posts, the RPC node timed out with error -32000.",
    fixes: [
      "Introduced The Graph Protocol to index block events in real time",
      "Replaced direct RPC contract reads with high-speed GraphQL queries",
      "Enabled client-side pagination limits (LIMIT and OFFSET equivalent)"
    ],
    lessons: "RPC nodes are execution nodes, not query engines. Reading lists requires off-chain event indexing.",
    color: "#ef4444", // red
    badge: "EVM Limits",
    trackId: "2",
    githubUrl: "https://github.com/atharvabaodhankar/Socio3"
  },
  {
    id: "socio3v2",
    name: "Socio3 V2",
    tagline: "The Smart Account Faucet Revert",
    goal: "Provide a gasless, MetaMask-free social onboarding experience.",
    prototype: "Universal Privy Google logins generating Smart Accounts, with a faucet contract gifting test MATIC directly to the Smart Account contracts.",
    pain: "Onboarding drop-off fell, but gas payouts failed. Faucet transactions reverted because standard faucets enforce a fixed 25k gas limit, while contract wallets require >25k gas to delegate receive() functions.",
    fixes: [
      "Routed faucet gas payouts to the user's Privy EOA signer instead",
      "Implemented a client-side Bridge Card allowing one-click EOA-to-Smart Account transfers",
      "Integrated Pimlico Paymasters to sponsor social actions gaslessly"
    ],
    lessons: "Faucets cannot send native assets directly to contract accounts. Send to the EOA, then bridge.",
    color: "#7c3aed", // violet
    badge: "Account Abstraction",
    trackId: "4",
    githubUrl: "https://github.com/atharvabaodhankar/Socio3"
  },
  {
    id: "chaincure",
    name: "ChainCure",
    tagline: "The Compromised Single-Key Supply Chain",
    goal: "Audit pharmaceutical supply chains to detect counterfeit drug batches.",
    prototype: "A single centralized admin wallet holding exclusive onlyOwner keys to flag drug batches.",
    pain: "A single compromised key would allow an attacker to flag legitimate batches as counterfeits, triggering millions of dollars in supply chain recalls.",
    fixes: [
      "Implemented role-based AccessControl allowing regulators and manufacturers distinct rights",
      "Configured multi-signature thresholds requiring multiple signatures to authorize state updates",
      "Used ECDSA cryptography to verify off-chain signatures directly inside Solidity"
    ],
    lessons: "A single admin key is a single point of collapse. Real security requires distributed multi-signature trust models.",
    color: "#ec4899", // pink
    badge: "Trust Distribution",
    trackId: "1",
    githubUrl: "https://github.com/atharvabaodhankar/ChainCure"
  },
  {
    id: "zeroleak",
    name: "ZeroLeak",
    tagline: "The Pre-Exam Timelock Collision Vulnerability",
    goal: "Distribute high-stakes exam papers to testing centers securely without exposing questions before the exam time.",
    prototype: "Encrypting exam papers client-side using a symmetric key, storing the key sharded with Shamir's Secret Sharing (SSS) on-chain under a block timestamp timelock check.",
    pain: "During high-congestion hours on Sepolia, block time drift caused validator timestamps to skew by up to 15 seconds. Centers requesting key shards experienced timeout collisions, while others bypassed the timer early due to validation window gaps.",
    fixes: [
      "Shifted timelock enforcement from loose block.timestamp checks to oracle-pushed consensus clocks",
      "Decoupled raw decryption key shard requests off-chain via ephemeral HTTPS relays",
      "Implemented client-side cryptography memory zeroization to clear keys from RAM immediately post-decryption"
    ],
    lessons: "Block.timestamp is a miner-influenced variable, not a precise network chronometer. Never rely on raw block headers for millisecond-critical security timelocks.",
    color: "#10b981", // emerald
    badge: "Security & Cryptography",
    trackId: "1",
    githubUrl: "https://github.com/atharvabaodhankar/ZeroLeak"
  },
  {
    id: "chainnotesv2",
    name: "ChainNotes V2",
    tagline: "The Social Signer Session Lockout",
    goal: "Enable instant Web2-like social onboarding (Google OAuth) with gasless transaction signing for personal note taking.",
    prototype: "Embedding a Privy OAuth EOA signer that directly triggers userOperation signatures routed to an ERC-4337 Smart Account wallet.",
    pain: "When users cleared browser cookies or switched tabs on mobile, Privy signer sessions expired mid-transaction. The bundler received malformed userOps with invalid signatures, consuming sponsored paymaster gas without updating user state.",
    fixes: [
      "Added a persistent session keeper proxy checking Privy authentication status before triggering bundler broadcasts",
      "Configured dynamic gas fee estimation limits on userOperations to prevent bundler over-sponsorship",
      "Implemented standard local storage encryption caches for temporary note payloads"
    ],
    lessons: "Embedded browser signers are ephemeral. Always decouple session authentication checks from underlying account abstraction userOperation queues.",
    color: "#a78bfa", // purple
    badge: "Account Abstraction",
    trackId: "4",
    githubUrl: "https://github.com/atharvabaodhankar/ChainNotesV2"
  },
  {
    id: "zkredential",
    name: "Zkredential",
    tagline: "The Browser-Side ZK Proof Generation Crash",
    goal: "Verify academic credentials using Groth16 zkSNARKs without exposing the user's private data.",
    prototype: "Compiling Circom circuits and running snarkjs in the client browser to generate cryptographic proofs locally on page load.",
    pain: "Generating Groth16 proofs for complex Poseidon hashes requires massive CPU/RAM. On mobile browsers and low-end devices, the proof generation routinely crashed due to browser memory isolation limits (Out of Memory errors).",
    fixes: [
      "Optimized Circom constraints by replacing heavy hash matrices with lightweight proof verification checkpoints",
      "Moved the heavy prover witness generation step to a secure WebAssembly background web worker",
      "Wrapped NFT issuance in standard soulbound ERC-5192 locks to prevent credential transfers"
    ],
    lessons: "Client-side zk-proving is resource-intensive. Keep Circom circuits under 50k constraints if targeting consumer mobile web engines.",
    color: "#f43f5e", // rose
    badge: "Zero-Knowledge Proofs",
    trackId: "3",
    githubUrl: "https://github.com/atharvabaodhankar/Zkredential"
  }
];

export default function AutopsiesPage() {
  const [activeTab, setActiveTab] = useState<string>("chainelect");
  const prefersReduced = useReducedMotion();

  const currentIdx = Math.max(
    0,
    autopsies.findIndex((a) => a.id === activeTab)
  );
  const current = autopsies[currentIdx] ?? autopsies[0];
  const caseNumber = String(currentIdx + 1).padStart(2, "0");
  const totalCases = String(autopsies.length).padStart(2, "0");

  return (
    <div className="min-h-screen bg-bg text-text selection:bg-accent/30 font-sans overflow-x-clip">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
        <AutopsyBlueprintBanner accentColor="var(--accent)" />
        <div className="relative z-10 mx-auto max-w-6xl space-y-4">
          <span className="inline-block font-sans text-sm font-semibold text-accent">
            Production post-mortems
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.04]">
            Architecture Autopsies
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            Real Web3 systems that broke under live load, explained cleanly so you and your coding agent never ship the same design flaw.
          </p>
        </div>
      </section>

      {/* 2-Column Sticky Editorial Case-File Reader */}
      <main className="mx-auto max-w-6xl px-4 py-12 md:py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Case Index */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs text-muted tabular-nums">
              <span>Case files</span>
              <span>
                {caseNumber} / {totalCases}
              </span>
            </div>

            {/* Mobile 2-Col Selector Grid */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 lg:hidden gap-2"
              role="tablist"
              aria-label="Architecture autopsy cases"
            >
              {autopsies.map((a, idx) => {
                const isActive = activeTab === a.id;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(a.id)}
                    className={`min-h-12 p-3 rounded-xl border text-left active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                      isActive
                        ? "border-2 border-accent bg-bg2"
                        : "border-border bg-bg hover:border-border2"
                    }`}
                  >
                    <span
                      className={`block font-mono text-xs font-semibold tabular-nums ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="block font-sans text-sm font-semibold text-text truncate">
                      {a.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Hairline Index List */}
            <div
              className="hidden lg:block border-t border-b border-border divide-y divide-border"
              role="tablist"
              aria-label="Architecture autopsy cases"
            >
              {autopsies.map((a, idx) => {
                const isActive = activeTab === a.id;
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(a.id)}
                    className={`group w-full py-4 px-4 flex items-center justify-between gap-4 text-left border-l-2 active:scale-[0.99] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent cursor-pointer ${
                      isActive
                        ? "border-accent bg-bg2"
                        : "border-transparent bg-bg hover:bg-bg2/60"
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isActive ? "text-accent" : "text-muted"
                        }`}
                      >
                        {num}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base font-semibold text-text group-hover:text-accent transition-colors motion-reduce:transition-none truncate">
                          {a.name}
                        </div>
                        <div className="font-sans text-xs text-muted truncate">
                          {a.badge}
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${
                        isActive
                          ? "text-accent translate-x-0"
                          : "text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Flat Architectural Dossier (zero nested boxes) */}
          <div className="lg:col-span-8 min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-bg p-6 sm:p-10 space-y-8"
              >
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
                    <span className="font-sans text-xs font-semibold text-accent">
                      {current.badge}
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      Case {caseNumber} &middot; Track T{current.trackId}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text leading-tight">
                      {current.name}
                    </h2>
                    <p className="text-base sm:text-lg text-muted leading-relaxed">
                      {current.tagline}
                    </p>
                  </div>
                </div>

                {/* Divided Sections (Flat surface, hairline separators) */}
                <div className="border-t border-border divide-y divide-border">
                  {/* Goal & Naive Prototype */}
                  <div className="py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <h3 className="font-sans text-sm font-semibold text-text">
                        Original goal
                      </h3>
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        {current.goal}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-sans text-sm font-semibold text-text">
                        Naive prototype
                      </h3>
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        {current.prototype}
                      </p>
                    </div>
                  </div>

                  {/* Failure Mode */}
                  <div className="py-6">
                    <div className="border-l-2 border-danger pl-5 space-y-2">
                      <h3 className="font-sans text-sm font-semibold text-danger">
                        Why it broke
                      </h3>
                      <p className="text-base text-text leading-relaxed">
                        {current.pain}
                      </p>
                    </div>
                  </div>

                  {/* Production Fixes */}
                  <div className="py-6">
                    <div className="border-l-2 border-success pl-5 space-y-3">
                      <h3 className="font-sans text-sm font-semibold text-success">
                        Production fix
                      </h3>
                      <ol className="space-y-2.5">
                        {current.fixes.map((fix, idx) => (
                          <li
                            key={idx}
                            className="flex items-baseline gap-3 text-sm sm:text-base text-text leading-relaxed"
                          >
                            <span className="font-mono text-xs font-semibold text-muted tabular-nums shrink-0">
                              0{idx + 1}
                            </span>
                            <span>{fix}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Core Takeaway */}
                  <div className="py-6">
                    <div className="border-l-2 border-accent pl-5 space-y-2">
                      <h3 className="font-sans text-sm font-semibold text-accent">
                        Rule for AI builders
                      </h3>
                      <p className="text-base font-semibold text-text leading-relaxed">
                        {current.lessons}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Links */}
                <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={current.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-muted hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg py-1"
                  >
                    <span>View source on GitHub</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <Link
                    href={`/learn/track-${current.trackId}`}
                    className="group inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-accent text-white font-sans text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <span>Open Track T{current.trackId} lessons</span>
                    <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
