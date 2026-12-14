"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  InteractiveFrame,
  ModeToggle,
  Readout,
  DiagramNode,
  sha256Sync,
  shortHash,
} from "@/components/interactive";

type StorageMode = "distributed" | "single";

const NODE_NAMES = ["Node A", "Node B", "Node C", "Node D"];
const INITIAL_BLOCKS = 3;
const MAX_BLOCKS = 6;

export default function WhereIsBlockchainStored() {
  const [mode, setMode] = useState<StorageMode>("distributed");
  const [blockCount, setBlockCount] = useState(INITIAL_BLOCKS);
  const [tamperedNodes, setTamperedNodes] = useState<number[]>([]);
  const [propagatingStep, setPropagatingStep] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const canonicalHash = useMemo(
    () => sha256Sync(`canonical-chain-height-${blockCount}`),
    [blockCount]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleAddBlock = () => {
    if (blockCount >= MAX_BLOCKS) return;
    const nextHeight = blockCount + 1;
    setBlockCount(nextHeight);

    if (mode === "distributed") {
      if (timerRef.current) clearInterval(timerRef.current);
      setPropagatingStep(0);
      let step = 0;
      timerRef.current = setInterval(() => {
        step += 1;
        if (step >= NODE_NAMES.length) {
          if (timerRef.current) clearInterval(timerRef.current);
          setPropagatingStep(null);
        } else {
          setPropagatingStep(step);
        }
      }, 180);
    }
  };

  const toggleTamperNode = (idx: number) => {
    setTamperedNodes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleReset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPropagatingStep(null);
    setBlockCount(INITIAL_BLOCKS);
    setTamperedNodes([]);
  };

  const honestCount = NODE_NAMES.length - tamperedNodes.length;
  const majorityHolds = honestCount > tamperedNodes.length;

  const singleTampered = tamperedNodes.includes(0);

  const readoutTone =
    mode === "single"
      ? singleTampered
        ? "invalid"
        : "valid"
      : majorityHolds
        ? tamperedNodes.length > 0
          ? "accent"
          : "valid"
        : "invalid";

  const readoutText =
    mode === "single"
      ? singleTampered
        ? `The single database was altered (hash ${shortHash(sha256Sync(`tampered-${blockCount}`))}). No backup copy exists to catch it.`
        : `One database holds all ${blockCount} blocks (hash ${shortHash(canonicalHash)}). Click it to corrupt the only copy.`
      : tamperedNodes.length === 0
        ? `All ${NODE_NAMES.length} full nodes store identical copies up to Block #${blockCount} (hash ${shortHash(canonicalHash)}).`
        : majorityHolds
          ? `${tamperedNodes.length} node tampered — ${honestCount} of ${NODE_NAMES.length} honest nodes agree on hash ${shortHash(canonicalHash)} and reject the rogue copy.`
          : `${tamperedNodes.length} of ${NODE_NAMES.length} nodes corrupted — no honest majority remains to prove canonical state.`;

  return (
    <InteractiveFrame
      title="Where the blockchain actually lives"
      helper={
        mode === "distributed"
          ? "Add blocks to propagate them across all 4 nodes, or click any node to corrupt its copy."
          : "Compare a single company database against 4 independent full nodes."
      }
      onReset={handleReset}
      controls={
        <div className="flex items-center gap-2 flex-wrap">
          <ModeToggle
            ariaLabel="Storage model"
            value={mode}
            onChange={(next) => {
              setMode(next);
              setTamperedNodes([]);
            }}
            options={[
              { value: "distributed", label: "4 Full Nodes" },
              { value: "single", label: "Single Server" },
            ]}
          />
          <button
            type="button"
            onClick={handleAddBlock}
            disabled={blockCount >= MAX_BLOCKS}
            className="min-h-10 px-4 rounded-xl bg-accent text-white text-sm font-semibold hover:opacity-90 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            {blockCount >= MAX_BLOCKS ? `Max ${MAX_BLOCKS} blocks` : `Add Block #${blockCount + 1}`}
          </button>
        </div>
      }
      readout={<Readout tone={readoutTone}>{readoutText}</Readout>}
    >
      {mode === "single" ? (
        <div className="max-w-md mx-auto">
          <DiagramNode
            label="Central Database"
            meta={singleTampered ? "Corrupted (click to restore)" : "Click to tamper"}
            value={`Blocks 1-${blockCount} · ${shortHash(
              singleTampered ? sha256Sync(`tampered-${blockCount}`) : canonicalHash
            )}`}
            fullValue={singleTampered ? sha256Sync(`tampered-${blockCount}`) : canonicalHash}
            state={singleTampered ? "changed" : "valid"}
            onClick={() => toggleTamperNode(0)}
            ariaPressed={singleTampered}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NODE_NAMES.map((name, idx) => {
            const isTampered = tamperedNodes.includes(idx);
            const nodeHash = isTampered
              ? sha256Sync(`tampered-node-${idx}-${blockCount}`)
              : canonicalHash;
            const isSyncing = propagatingStep !== null && idx > propagatingStep;

            return (
              <DiagramNode
                key={name}
                label={name}
                meta={
                  isTampered
                    ? "Corrupted"
                    : isSyncing
                      ? "Syncing"
                      : `${blockCount} blocks`
                }
                value={shortHash(nodeHash)}
                fullValue={nodeHash}
                state={
                  isTampered
                    ? "changed"
                    : isSyncing
                      ? "active"
                      : majorityHolds
                        ? "valid"
                        : "idle"
                }
                onClick={() => toggleTamperNode(idx)}
                ariaPressed={isTampered}
              />
            );
          })}
        </div>
      )}
    </InteractiveFrame>
  );
}
