"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
    id: "pimlico-bill",
    track: "Track 4 · The Death of Traditional Web3 UX",
    module: "Module 4 · Paymasters & Gasless UX",
    lesson: "What Pimlico actually does",
    lessonUrl: "/learn/track-4/module-4/what-pimlico-does",
    title: "I got a $512 bill for an API key",
    story: "I got a bill from Pimlico, the service that covers gas fees for my users. It was around $512. My API key had leaked, and I didn't know how. I still don't. It was a mess, and I was really frightened. I emailed the Pimlico team. Look at how small the cause can be: one line of text that the wrong person copies. The easiest way for that to happen is also a very common beginner mistake. If a web page uses a key, the key is in the page's JavaScript, and any visitor can read it. So please treat keys like this one as dangerous from the first day, not from the first bill.",
    lessonLearned: "An API key is a payment card. Whoever has it spends your money. Keep every key that can cost money on your own server. Before you launch, set a spending limit, and an alert if your provider has one. Cover only calls to your own contracts and functions. Use a separate key for testing. If a key truly must be in a browser, restrict it as far as the provider allows.",
    severity: "Architectural",
    layoutType: "timeline",
    timelineSteps: [
      { label: "If it happens to you: 1. Replace the key", desc: "Make a new key and turn off the old one, before anything else. Until the old key stops working, the bill can keep growing." },
      { label: "2. Read the usage logs", desc: "When did the extra use start? What was called, how often, and what did it cost? Save what you find." },
      { label: "3. Write to the company's support", desc: "Do it quickly, and send facts: your account, the dates, the amounts, and the fact that the old key is already off." },
      { label: "4. Close the hole", desc: "Deleting the key from your code isn't enough. Your Git history and old builds of your website still contain it. Move the new key to a server, and set a limit before you switch anything back on." }
    ],
    detailsAddendum: "On Pimlico, sponsorship policies can limit the total, the amount per user and the amount per operation, and a webhook lets your own server approve or refuse each request. You can also restrict a key by IP address, website or user agent. Pimlico's guide warns that a script can fake the last two, so they are an extra fence, not the lock."
  },
  {
    id: "db-misconception",
    track: "Track 1 · Solidity Systems",
    module: "Module 4 · Evolutionary Voting",
    lesson: "Blockchain is NOT your database — hybrid design rules",
    lessonUrl: "/learn/track-1/module-4/blockchain-is-not-your-database",
    title: "I tried to keep too much data on the blockchain",
    story: "ChainElect, my first voting app, worked with me and a few test accounts. Then I asked a lot of my friends to try it, and it broke: MetaMask showed errors, and parts of the page kept retrying and never worked. It wasn't a bug in the code. I was trying to keep too much data on the blockchain. Sometimes it worked and sometimes it failed, and I didn't know yet that big data belongs somewhere else.",
    lessonLearned: "A blockchain never says 'disk full'. Every new 32 bytes cost about 22,000 gas, and one transaction may use only so much gas, so a small entry fits and a big one fails. Keep large text, photos and files off-chain, for example on IPFS, and store only a short fingerprint of them in the contract.",
    severity: "Architectural",
    simulatorId: "gas",
    simulatorName: "Gas Simulator",
    layoutType: "timeline",
    timelineSteps: [
      { label: "1. A short entry (pass)", desc: "One 32-byte value needs one new slot. The whole transaction costs about 45,000 gas." },
      { label: "2. A bigger entry (expensive)", desc: "10 KB needs about 320 new slots, and more than 7 million gas. It still fits." },
      { label: "3. Too big (fails)", desc: "30 KB needs more than 21 million gas. One Ethereum transaction may use 16,777,216, so it can never fit." }
    ]
  },
  {
    id: "redis-need",
    track: "Track 2 · Full-Stack Web3",
    module: "Module 4 · Why Redis Suddenly Appeared",
    lesson: "Why we added Redis — IPFS was too slow",
    lessonUrl: "/learn/track-2/module-4/why-we-added-redis",
    title: "Every page load asked IPFS the same question",
    story: "Socio3, my social app, made about 20 requests to an IPFS gateway for one page, and each took between 0.8 and 3 seconds. The page was ready after 3 to 8 seconds. Then you pressed reload, and it did all of it again, because nothing had been remembered.",
    lessonLearned: "IPFS public gateways are slow and rate-limited. To build high-performance web applications, you must cache the immutable IPFS metadata (JSON structure, image links) in a fast in-memory database like Redis on the backend. In Socio3, a repeat load took about 65 milliseconds after that.",
    severity: "Technical",
    simulatorId: "architecture",
    simulatorName: "Architecture Explorer",
    layoutType: "code-diff",
    codeDiff: {
      before: `// Direct gateway query on render (can take seconds)
const res = await fetch(\`https://ipfs.io/ipfs/\${cid}\`);
const metadata = await res.json();
return metadata;`,
      after: `// Cache hit with background sync (milliseconds on a hit)
let cached = await redis.get(cid);
if (!cached) {
  cached = await fetchFromGateway(cid);
  await redis.set(cid, JSON.stringify(cached), 'EX', 3600);
}
return JSON.parse(cached);`
    },
    detailsAddendum: "An IPFS file can't change without getting a new address, so an old copy is never wrong. Don't copy that habit to vote counts or likes: those change all the time, and need a cache that lasts seconds."
  },
  {
    id: "graph-need",
    track: "Track 2 · Full-Stack Web3",
    module: "Module 5 · Why Indexing Appeared",
    lesson: "Why blockchain needs indexers — the sort/filter problem",
    lessonUrl: "/learn/track-2/module-5/why-blockchain-needs-indexers",
    title: "Without The Graph, every page load was a full chain scan",
    story: "The PM asked for a leaderboard sorted by votes. I quickly realized there is no 'ORDER BY' or 'WHERE' in Solidity. I tried to solve this by fetching all dynamic data from the contract directly in JS and sorting it in the client. That works for a short list. With a long one, the RPC node times out and the browser freezes.",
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
    title: "A loop in my voting contract grows with every voter",
    story: "ChainElect's contract has a second limit, and it is easy to miss because voters never run it. To reset an election, it loops over everyone who voted. Each voter makes the reset cost more, until one day it no longer fits in a single transaction. Put the same kind of loop inside the vote itself, as our practice contract does, and it blocks the voters too. The numbers below are measured on that practice contract.",
    lessonLearned: "Gas limit is the absolute cap of computation in a block. Never design smart contracts with loops that grow dynamically with the number of users (O(n) storage iteration). Use O(1) mappings or tally votes incrementally on-chain whenever a vote is cast.",
    severity: "Technical",
    simulatorId: "gas",
    simulatorName: "Gas Simulator",
    layoutType: "timeline",
    timelineSteps: [
      { label: "1. A few test accounts (pass)", desc: "With 1 earlier voter, a vote in our practice contract costs about 58,600 gas." },
      { label: "2. A crowd arrives (slower)", desc: "Each earlier voter adds about 2,500 gas. With 400 earlier voters, one vote costs about 1.05M gas." },
      { label: "3. The wall (revert)", desc: "At around 6,700 voters, a vote needs more than the 16.7M gas that one Ethereum transaction may use. Nobody can vote again." }
    ]
  },
  {
    id: "metamask-ux-failure",
    track: "Track 4 · Why Web3 UX Failed",
    module: "Module 1 · Why Web3 UX Failed",
    lesson: "Why MetaMask UX fails at consumer scale",
    lessonUrl: "/learn/track-4/module-1/why-metamask-confusion",
    title: "Our whole demo went into installing MetaMask",
    story: "I spent my entire college hackathon demo helping the judges install the MetaMask extension, configure the Polygon RPC network, write down 12-word seed phrases, and get MATIC faucet tokens. We ran out of time before anyone saw a single feature.",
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
      before: `// A plain transfer with a small fixed gas limit.
// It reverts when the receiver is a smart account.
await faucet.sendTransaction({
  to: smartAccountAddress,
  value: amount,
  gas: 25_000n
});`,
      after: `// Send to the user's own key address (EOA).
// A plain transfer there needs only 21,000 gas.
await faucet.sendTransaction({
  to: ownerAddress,
  value: amount,
  gas: 25_000n
});
// Then one click moves it to the smart account.`
    },
    detailsAddendum: "The coins aren't lost when this happens. The transfer is undone, and only the sender's gas is spent."
  },
  {
    id: "report-system",
    track: "Track 3 · Blockchain System Design",
    module: "Module 5 · Architecture Autopsies",
    lesson: "Socio3 autopsy",
    lessonUrl: "/learn/track-3/module-5/socio3-autopsy",
    title: "We built a report button we didn't fully understand",
    story: "In Socio3, anyone could report a bad post, and enough reports would remove it. The rule was meant to compare reports with likes, so that a popular post was safe. We had a setting for that ratio, and comments that described it. But the contract never looked at the likes. Three reports removed any post. And we had missed something simpler: people couldn't delete their own posts. Many of our teachers asked the same question: if someone can't delete their own post, what is the use of that social media app?",
    lessonLearned: "Reporting and deleting are product decisions. Settle them in plain words before you deploy a contract you can't edit. Then read the code, not the comments, and test the rule with a real case: a post with a thousand likes and three reports.",
    severity: "UX & Product",
    layoutType: "code-diff",
    codeDiff: {
      before: `// Simplified from our contract
uint256 reportsPerLike = 2; // never read!

// "low engagement" (likes not checked)
if (reportCount[id] >= 3) {
  isRemoved[id] = true;
}`,
      after: `// What was missing: the author's choice.
// It hides the post in the app. The old
// record stays on the blockchain.
function hideMyPost(uint256 id) external {
  require(
    msg.sender == posts[id].author,
    "Not your post"
  );
  isRemoved[id] = true;
}`
    },
    detailsAddendum: "Even a delete button has limits here. What was written on the blockchain stays in its history, and a file stays on IPFS while anyone keeps it pinned. Tell people that before they post. Socio3 V2 has other problems too, so we are retiring it and building a better version 3."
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
            Failure log
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.04]">
            Mistakes Hub
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            The things nobody tells you. Real failures from apps I built, so you know what to catch when your AI agent writes them.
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
                  initial={prefersReduced ? false : { y: 12 }}
                  whileInView={{ y: 0 }}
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

                  {/* Closed entries stay in the page, so search engines can read them. */}
                      <motion.div
                        initial={false}
                        animate={{ height: isExpanded ? "auto" : 0 }}
                        inert={!isExpanded}
                        transition={{
                          duration: prefersReduced ? 0 : 0.24,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`overflow-hidden ${isExpanded ? "border-t border-border" : ""}`}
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
