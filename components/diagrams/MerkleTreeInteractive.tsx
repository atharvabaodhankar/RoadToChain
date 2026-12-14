"use client";

import { useState, useMemo } from "react";
import {
  InteractiveFrame,
  ModeToggle,
  Readout,
  DiagramNode,
  sha256Sync,
  shortHash,
} from "@/components/interactive";
import type { NodeVisualState } from "@/components/interactive";

type MerkleMode = "tamper" | "prove";

const DEFAULT_TXS = [
  "Atharva -> Tejas: 4 ETH",
  "Esha -> Manas: 2 ETH",
  "Radhika -> Sakshi: 9 ETH",
  "Tejas -> Atharva: 1 ETH",
];

function computeTree(txs: string[]) {
  const leaves = txs.map((tx) => sha256Sync(tx));
  const h01 = sha256Sync(leaves[0] + leaves[1]);
  const h23 = sha256Sync(leaves[2] + leaves[3]);
  const root = sha256Sync(h01 + h23);
  return { leaves, h01, h23, root };
}

export default function MerkleTreeInteractive() {
  const [mode, setMode] = useState<MerkleMode>("tamper");
  const [txs, setTxs] = useState<string[]>(DEFAULT_TXS);
  const [selectedLeaf, setSelectedLeaf] = useState<number>(2);

  const baseline = useMemo(() => computeTree(DEFAULT_TXS), []);
  const current = useMemo(() => computeTree(txs), [txs]);

  const handleReset = () => {
    setTxs(DEFAULT_TXS);
    setSelectedLeaf(2);
  };

  const leafChanged = current.leaves.map((h, i) => h !== baseline.leaves[i]);
  const h01Changed = current.h01 !== baseline.h01;
  const h23Changed = current.h23 !== baseline.h23;
  const rootChanged = current.root !== baseline.root;

  const changedCount =
    leafChanged.filter(Boolean).length +
    (h01Changed ? 1 : 0) +
    (h23Changed ? 1 : 0) +
    (rootChanged ? 1 : 0);

  const isTargetLeftBranch = selectedLeaf < 2;
  const siblingLeafIdx = selectedLeaf % 2 === 0 ? selectedLeaf + 1 : selectedLeaf - 1;
  const siblingBranchName = isTargetLeftBranch ? "Hash 23" : "Hash 01";
  const targetParentName = isTargetLeftBranch ? "Hash 01" : "Hash 23";

  const getTamperState = (changed: boolean): NodeVisualState =>
    changed ? "changed" : "idle";

  const getProofLeafState = (idx: number): NodeVisualState => {
    if (idx === selectedLeaf) return "active";
    if (idx === siblingLeafIdx) return "proof";
    return "idle";
  };

  const getProofParentState = (isLeft: boolean): NodeVisualState => {
    if (isLeft === isTargetLeftBranch) return "idle";
    return "proof";
  };

  const readoutText =
    mode === "tamper"
      ? changedCount === 0
        ? "All 7 hashes match the committed block."
        : `${changedCount} of 7 hashes changed. The other ${7 - changedCount} stayed put.`
      : `To prove Tx ${selectedLeaf} against the Merkle Root, download only 2 sibling hashes (Hash ${siblingLeafIdx} and ${siblingBranchName}) instead of all 4 transactions.`;

  const readoutTone =
    mode === "tamper"
      ? changedCount > 0
        ? "invalid"
        : "valid"
      : "accent";

  return (
    <InteractiveFrame
      title="Merkle tree: tamper detection & compact proofs"
      helper={
        mode === "tamper"
          ? "Edit any transaction below to watch which hashes break up to the root."
          : "Select any transaction to see the minimum sibling hashes needed to prove inclusion."
      }
      onReset={handleReset}
      controls={
        <ModeToggle
          ariaLabel="Merkle tree interaction mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "tamper", label: "Tamper" },
            { value: "prove", label: "Prove" },
          ]}
        />
      }
      readout={<Readout tone={readoutTone}>{readoutText}</Readout>}
    >
      <div className="space-y-6">
        {/* Level 2: Merkle Root */}
        <div className="max-w-sm mx-auto">
          <DiagramNode
            label="Merkle Root"
            meta={
              mode === "tamper"
                ? rootChanged
                  ? "Changed"
                  : "Original"
                : "Block header"
            }
            value={shortHash(current.root)}
            fullValue={current.root}
            state={
              mode === "tamper"
                ? rootChanged
                  ? "changed"
                  : "valid"
                : "active"
            }
          />
        </div>

        {/* Connector lines Root -> Branch */}
        <svg viewBox="0 0 600 32" className="w-full h-8 hidden sm:block" aria-hidden="true">
          <line
            x1="300"
            y1="0"
            x2="150"
            y2="32"
            stroke={
              mode === "tamper" && h01Changed
                ? "var(--dg-danger)"
                : mode === "prove" && isTargetLeftBranch
                  ? "var(--accent)"
                  : "var(--border)"
            }
            strokeWidth={
              (mode === "tamper" && h01Changed) || (mode === "prove" && isTargetLeftBranch)
                ? 2
                : 1
            }
          />
          <line
            x1="300"
            y1="0"
            x2="450"
            y2="32"
            stroke={
              mode === "tamper" && h23Changed
                ? "var(--dg-danger)"
                : mode === "prove" && !isTargetLeftBranch
                  ? "var(--accent)"
                  : "var(--border)"
            }
            strokeWidth={
              (mode === "tamper" && h23Changed) || (mode === "prove" && !isTargetLeftBranch)
                ? 2
                : 1
            }
          />
        </svg>

        {/* Level 1: Pair Hashes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DiagramNode
            label="Hash 01"
            meta={
              mode === "prove"
                ? isTargetLeftBranch
                  ? `Computed (${targetParentName})`
                  : "Proof sibling"
                : h01Changed
                  ? "Changed"
                  : "Unchanged"
            }
            value={shortHash(current.h01)}
            fullValue={current.h01}
            state={
              mode === "tamper"
                ? getTamperState(h01Changed)
                : getProofParentState(true)
            }
          />
          <DiagramNode
            label="Hash 23"
            meta={
              mode === "prove"
                ? !isTargetLeftBranch
                  ? `Computed (${targetParentName})`
                  : "Proof sibling"
                : h23Changed
                  ? "Changed"
                  : "Unchanged"
            }
            value={shortHash(current.h23)}
            fullValue={current.h23}
            state={
              mode === "tamper"
                ? getTamperState(h23Changed)
                : getProofParentState(false)
            }
          />
        </div>

        {/* Level 0: Leaf Hashes + Editable Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {txs.map((tx, idx) => {
            const hash = current.leaves[idx];
            const nodeState =
              mode === "tamper"
                ? getTamperState(leafChanged[idx])
                : getProofLeafState(idx);

            const metaLabel =
              mode === "tamper"
                ? leafChanged[idx]
                  ? "Edited"
                  : "Original"
                : idx === selectedLeaf
                  ? "Target"
                  : idx === siblingLeafIdx
                    ? "Proof sibling"
                    : "Not needed";

            return (
              <div key={idx} className="space-y-2">
                <DiagramNode
                  label={`Hash ${idx}`}
                  meta={metaLabel}
                  value={shortHash(hash)}
                  fullValue={hash}
                  state={nodeState}
                  onClick={mode === "prove" ? () => setSelectedLeaf(idx) : undefined}
                  ariaPressed={mode === "prove" ? idx === selectedLeaf : undefined}
                />

                {mode === "tamper" ? (
                  <div>
                    <label htmlFor={`merkle-tx-${idx}`} className="sr-only">
                      Transaction {idx}
                    </label>
                    <input
                      id={`merkle-tx-${idx}`}
                      type="text"
                      aria-label={`Transaction ${idx}`}
                      value={tx}
                      onChange={(e) => {
                        const next = [...txs];
                        next[idx] = e.target.value;
                        setTxs(next);
                      }}
                      className={`w-full min-h-10 rounded-xl px-4 py-2 font-mono text-xs text-text bg-bg2 hover:border-border2 active:border-accent disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors motion-reduce:transition-none ${
                        leafChanged[idx]
                          ? "border-2 border-danger"
                          : "border border-border focus:border-accent"
                      }`}
                    />
                  </div>
                ) : (
                  <p className="font-mono text-xs text-muted px-2 truncate" title={tx}>
                    {tx}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </InteractiveFrame>
  );
}
