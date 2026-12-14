"use client";

import { useState } from "react";
import {
  InteractiveFrame,
  Readout,
  DiagramNode,
} from "@/components/interactive";

const TOTAL_VALIDATORS = 12;
const REQUIRED_HONEST = 8; // 2/3 of 12 = 8 (66.7%)
const DEFAULT_OFFLINE = 2;

export default function ConsensusThresholdDiagram() {
  const [offlineCount, setOfflineCount] = useState(DEFAULT_OFFLINE);

  const honestCount = TOTAL_VALIDATORS - offlineCount;
  const honestPct = Math.round((honestCount / TOTAL_VALIDATORS) * 100);
  const canFinalize = honestCount >= REQUIRED_HONEST;

  const handleToggleValidator = (idx: number) => {
    const isCurrentlyOffline = idx >= honestCount;
    if (isCurrentlyOffline) {
      setOfflineCount(TOTAL_VALIDATORS - (idx + 1));
    } else {
      setOfflineCount(TOTAL_VALIDATORS - idx);
    }
  };

  const handleReset = () => {
    setOfflineCount(DEFAULT_OFFLINE);
  };

  return (
    <InteractiveFrame
      title="Byzantine fault tolerance: the 2/3 finality threshold"
      helper="Drag the slider or click validators to take them offline. Finality requires at least 8 of 12 (67%)."
      onReset={handleReset}
      readout={
        <Readout tone={canFinalize ? "valid" : "invalid"}>
          {honestCount} of {TOTAL_VALIDATORS} validators online ({honestPct}%) —{" "}
          {canFinalize
            ? "meets the 2/3 threshold. New blocks finalize."
            : "below the 2/3 threshold. Finality halts until peers recover."}
        </Readout>
      }
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="bft-offline-slider"
              className="text-sm font-semibold text-text"
            >
              Offline or faulty validators
            </label>
            <span className="font-mono text-base sm:text-lg font-semibold tabular-nums text-text">
              {offlineCount} / {TOTAL_VALIDATORS}
            </span>
          </div>
          <input
            id="bft-offline-slider"
            type="range"
            aria-label="Offline or faulty validators"
            min={0}
            max={TOTAL_VALIDATORS}
            value={offlineCount}
            onChange={(e) => setOfflineCount(Number(e.target.value))}
            className="w-full h-10 accent-[var(--accent)] hover:opacity-90 active:opacity-100 disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl cursor-pointer"
          />
          <div className="flex items-center justify-between text-xs text-muted tabular-nums">
            <span>0 offline (100% online)</span>
            <span>4 offline (67% threshold)</span>
            <span>12 offline (0% online)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {Array.from({ length: TOTAL_VALIDATORS }, (_, idx) => {
            const isOnline = idx < honestCount;
            return (
              <DiagramNode
                key={idx}
                label={`Val ${idx + 1}`}
                value={isOnline ? "Honest" : "Offline"}
                state={isOnline ? (canFinalize ? "valid" : "active") : "changed"}
                onClick={() => handleToggleValidator(idx)}
                ariaPressed={!isOnline}
              />
            );
          })}
        </div>
      </div>
    </InteractiveFrame>
  );
}
