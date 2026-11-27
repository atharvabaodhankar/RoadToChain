"use client";

import { useState } from "react";
import { Bug, CheckCircle2, XCircle, ShieldAlert } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

interface AuditCase {
  id: string;
  title: string;
  severity: "Critical" | "High";
  lines: string[];
  bugLineIndex: number;
  explanation: string;
  fix: string;
}

const AUDIT_CASES: AuditCase[] = [
  {
    id: "reentrancy",
    title: "Vault.sol — ETH Withdrawal",
    severity: "Critical",
    lines: [
      "function withdraw() external {",
      "    uint256 bal = balances[msg.sender];",
      "    require(bal > 0, 'Empty');",
      "    (bool ok, ) = msg.sender.call{value: bal}('');",
      "    require(ok, 'Transfer failed');",
      "    balances[msg.sender] = 0;",
      "}",
    ],
    bugLineIndex: 3,
    explanation:
      "Line 4 sends ETH via external call BEFORE balances[msg.sender] is zeroed on line 6. A malicious contract's receive() can re-enter withdraw() repeatedly.",
    fix: "Zero balances[msg.sender] = 0 BEFORE msg.sender.call{value: bal}('') (Checks-Effects-Interactions).",
  },
  {
    id: "precision",
    title: "FeeRouter.sol — Protocol Fee Math",
    severity: "High",
    lines: [
      "function calculateFee(uint256 amount, uint256 bps) external pure returns (uint256) {",
      "    require(bps <= 1000, 'Fee too high');",
      "    uint256 unit = amount / 10_000;",
      "    return unit * bps;",
      "}",
    ],
    bugLineIndex: 2,
    explanation:
      "Line 3 divides before multiplying. In Solidity integer division, any amount < 10,000 truncates unit to 0, letting users pay 0 protocol fee!",
    fix: "Multiply before dividing: return (amount * bps) / 10_000;",
  },
  {
    id: "oracle",
    title: "LendingPool.sol — Collateral Valuation",
    severity: "Critical",
    lines: [
      "function getCollateralValue(uint256 tokenAmount) public view returns (uint256) {",
      "    (uint112 r0, uint112 r1, ) = uniswapPair.getReserves();",
      "    uint256 spotPrice = (uint256(r1) * 1e18) / uint256(r0);",
      "    return (tokenAmount * spotPrice) / 1e18;",
      "}",
    ],
    bugLineIndex: 1,
    explanation:
      "Reading instantaneous AMM spot reserves via getReserves() can be manipulated in a single flash-loan transaction to inflate collateral value and drain the pool.",
    fix: "Use a manipulation-resistant TWAP or Chainlink price feed with staleness & sequencer checks.",
  },
];

export default function AuditLab() {
  const { trackSimulatorUsage } = useProgress();
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);

  const current = AUDIT_CASES[activeIdx];
  const isCorrect = selectedLine === current.bugLineIndex;

  const handleSelectCase = (idx: number) => {
    setActiveIdx(idx);
    setSelectedLine(null);
  };

  const handleLineClick = (lineIdx: number) => {
    setSelectedLine(lineIdx);
    trackSimulatorUsage(`audit-lab:${current.id}`);
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2/40 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
        <div className="flex items-center gap-2">
          <Bug className="w-4 h-4 text-rose-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-text">
            Spot-the-Bug Solidity Audit Lab
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {AUDIT_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCase(idx)}
              className={`font-mono text-[10px] px-2.5 py-1 rounded-md border cursor-pointer transition-colors ${
                idx === activeIdx
                  ? "bg-accent text-white border-accent"
                  : "bg-bg text-muted border-border hover:text-text"
              }`}
            >
              #{idx + 1} {c.id}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-xs">
        <span className="font-bold text-text">{current.title}</span>
        <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[10px] uppercase">
          {current.severity}
        </span>
      </div>

      <p className="text-xs text-muted">
        Click the vulnerable line of Solidity below to submit your audit finding:
      </p>

      <div className="rounded-xl border border-border bg-bg overflow-hidden font-mono text-xs">
        {current.lines.map((line, idx) => {
          const isPicked = selectedLine === idx;
          const isBug = idx === current.bugLineIndex;
          let rowClass = "hover:bg-bg2/80 text-text";
          if (isPicked) {
            rowClass = isBug
              ? "bg-emerald-500/15 text-emerald-300 border-l-2 border-emerald-400"
              : "bg-rose-500/15 text-rose-300 border-l-2 border-rose-400";
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleLineClick(idx)}
              className={`w-full text-left px-3 py-1.5 flex items-center gap-3 transition-colors cursor-pointer ${rowClass}`}
            >
              <span className="text-[10px] text-dim w-4 shrink-0 select-none">
                {idx + 1}
              </span>
              <pre className="whitespace-pre-wrap break-all">{line}</pre>
            </button>
          );
        })}
      </div>

      {selectedLine !== null && (
        <div
          className={`rounded-xl border p-4 space-y-2 text-xs ${
            isCorrect
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
              : "bg-rose-500/10 border-rose-500/30 text-rose-200"
          }`}
        >
          <div className="flex items-center gap-2 font-mono font-bold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Vulnerability Confirmed (Line {current.bugLineIndex + 1})</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-400" />
                <span>Not quite — check state ordering, integer math, or external trust on another line.</span>
              </>
            )}
          </div>
          {isCorrect && (
            <>
              <p className="text-muted leading-relaxed">{current.explanation}</p>
              <div className="font-mono text-[11px] bg-bg/70 border border-border rounded-lg p-2.5 flex items-start gap-2 text-text">
                <ShieldAlert className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Fix: {current.fix}</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
