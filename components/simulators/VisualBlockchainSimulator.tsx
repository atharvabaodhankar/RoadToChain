"use client";

import { useState, useMemo } from "react";
import {
  InteractiveFrame,
  Readout,
  sha256Sync,
  shortHash,
} from "@/components/interactive";
import { useProgress } from "@/app/context/ProgressContext";

interface BlockItem {
  id: number;
  data: string;
  storedPrevHash: string;
  committedHash: string;
}

const DEFAULT_DATA = [
  "Genesis state: 100 ETH minted",
  "Atharva -> Tejas: 12 ETH",
  "Esha -> Sakshi: 4 ETH",
];

function buildCanonicalChain(dataList: string[]): BlockItem[] {
  const result: BlockItem[] = [];
  let prev = "0".repeat(64);
  for (let i = 0; i < dataList.length; i++) {
    const committed = sha256Sync(`${i}:${prev}:${dataList[i]}`);
    result.push({
      id: i,
      data: dataList[i],
      storedPrevHash: prev,
      committedHash: committed,
    });
    prev = committed;
  }
  return result;
}

export default function VisualBlockchainSimulator() {
  const { trackSimulatorUsage } = useProgress();
  const [blocks, setBlocks] = useState<BlockItem[]>(() =>
    buildCanonicalChain(DEFAULT_DATA)
  );

  const evaluated = useMemo(() => {
    let brokenUpstream = false;
    return blocks
      .map((b) => ({
        ...b,
        liveHash: sha256Sync(`${b.id}:${b.storedPrevHash}:${b.data}`),
      }))
      .map((b, idx, arr) => {
      const prevActualHash = idx === 0 ? "0".repeat(64) : arr[idx - 1].liveHash;
      const hashTampered = b.liveHash !== b.committedHash;
      const prevMismatch = b.storedPrevHash !== prevActualHash;
      if (hashTampered || prevMismatch) brokenUpstream = true;
      return {
        ...b,
        hashTampered,
        prevMismatch,
        isBroken: brokenUpstream,
      };
    });
  }, [blocks]);

  const brokenCount = evaluated.filter((b) => b.isBroken).length;

  const handleEditData = (idx: number, nextData: string) => {
    setBlocks((prev) =>
      prev.map((b, i) => (i === idx ? { ...b, data: nextData } : b))
    );
    trackSimulatorUsage("visual-blockchain");
  };

  const handleMineBlock = () => {
    if (blocks.length >= 6) return;
    const last = evaluated[evaluated.length - 1];
    const nextId = blocks.length;
    const nextData = `Radhika -> Manas: ${nextId * 3} ETH`;
    const nextHash = sha256Sync(`${nextId}:${last.liveHash}:${nextData}`);
    setBlocks((prev) => [
      ...prev,
      {
        id: nextId,
        data: nextData,
        storedPrevHash: last.liveHash,
        committedHash: nextHash,
      },
    ]);
    trackSimulatorUsage("visual-blockchain");
  };

  const handleReset = () => {
    setBlocks(buildCanonicalChain(DEFAULT_DATA));
  };

  const readoutTone = brokenCount > 0 ? "invalid" : "valid";
  const readoutText =
    brokenCount === 0
      ? `All ${evaluated.length} blocks link cleanly. Every prevHash matches the block before it.`
      : `${brokenCount} of ${evaluated.length} blocks failed verification because changing earlier data breaks every downstream prevHash link.`;

  return (
    <InteractiveFrame
      title="Hash chain: edit a block to break downstream links"
      helper="Change any block's transaction text. Each block commits to the hash of the one before it."
      onReset={handleReset}
      controls={
        <button
          type="button"
          onClick={handleMineBlock}
          disabled={blocks.length >= 6 || brokenCount > 0}
          className="min-h-10 px-4 rounded-xl bg-accent text-white text-sm font-semibold hover:opacity-90 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          {blocks.length >= 6 ? "Max 6 blocks" : `Mine Block #${blocks.length}`}
        </button>
      }
      readout={<Readout tone={readoutTone}>{readoutText}</Readout>}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {evaluated.map((block) => {
          const borderClass = block.isBroken
            ? "border-2 border-danger"
            : "border-2 border-success";

          return (
            <div
              key={block.id}
              className={`rounded-xl bg-bg p-4 space-y-4 transition-colors duration-200 motion-reduce:transition-none ${borderClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-semibold text-text">
                  Block #{block.id}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    block.isBroken ? "text-danger" : "text-success"
                  }`}
                >
                  {block.isBroken ? "Broken link" : "Valid"}
                </span>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor={`block-data-${block.id}`}
                  className="block text-xs font-semibold text-muted"
                >
                  Data
                </label>
                <input
                  id={`block-data-${block.id}`}
                  type="text"
                  aria-label={`Block ${block.id} transaction data`}
                  value={block.data}
                  onChange={(e) => handleEditData(block.id, e.target.value)}
                  className="w-full min-h-10 rounded-xl border border-border bg-bg2 px-3 py-2 font-mono text-xs text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>

              <div className="space-y-2 pt-2 border-t border-border">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted">Prev hash</span>
                  <span
                    title={block.storedPrevHash}
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      block.prevMismatch ? "text-danger" : "text-muted"
                    }`}
                  >
                    {shortHash(block.storedPrevHash)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-muted">Block hash</span>
                  <span
                    title={block.liveHash}
                    className={`font-mono text-base font-semibold tabular-nums ${
                      block.hashTampered ? "text-danger" : "text-success"
                    }`}
                  >
                    {shortHash(block.liveHash)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </InteractiveFrame>
  );
}
