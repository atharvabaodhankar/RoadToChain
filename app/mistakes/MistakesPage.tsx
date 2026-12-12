"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, RotateCcw, Search } from "lucide-react";
import { MistakesPixelBanner } from "@/components/ui/TabAmbientEffect";
import { useProgress } from "@/app/context/ProgressContext";

interface TimelineStep {
  label: string;
  desc: string;
}

interface CodeDiff {
  before: string;
  after: string;
}

interface Mistake {
  id: string;
  track: string;
  module: string;
  lesson: string;
  lessonUrl: string;
  title: string;
  story: string;
  lessonLearned: string;
  severity: "Conceptual" | "Technical" | "Architectural" | "UX & Product";
  simulatorId?: string;
  simulatorName?: string;
  layoutType: "quote" | "code-diff" | "timeline";
  timelineSteps?: TimelineStep[];
  codeDiff?: CodeDiff;
  detailsAddendum?: string;
}

const mistakes: Mistake[] = [
  {
    id: "db-misconception",
    track: "Track 1 · Solidity Systems",
    module: "Module 4 · Evolutionary Voting",
    lesson: "Blockchain is NOT your database — hybrid design rules",
    lessonUrl: "/learn/track-1/module-4/blockchain-is-not-your-database",
    title: "Storing a paragraph cost me $140 in gas",
    story: "When building my first voting contract, I stored long string descriptions (sometimes multiple paragraphs) directly in a state variable mapping. When a user tried to submit a proposal during a congested network hour, they were hit with a $140 gas bill. Some transactions failed completely because they exceeded the block gas limit.",
    lessonLearned: "Permanent state storage is the most expensive operation in the EVM (SSTORE costs 20,000 gas per 32-byte slot). For large text, metadata, or media, use off-chain decentralized storage like IPFS or Arweave, and store only the resulting 32-byte content hash (IPFS CID) on-chain.",
    severity: "Architectural",
    simulatorId: "gas",
    simulatorName: "Gas Simulator",
    layoutType: "timeline",
    timelineSteps: [
      { label: "1. Raw String Input", desc: "User inputs a detailed 3-paragraph proposal description on the frontend." },
      { label: "2. SSTORE Explosion", desc: "EVM executes SSTORE once for every 32-byte chunk, consuming 20,000 gas per slot." },
      { label: "3. Out of Gas Revert", desc: "Gas required spikes past the Block Gas Limit during congestion; tx fails and burns fees." }
    ],
    detailsAddendum: "Edit: It turns out gas costs on mainnet had spiked to 180 gwei that morning. The same transaction would cost around $4 today, but the architectural vulnerability remains exactly the same."
  },
  {
    id: "redis-need",
    track: "Track 2 · Full-Stack Web3",
    module: "Module 4 · Why Redis Suddenly Appeared",
    lesson: "Why we added Redis — IPFS was too slow",
    lessonUrl: "/learn/track-2/module-4/why-we-added-redis",
    title: "I rebuilt Redis badly, three times",
    story: "Our IPFS gateway fetches took 3-5 seconds per image. The admin panel took over 8 seconds to load, leading to a massive 60% user drop-off. I realized that querying IPFS directly on every page load was killing our system usability.",
    lessonLearned: "IPFS public gateways are slow and rate-limited. To build high-performance web applications, you must cache the immutable IPFS metadata (JSON structure, image links) in a fast in-memory database like Redis on the backend. This drops feed loading times to under 80ms.",
    severity: "Technical",
    simulatorId: "architecture",
    simulatorName: "Architecture Explorer",
    layoutType: "code-diff",
    codeDiff: {
      before: `// Direct gateway query on render (Took ~4s)
const res = await fetch(\`https://ipfs.io/ipfs/\${cid}\`);
const metadata = await res.json();
return metadata;`,
      after: `// Cache hit with background sync (Takes ~40ms)
let cached = await redis.get(cid);
if (!cached) {
  cached = await fetchFromGateway(cid);
  await redis.set(cid, JSON.stringify(cached), 'EX', 3600);
}
return JSON.parse(cached);`
    },
    detailsAddendum: "Note: The first version of my custom cache had a race condition that served stale metadata to users during bulk mints. Sticking to simple Redis EX set commands solved it."
  },
  {
    id: "graph-need",
    track: "Track 2 · Full-Stack Web3",
    module: "Module 5 · Why Indexing Appeared",
    lesson: "Why blockchain needs indexers — the sort/filter problem",
    lessonUrl: "/learn/track-2/module-5/why-blockchain-needs-indexers",
    title: "Without The Graph, every page load was a full chain scan",
    story: "The PM asked for a leaderboard sorted by votes. I quickly realized there is no 'ORDER BY' or 'WHERE' in Solidity. I tried to solve this by fetching all dynamic data from the contract directly in JS and sorting it in the client. Once we hit 1,000 items, the RPC node timed out and the browser froze.",
    lessonLearned: "Solidity has no native query engine. For filtering, sorting, or pagination, you must use an indexing service like The Graph. It compiles contract events (like 'VoteCast') into an off-chain queryable GraphQL database, removing load from RPC nodes.",
    severity: "Architectural",
    simulatorId: "architecture",
    simulatorName: "Architecture Explorer",
    layoutType: "quote",
    detailsAddendum: "Strikethrough: ~~I thought RPC nodes had cache index capabilities natively~~. They don't. They execute EVM code and return the raw state slot. Lesson learned."
  },
  {
    id: "voting-gas-collapse",
    track: "Track 1 · Solidity Systems",
    module: "Module 4 · Evolutionary Voting",
    lesson: "How I broke my first voting system — a gas disaster",
    lessonUrl: "/learn/track-1/module-4/how-i-broke-my-first-voting-system",
    title: "A simple loop that bricked our hackathon at 714 votes",
    story: "I designed a naive Solidity voting engine using simple arrays and looped over all voter addresses on-chain to compute results. It worked perfectly in my local unit tests with 10 voters. But when voter count scaled to 714 in production, the transaction gas cost to run the tally loop exceeded the block gas limit, rendering the contract frozen forever.",
    lessonLearned: "Gas limit is the absolute cap of computation in a block. Never design smart contracts with loops that grow dynamically with the number of users (O(n) storage iteration). Use O(1) mappings or tally votes incrementally on-chain whenever a vote is cast.",
    severity: "Technical",
    simulatorId: "gas",
    simulatorName: "Gas Simulator",
    layoutType: "timeline",
    timelineSteps: [
      { label: "1. Hardhat Tests (Pass)", desc: "Testing with 5 voters runs in under 0.05ms, using negligible gas." },
      { label: "2. Loop Growth (O(N))", desc: "Each new vote appends an address, forcing the tally loop to traverse a larger list." },
      { label: "3. Gas Exhaustion (Revert)", desc: "714th vote exceeds the 30M EVM block gas limit. Function becomes permanently locked." }
    ]
  },
  {
    id: "metamask-ux-failure",
    track: "Track 4 · Why Web3 UX Failed",
    module: "Module 1 · Why Web3 UX Failed",
    lesson: "Why MetaMask UX fails at consumer scale",
    lessonUrl: "/learn/track-4/module-1/why-metamask-confusion",
    title: "Onboarding took 9 minutes out of a 10-minute demo",
    story: "I spent my entire college hackathon demo helping the judges install the MetaMask extension, configure the Polygon RPC network, write down 12-word seed phrases, and get MATIC faucet tokens. We ran out of time and couldn't show our core features because onboarding took 9 out of our 10 minutes.",
    lessonLearned: "Forcing mainstream users through standard EOA/MetaMask extension setups is conversion suicide. Modern consumer applications must utilize embedded wallets (like Privy) for social OAuth logins and sponsor all gas fees under the hood via Account Abstraction.",
    severity: "UX & Product",
    simulatorId: "signing",
    simulatorName: "Signing Simulator",
    layoutType: "quote"
  },
  {
    id: "smart-account-faucet",
    track: "Track 4 · Why Web3 UX Failed",
    module: "Module 1 · Why Web3 UX Failed",
    lesson: "Why Web3 mobile onboarding sucks — and the Privy solution",
    lessonUrl: "/learn/track-4/module-1/why-web3-mobile-onboarding-sucks",
    title: "Why sending gas to a smart account contract instantly reverts",
    story: "We implemented beautiful Google OAuth logins generating Privy Smart Accounts. But our native token faucet transactions kept reverting when sending MATIC directly to the Smart Account contract addresses. Faucets hardcode a 25,000 gas limit for transfers, but smart contract accounts require >25,000 gas to execute their delegation logic.",
    lessonLearned: "Native gas token transfers to contract wallets will fail if hardcoded with strict gas limits. Faucet payloads must either target the user's EOA signer address directly, or the application must bypass faucet distribution entirely by sponsoring user operations gaslessly via Pimlico Paymasters.",
    severity: "Conceptual",
    simulatorId: "architecture",
    simulatorName: "Architecture Explorer",
    layoutType: "code-diff",
    codeDiff: {
      before: `// Standard faucet transfer (Enforces strict 2300 gas limit)
payable(smartAccountAddress).transfer(amount);`,
      after: `// Sponsor user ops directly using Pimlico Paymaster
const txHash = await paymaster.sponsorUserOperation({
  userOp,
  entryPoint
});`
    },
    detailsAddendum: "Edit: Hardhat's default local EVM network does not enforce strict gas caps on address.transfer() like mainnet or public testnets do, which is why this vulnerability wasn't caught during early local integration testing."
  },
  {
    id: "version-mismatch",
    track: "Track 1 · Solidity Systems",
    module: "Module 3 · Deployment & Blockchain State",
    lesson: "What deployment actually means",
    lessonUrl: "/learn/track-1/module-3/what-deployment-actually-means",
    title: "The Version Mismatch Nightmare",
    story: "Mixing Hardhat 2.x with Solidity 0.8.31, or using the latest Hardhat with old tutorial configurations. This resulted in unsupported language version errors, wasting hours updating pragma statements.",
    lessonLearned: "Hardhat and Solidity compiler versions are tightly coupled. Always verify that your hardhat.config.js Solidity compiler version is supported by the specific version of Hardhat you have installed. Run npx hardhat compile to check compatibility early.",
    severity: "Technical",
    layoutType: "quote"
  },
  {
    id: "ganache-ghost",
    track: "Track 0 · Blockchain Foundations",
    module: "Module 3 · Networks & Storage",
    lesson: "RPC explained — your app's phone line to the blockchain",
    lessonUrl: "/learn/track-0/module-3/rpc-explained",
    title: "The Ganache Ghost Connection",
    story: "Starting the Ganache GUI, setting MetaMask network to localhost:8545, and wondering why nothing works. The connection is refused, and MetaMask gets stuck on 'Connecting to Unknown Private Network'.",
    lessonLearned: "Ganache GUI runs on port 7545 by default, whereas the Ganache CLI (and Hardhat Network) runs on 8545. Always verify the port exposed by your node's RPC server before pointing MetaMask to it.",
    severity: "Conceptual",
    layoutType: "quote"
  },
  {
    id: "pragma-panic",
    track: "Track 1 · Solidity Systems",
    module: "Module 1 · Solidity Fundamentals",
    lesson: "Solidity variables and contract state",
    lessonUrl: "/learn/track-1/module-1/variables-and-state",
    title: "The Pragma Panic Attack",
    story: "Copying a contract from a 2019 tutorial with pragma solidity ^0.5.0 and trying to compile it with a modern setup. It resulted in a cascade of syntax errors, deprecated function warnings, and complete confusion.",
    lessonLearned: "Pragma versions restrict compilation compatibility. Solidity has undergone major breaking changes. Always write or refactor contracts to use modern 0.8.x rules.",
    severity: "Technical",
    layoutType: "code-diff",
    codeDiff: {
      before: `pragma solidity ^0.5.0;

contract OldContract {
    function get() public {
        // Old rules
    }
}`,
      after: `pragma solidity ^0.8.24;

contract ModernContract {
    function get() public pure {
        // Modern rules
    }
}`
    }
  },
  {
    id: "private-key-paste",
    track: "Track 0 · Blockchain Foundations",
    module: "Module 4 · Wallets & Identity",
    lesson: "Private keys, public keys, and addresses",
    lessonUrl: "/learn/track-0/module-4/why-web3-needs-wallets",
    title: "The Private Key Copy-Paste Disaster",
    story: "Importing a Ganache/Hardhat private key directly into MetaMask and deploying a test contract to Mainnet by accident, losing real ETH trying to deploy test contracts to production.",
    lessonLearned: "Never mix test accounts/development private keys with wallets containing real funds. Keep separate browser profiles, hardware wallets for production, and use environment variables with dotenv to strictly separate network configs.",
    severity: "UX & Product",
    layoutType: "quote"
  },
  {
    id: "truffle-migration",
    track: "Track 1 · Solidity Systems",
    module: "Module 3 · Deployment & Blockchain State",
    lesson: "What deployment actually means",
    lessonUrl: "/learn/track-1/module-3/what-deployment-actually-means",
    title: "The Truffle Migration Confusion",
    story: "Running truffle migrate without understanding migration files, leading to deploying the same contract multiple times, not being able to find the 'real' address, and a general debugging nightmare.",
    lessonLearned: "Truffle migrations use an on-chain Migrations contract to record the last completed deployment step. To redeploy modified contracts, you must use truffle migrate --reset to run all migrations from scratch.",
    severity: "Technical",
    layoutType: "quote"
  },
  {
    id: "gas-black-hole",
    track: "Track 0 · Blockchain Foundations",
    module: "Module 5 · Gas & Transactions",
    lesson: "Why you pay gas even when the transaction fails",
    lessonUrl: "/learn/track-0/module-5/failed-transaction-gas",
    title: "The Gas Estimation Black Hole",
    story: "Sending a transaction without setting a gas limit and letting MetaMask 'estimate'. The transaction fails, you pay gas anyway, and have no idea what went wrong.",
    lessonLearned: "Always let library providers estimate gas dynamically rather than hardcoding limits, but verify that the contracts are not executing loops or code paths that exceed typical transaction sizes.",
    severity: "Conceptual",
    layoutType: "quote"
  },
  {
    id: "abi-import-hell",
    track: "Track 1 · Solidity Systems",
    module: "Module 3 · Deployment & Blockchain State",
    lesson: "ABI — the contract's API specification",
    lessonUrl: "/learn/track-1/module-3/abi-as-translator",
    title: "The ABI Import Hell",
    story: "Manually copying ABI JSON strings from Remix or Hardhat, pasting them directly into frontend files, and missing brackets/commas. This results in contract-not-found errors and hours of debugging JSON syntax instead of smart contract logic.",
    lessonLearned: "Never manually copy and paste raw ABI JSON strings. Instead, import the JSON file directly if your bundler supports it, or generate type-safe bindings using tools like wagmi-cli or viem.",
    severity: "Technical",
    layoutType: "quote"
  }
];

const SEVERITIES = [
  "All",
  "Conceptual",
  "Technical",
  "Architectural",
  "UX & Product",
] as const;

export default function MistakesPage() {
  const { mistakeViews, trackMistakeView } = useProgress();
  const [search, setSearch] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    mistakes[0]?.id ?? null
  );
  const prefersReduced = useReducedMotion();

  const filteredMistakes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return mistakes.filter((m) => {
      const matchSearch =
        !query ||
        m.title.toLowerCase().includes(query) ||
        m.story.toLowerCase().includes(query) ||
        m.lesson.toLowerCase().includes(query) ||
        m.track.toLowerCase().includes(query);
      const matchSeverity =
        selectedSeverity === "All" || m.severity === selectedSeverity;
      return matchSearch && matchSeverity;
    });
  }, [search, selectedSeverity]);

  const handleToggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
      trackMistakeView(id);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text selection:bg-accent/30 font-sans pb-24 overflow-x-clip">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border bg-bg px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
        <MistakesPixelBanner />
        <div className="relative z-10 mx-auto max-w-6xl space-y-4">
          <span className="inline-block font-sans text-sm font-semibold text-accent">
            Production failure log
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.04]">
            Mistakes Hub
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            The things nobody tells you. Real failures from shipped Web3 apps so you know what to catch when your AI agent writes them.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter mistakes by category">
            {SEVERITIES.map((sev) => {
              const isSelected = selectedSeverity === sev;
              return (
                <button
                  key={sev}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`min-h-10 px-4 rounded-xl font-sans text-sm font-semibold active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                    isSelected
                      ? "bg-accent text-white"
                      : "border border-border bg-bg text-text hover:border-border2 hover:bg-bg2"
                  }`}
                >
                  {sev}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                type="search"
                aria-label="Search post-mortems"
                placeholder="Search post-mortems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full min-h-10 pl-10 pr-4 bg-bg border border-border rounded-xl text-sm text-text placeholder:text-muted focus:outline-none focus:border-accent"
              />
            </div>

            <span className="hidden sm:inline font-mono text-xs text-muted tabular-nums shrink-0">
              {filteredMistakes.length} / {mistakes.length}
            </span>
          </div>
        </div>

        {/* Hairline Editorial Ledger */}
        {filteredMistakes.length > 0 ? (
          <div className="border-t border-b border-border divide-y divide-border">
            {filteredMistakes.map((m, idx) => {
              const visits = mistakeViews[m.id] || 0;
              const isExpanded = expandedId === m.id;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <motion.article
                  key={m.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={isExpanded ? "bg-bg2/40" : "bg-bg"}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleExpand(m.id)}
                    aria-expanded={isExpanded}
                    className="group w-full py-6 px-2 sm:px-4 flex items-start justify-between gap-4 sm:gap-6 text-left hover:bg-bg2/60 active:scale-[0.998] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent cursor-pointer"
                  >
                    <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums pt-1 shrink-0 transition-colors motion-reduce:transition-none ${
                          isExpanded ? "text-accent" : "text-muted"
                        }`}
                      >
                        {numLabel}
                      </span>

                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted tabular-nums">
                          <span className="text-accent font-semibold">
                            {m.severity}
                          </span>
                          <span>{m.track}</span>
                          {visits > 0 && (
                            <span>
                              {visits} {visits === 1 ? "view" : "views"}
                            </span>
                          )}
                        </div>

                        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text group-hover:text-accent transition-colors motion-reduce:transition-none leading-snug">
                          {m.title}
                        </h2>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 flex h-9 w-9 items-center justify-center rounded-full border shrink-0 transition-colors motion-reduce:transition-none ${
                        isExpanded
                          ? "border-accent bg-accent text-white"
                          : "border-border bg-bg text-muted group-hover:border-border2 group-hover:text-text"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={
                          prefersReduced ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: 0.24,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden border-t border-border"
                      >
                        <div className="px-2 sm:px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                          {/* Left Sticky Summary & Architectural Rule */}
                          <div className="lg:col-span-5 space-y-6">
                            <div className="border-l-2 border-accent pl-4 space-y-1.5">
                              <h3 className="font-sans text-sm font-semibold text-text">
                                Engineering takeaway
                              </h3>
                              <p className="text-sm sm:text-base text-muted leading-relaxed">
                                {m.lessonLearned}
                              </p>
                            </div>

                            {m.detailsAddendum && (
                              <p className="text-sm text-muted leading-relaxed">
                                {m.detailsAddendum}
                              </p>
                            )}

                            <div>
                              <Link
                                href={m.lessonUrl}
                                className="group inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-accent hover:opacity-85 transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg py-1"
                              >
                                <span>Open lesson: {m.lesson}</span>
                                <ArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                              </Link>
                            </div>
                          </div>

                          {/* Right Story, Code Diff, or Timeline */}
                          <div className="lg:col-span-7 space-y-6">
                            <div className="space-y-2">
                              <h3 className="font-sans text-sm font-semibold text-text">
                                What happened
                              </h3>
                              <p className="text-base text-text leading-relaxed">
                                {m.story}
                              </p>
                            </div>

                            {m.layoutType === "code-diff" && m.codeDiff && (
                              <div className="grid grid-cols-1 md:grid-cols-2 border border-border rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-border bg-bg">
                                <div className="min-w-0">
                                  <div className="px-4 py-2.5 border-b border-border bg-bg2 font-sans text-xs font-semibold text-danger">
                                    Before (vulnerable)
                                  </div>
                                  <pre className="p-4 font-mono text-xs leading-relaxed text-text overflow-x-auto">
                                    <code>{m.codeDiff.before}</code>
                                  </pre>
                                </div>

                                <div className="min-w-0">
                                  <div className="px-4 py-2.5 border-b border-border bg-bg2 font-sans text-xs font-semibold text-success">
                                    After (production fix)
                                  </div>
                                  <pre className="p-4 font-mono text-xs leading-relaxed text-text overflow-x-auto">
                                    <code>{m.codeDiff.after}</code>
                                  </pre>
                                </div>
                              </div>
                            )}

                            {m.layoutType === "timeline" && m.timelineSteps && (
                              <ol className="border-l-2 border-border pl-5 space-y-4">
                                {m.timelineSteps.map((step, stepIdx) => (
                                  <li key={stepIdx} className="space-y-1">
                                    <div className="font-sans text-sm font-semibold text-text">
                                      {step.label}
                                    </div>
                                    <p className="text-sm text-muted leading-relaxed">
                                      {step.desc}
                                    </p>
                                  </li>
                                ))}
                              </ol>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="py-16 border-t border-b border-border text-center space-y-4">
            <p className="text-base text-muted">
              No post-mortems match your current search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedSeverity("All");
              }}
              className="inline-flex items-center gap-2 min-h-10 px-4 rounded-xl border border-border2 bg-bg font-sans text-sm font-semibold text-text hover:border-accent hover:text-accent active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset filters</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
