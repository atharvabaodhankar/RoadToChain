"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProgress } from "@/app/context/ProgressContext";

// Measured on the NaiveVoting contract from Track 1 (Solidity 0.8.28):
// 58,601 gas with 1 earlier voter, 1,050,515 with 400, 2,542,115 with 1,000.
const TX_GAS_LIMIT = 16_777_216; // Ethereum's cap for one transaction
const BASE_VOTE_GAS = 56_000;
const GAS_PER_EARLIER_VOTER = 2_486;
const MAX_VOTERS = 10_000;

const scenarios = [
  { label: "5 voters", voters: 5, description: "The loop is so short that nobody notices it." },
  { label: "100 voters", voters: 100, description: "Most of the gas already goes to reading other people's entries." },
  { label: "400 voters", voters: 400, description: "One vote now costs about 18 times as much as the first one." },
  { label: "1,000 voters", voters: 1_000, description: "It still works, but each voter pays for a thousand reads." },
  { label: "7,000 voters", voters: 7_000, description: "The loop no longer fits in one transaction." },
];

function formatGas(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return `${n}`;
}

export default function GasSimulator() {
  const { trackSimulatorUsage } = useProgress();
  const [voterCount, setVoterCount] = useState(5);
  const [reverted, setReverted] = useState(false);
  const [animating, setAnimating] = useState(false);
  const prevVoters = useRef(voterCount);

  useEffect(() => {
    trackSimulatorUsage("gas");
  }, [trackSimulatorUsage]);

  const loopGas = voterCount * GAS_PER_EARLIER_VOTER;
  const totalGas = BASE_VOTE_GAS + loopGas;
  const fillPct = Math.min((totalGas / TX_GAS_LIMIT) * 100, 100);
  const isReverted = totalGas > TX_GAS_LIMIT;
  const isDanger = fillPct > 70;
  const isWarning = fillPct > 40 && !isDanger;

  useEffect(() => {
    if (isReverted && !reverted) {
      setAnimating(true);
      setTimeout(() => {
        setReverted(true);
        setAnimating(false);
      }, 600);
    } else if (!isReverted && reverted) {
      setReverted(false);
    }
    prevVoters.current = voterCount;
  }, [isReverted, reverted, voterCount]);

  const barColor = reverted
    ? "#ef4444"
    : isDanger
    ? "#f97316"
    : isWarning
    ? "#f59e0b"
    : "#22c55e";

  const activeScenario = scenarios.reduce((prev, curr) =>
    Math.abs(curr.voters - voterCount) < Math.abs(prev.voters - voterCount) ? curr : prev
  );

  return (
    <div className="my-8 rounded-xl border border-border bg-bg overflow-hidden font-mono">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-5 py-3 bg-bg2">
        <div className="flex items-center gap-2.5">
          <span className={`h-2 w-2 rounded-full ${reverted ? "bg-red-500 animate-pulse" : "bg-emerald-500"}`} />
          <span className="text-xs font-semibold text-muted uppercase tracking-wider">
            Gas Simulator: What One Vote Costs
          </span>
        </div>
        <span className="text-[10px] text-dim uppercase">
          {reverted ? "REVERTED" : "FITS IN ONE TRANSACTION"}
        </span>
      </div>

      <div className="p-5 space-y-5">
        {/* Slider */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-muted">People who voted before you</label>
            <span className="text-sm font-bold text-text">{voterCount.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={1}
            max={MAX_VOTERS}
            step={1}
            value={voterCount}
            onChange={(e) => setVoterCount(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, ${barColor} 0%, ${barColor} ${(voterCount / MAX_VOTERS) * 100}%, var(--border) ${(voterCount / MAX_VOTERS) * 100}%, var(--border) 100%)`,
            }}
          />
          <div className="flex justify-between text-[10px] text-dim mt-1">
            <span>1</span>
            <span className="text-amber-500">~6,700 → revert</span>
            <span>10,000</span>
          </div>
        </div>

        {/* Gas meter */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted">Share of the gas one transaction may use</span>
            <span className="text-xs font-bold" style={{ color: barColor }}>
              {fillPct.toFixed(1)}%
            </span>
          </div>
          <div className="h-5 w-full rounded-full bg-bg3 border border-border overflow-hidden relative">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: barColor }}
              animate={{ width: `${Math.min(fillPct, 100)}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
            {animating && (
              <motion.div
                className="absolute inset-0 bg-red-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0, 1, 0] }}
                transition={{ duration: 0.6 }}
              />
            )}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Your vote", value: formatGas(BASE_VOTE_GAS), sub: "always about the same" },
            { label: "The loop", value: formatGas(loopGas), sub: "reads every earlier voter" },
            { label: "Total gas", value: formatGas(totalGas), sub: `limit ${formatGas(TX_GAS_LIMIT)}` },
            { label: "With a mapping", value: "58K", sub: "for any number of voters" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-border bg-bg3 p-3">
              <div className="text-[10px] text-dim uppercase mb-1">{stat.label}</div>
              <div className="text-base font-bold text-text">{stat.value}</div>
              <div className="text-[10px] text-dim">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Revert / Status banner */}
        <AnimatePresence mode="wait">
          {reverted ? (
            <motion.div
              key="reverted"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-lg border border-red-500/20 bg-red-500/5 dark:border-red-800/60 dark:bg-red-950/40 p-4"
            >
              <div className="flex items-start gap-2.5">
                <span className="text-red-650 dark:text-red-400 text-lg leading-none mt-0.5">✖</span>
                <div>
                  <div className="text-xs font-bold text-red-600 dark:text-red-400 mb-1">
                    TRANSACTION REVERTED — OUT OF GAS
                  </div>
                  <div className="text-[11px] text-red-700 dark:text-red-300/80 leading-relaxed">
                    The vote looped over {voterCount.toLocaleString()} earlier voters, at about 2,500 gas each.
                    It needs {formatGas(totalGas)} gas, and one Ethereum transaction may use at most {formatGas(TX_GAS_LIMIT)}.
                    The transaction failed. <span className="text-red-600 dark:text-red-400 font-bold">You still paid the gas.</span>
                  </div>
                  <div className="mt-2 text-[10px] text-red-700/60 dark:text-red-400/60 italic">
                    From here on nobody can vote, whatever fee they offer.
                  </div>
                </div>
              </div>
            </motion.div>
          ) : isDanger ? (
            <motion.div
              key="danger"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-lg border border-orange-500/20 bg-orange-500/5 dark:border-orange-800/60 dark:bg-orange-950/30 p-4"
            >
              <div className="text-[11px] text-orange-700 dark:text-orange-300/80 leading-relaxed">
                <span className="text-orange-600 dark:text-orange-400 font-bold">⚠ Danger zone.</span> At {voterCount.toLocaleString()} voters you are using {fillPct.toFixed(0)}% of the gas one transaction may use, for a single vote. Every new voter pushes it closer to the wall.
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ok"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 dark:border-emerald-800/40 dark:bg-emerald-950/20 p-3"
            >
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400/80">
                ✓ The vote goes through after {voterCount.toLocaleString()} earlier voters. {activeScenario.description}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scenario quick-jump pills */}
        <div>
          <div className="text-[10px] text-dim uppercase mb-2">Quick scenarios</div>
          <div className="flex flex-wrap gap-2">
            {scenarios.map((s) => (
              <button
                key={s.voters}
                onClick={() => {
                  setVoterCount(s.voters);
                  trackSimulatorUsage("gas");
                }}
                className={`rounded px-3 py-1.5 text-[11px] border transition-all ${
                  voterCount === s.voters
                    ? "border-accent/60 bg-accent/10 text-accent"
                    : "border-border bg-bg3 text-muted hover:border-border2 hover:text-text"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fix note */}
        <div className="border-t border-border pt-4">
          <div className="text-[10px] text-dim uppercase mb-2">The fix</div>
          <div className="text-[11px] text-muted leading-relaxed">
            Ask a <span className="text-emerald-400">mapping(address =&gt; bool)</span> whether this one person has voted. That is one read, however many people voted before. Keep the running total in a counter, and let events hold the history.
          </div>
        </div>
      </div>
    </div>
  );
}
