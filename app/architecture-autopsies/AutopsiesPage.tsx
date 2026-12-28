"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  githubUrl?: string; // leave out when the repo is private, so visitors never get a 404
}

const autopsies: Autopsy[] = [
  {
    id: "chainelect",
    name: "ChainElect",
    tagline: "The Voting App That Met a Crowd",
    goal: "Build a decentralized voting platform where election logs are immutably verified.",
    prototype: "A React page calling a Solidity contract directly through MetaMask, with too much of the app's data kept on the blockchain.",
    pain: "It worked with a few test accounts and broke when a crowd of friends tried it: MetaMask showed errors, and parts of the page kept retrying without working. It wasn't a code bug. Saving data costs gas, and one transaction may use only so much, so small entries fit and big ones failed. The contract also has a hidden limit: resetting an election loops over every voter, so after a large enough election the reset no longer fits in one transaction.",
    fixes: [
      "Keep photos and profiles off-chain, and only names, votes and addresses in the contract",
      "Check each voter with a mapping, so every vote costs about the same",
      "Next step: number the elections, so a reset is one write and not a loop"
    ],
    lessons: "A contract is a notary, not a database. Store only what the rules need, keep big data off-chain, and never loop over a list that users can make longer.",
    color: "#3b82f6", // blue
    badge: "Solidity Limits",
    trackId: "0",
    githubUrl: "https://github.com/atharvabaodhankar/ChainElect"
  },
  {
    id: "proofchain",
    name: "ProofChain",
    tagline: "What a Fingerprint Can and Can't Prove",
    goal: "Prove that a document existed at a certain time, without showing it to anyone.",
    prototype: "The browser turns the file into a SHA-256 fingerprint. A small server pays the gas and saves the fingerprint on the Sepolia test network.",
    pain: "The weak points are easy to miss. One server wallet signs every proof, so if its key is stolen or it runs out of gas money, new proofs stop or can't be trusted. And a fingerprint shows that a file existed, not who wrote it.",
    fixes: [
      "Hash the file in the browser, so the document never leaves the user's device",
      "Keep the wallet key on the server, with login and rate limits in front of it",
      "Check for an existing proof before paying gas for a second one"
    ],
    lessons: "Store the smallest thing that proves your point, and say clearly what it doesn't prove. A timestamped fingerprint is not proof of ownership.",
    color: "#f59e0b", // amber
    badge: "Trust Boundaries",
    trackId: "3",
    githubUrl: "https://github.com/atharvabaodhankar/ProofChain"
  },
  {
    id: "socio3v1",
    name: "Socio3 V1",
    tagline: "The Feed That Asked for Everything",
    goal: "Build a social app on a testnet where posts, follows and tips live in contracts.",
    prototype: "A React app that called getAllPosts() on the contract and sorted the answer in the browser. Photos and captions were on IPFS, and Firebase held comments, chat and the likes shown on screen.",
    pain: "Every new post made the feed heavier, because the page fetched every post ever made and then made extra calls for each one. One page needed about 20 IPFS requests and was ready after 3 to 8 seconds, again on every reload. Searching old events through the RPC ended in \"Rate limit exceeded\". These are my own measurements on a testnet.",
    fixes: [
      "Moved the feed and the follower counts to an indexer, The Graph: under 200 ms",
      "Kept IPFS answers in Redis for seven days: repeat visits in about 65 ms",
      "Did it in steps, with the old app working after each one and no contract changes"
    ],
    lessons: "An RPC node answers small questions. Never use it to read a list that keeps growing, and never fetch the same unchanging answer twice.",
    color: "#ef4444", // red
    badge: "Slow Reads",
    trackId: "3"
  },
  {
    id: "socio3v2",
    name: "Socio3 V2",
    tagline: "Faster, Easier, and Still Retired",
    goal: "Let people join the same testnet app with Google or email, and use it without paying gas.",
    prototype: "Privy sign-in, smart accounts and Pimlico for gas, added to The Graph, Firebase, Redis, IPFS and a server.",
    pain: "Sign-in got easier and pages got fast, but the design contradicted itself. A like was saved in Firebase and in the contract, with no rule for which one was right. Nobody could delete their own post. The report rule was meant to compare reports with likes, but the contract never checked the likes: three reports removed any post. The comment, the guide and the code described three different rules.",
    fixes: [
      "Sent faucet coins to the key address, because a plain transfer to a smart account reverted",
      "Moved the upload keys from the browser to the server, later than they should have been",
      "Chose to retire V2 and build a V3, because the problems were in the foundation"
    ],
    lessons: "Settle who can delete, who can report and who owns each piece of data before you deploy. Then read what the code does, not what the comment promises.",
    color: "#7c3aed", // violet
    badge: "Design Decisions",
    trackId: "3"
  },
  {
    id: "chaincure",
    name: "ChainCure",
    tagline: "One Admin Key Opens Every Door",
    goal: "Follow a medicine from the manufacturer to the distributor to the pharmacy, so that its history can be checked.",
    prototype: "A contract with three roles. People ask for a role, an admin approves them, and each batch is handed from one approved account to the next.",
    pain: "Nothing has gone wrong on the testnet. But follow one stolen admin key through the code: it can approve fake companies, and it can add more admins. The contract can tell which key acted, not who was holding it.",
    fixes: [
      "Ask for two or three approvals before someone new may join or become an admin",
      "Make the biggest changes wait, so that people have time to notice",
      "Keep one way to pause, held by different people from the admins"
    ],
    lessons: "Before launch, ask what one stolen key can do. If the answer is everything, that is the part to redesign first.",
    color: "#ec4899", // pink
    badge: "Trust Distribution",
    trackId: "1"
  },
  {
    id: "zeroleak",
    name: "ZeroLeak",
    tagline: "A Timer Doesn't Hide Anything",
    goal: "Send exam papers to exam centres so that nobody can read them before the exam starts.",
    prototype: "The paper is encrypted in the browser. Its key is locked with a second key, the second key is split into shares, and the contract keeps the shares behind an unlock time.",
    pain: "The contract says no until the exam starts. But everything stored on a public blockchain can be read straight from its storage, without asking the contract. If all the shares are on-chain, a patient person can collect them early. The timer controls the function, not the data.",
    fixes: [
      "Give each share to a different person, and keep the shares off the chain until exam time",
      "Put only a fingerprint of each share on-chain, so that a fake share is noticed",
      "Use the on-chain time as a public record of when the paper was allowed to open"
    ],
    lessons: "Private variables and time checks decide what a contract will do. They never make data on a public blockchain secret.",
    color: "#10b981", // emerald
    badge: "Security & Cryptography",
    trackId: "1",
    githubUrl: "https://github.com/atharvabaodhankar/ZeroLeak"
  },
  {
    id: "chainnotesv2",
    name: "ChainNotes V2",
    tagline: "The Private Function Anyone Can Call",
    goal: "Keep personal notes with a Google or email login, and no gas to pay.",
    prototype: "Each note goes to IPFS. The contract keeps a list of note addresses for every user, and its read function returns only the list of whoever is asking.",
    pain: "That read function feels private, but reading is free and unsigned, so the caller can claim to be any address. Every new note also emits a public event. Anyone can find where a note is stored, so only encryption can keep it private.",
    fixes: [
      "Encrypt each note in the browser before it leaves the device",
      "Keep the upload keys on a server, behind a small proxy",
      "Read each person's own list directly, instead of searching old events through the RPC"
    ],
    lessons: "msg.sender can protect a write, because a write is signed. It can't protect a read.",
    color: "#a78bfa", // purple
    badge: "Account Abstraction",
    trackId: "4",
    githubUrl: "https://github.com/atharvabaodhankar/ChainNotesV2"
  },
  {
    id: "zkredential",
    name: "Zkredential",
    tagline: "The Proof That Was Too Heavy for a Browser",
    goal: "Verify academic credentials using Groth16 zkSNARKs without exposing the user's private data.",
    prototype: "Compiling Circom circuits and running snarkjs in the client browser to generate cryptographic proofs locally on page load.",
    pain: "The first circuit hashed the data with SHA-256 and passed 30,000 constraints, so proofs were painfully slow. A circuit that heavy can also run a phone's browser out of memory.",
    fixes: [
      "Replaced SHA-256 inside the circuit with Poseidon, a hash made for circuits (904 constraints in total)",
      "Made the proof in the user's own browser, so the private data never leaves the device",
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
            Project post-mortems
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.04]">
            Architecture Autopsies
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            Projects I built, taken apart: what broke or could break, and why, so you and your coding agent never ship the same design flaw.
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
            {/* Every case is in the page, so search engines can read them all. */}
            {autopsies.map((a, idx) => {
              const isActive = a.id === current.id;
              return (
              <motion.article
                key={a.id}
                hidden={!isActive}
                initial={false}
                animate={{ y: isActive || prefersReduced ? 0 : 10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-border bg-bg p-6 sm:p-10 space-y-8"
              >
                {/* Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
                    <span className="font-sans text-xs font-semibold text-accent">
                      {a.badge}
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      Case {String(idx + 1).padStart(2, "0")} &middot; Track T{a.trackId}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text leading-tight">
                      {a.name}
                    </h2>
                    <p className="text-base sm:text-lg text-muted leading-relaxed">
                      {a.tagline}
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
                        {a.goal}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-sans text-sm font-semibold text-text">
                        Naive prototype
                      </h3>
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        {a.prototype}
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
                        {a.pain}
                      </p>
                    </div>
                  </div>

                  {/* What changed */}
                  <div className="py-6">
                    <div className="border-l-2 border-success pl-5 space-y-3">
                      <h3 className="font-sans text-sm font-semibold text-success">
                        What changed
                      </h3>
                      <ol className="space-y-2.5">
                        {a.fixes.map((fix, step) => (
                          <li
                            key={step}
                            className="flex items-baseline gap-3 text-sm sm:text-base text-text leading-relaxed"
                          >
                            <span className="font-mono text-xs font-semibold text-muted tabular-nums shrink-0">
                              0{step + 1}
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
                        {a.lessons}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Links */}
                <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  {a.githubUrl ? (
                    <a
                      href={a.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-muted hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg py-1"
                    >
                      <span>View source on GitHub</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <span className="font-sans text-sm text-muted py-1">Source code: private for now</span>
                  )}

                  <Link
                    href={`/learn/track-${a.trackId}`}
                    className="group inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-accent text-white font-sans text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <span>Open Track T{a.trackId} lessons</span>
                    <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
