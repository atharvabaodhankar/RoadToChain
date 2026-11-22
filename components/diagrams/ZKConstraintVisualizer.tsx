"use client";

import { useState } from "react";
import { ShieldAlert, ShieldCheck, Cpu } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

export default function ZKConstraintVisualizer() {
  const { trackSimulatorUsage } = useProgress();
  const [mode, setMode] = useState<"safe" | "underconstrained">("underconstrained");
  const [inputX, setInputX] = useState(5);
  const [forgedOut, setForgedOut] = useState(999);

  const honestOut = inputX * inputX;
  const activeOut = mode === "underconstrained" ? forgedOut : honestOut;
  const constraintHolds = mode === "underconstrained" ? true : activeOut === inputX * inputX;

  const handleModeChange = (next: "safe" | "underconstrained") => {
    setMode(next);
    trackSimulatorUsage("zk-constraint-visualizer");
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2/40 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-pink-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-text">
            R1CS Witness vs Constraint Lab
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleModeChange("underconstrained")}
            className={`font-mono text-[11px] px-3 py-1 rounded-lg border cursor-pointer ${
              mode === "underconstrained"
                ? "bg-rose-500/15 text-rose-400 border-rose-500/40"
                : "bg-bg text-muted border-border"
            }`}
          >
            Vulnerable (&lt;--)
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("safe")}
            className={`font-mono text-[11px] px-3 py-1 rounded-lg border cursor-pointer ${
              mode === "safe"
                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/40"
                : "bg-bg text-muted border-border"
            }`}
          >
            Constrained (&lt;==)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-bg/70 p-4 space-y-3">
          <label className="block font-mono text-[11px] text-muted">
            Private Input <code className="text-text">x</code>:
            <input
              type="number"
              value={inputX}
              onChange={(e) => setInputX(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-lg bg-bg2 border border-border px-3 py-1.5 font-mono text-xs text-text"
            />
          </label>

          <label className="block font-mono text-[11px] text-muted">
            Prover&apos;s Claimed Output <code className="text-text">out</code>:
            <input
              type="number"
              value={activeOut}
              disabled={mode === "safe"}
              onChange={(e) => {
                setForgedOut(Number(e.target.value) || 0);
                trackSimulatorUsage("zk-constraint-visualizer");
              }}
              className="mt-1 w-full rounded-lg bg-bg2 border border-border px-3 py-1.5 font-mono text-xs text-text disabled:opacity-60"
            />
          </label>
        </div>

        <div className="rounded-xl border border-border bg-bg/70 p-4 flex flex-col justify-between space-y-3 font-mono text-xs">
          <div>
            <div className="text-[10px] uppercase text-dim mb-1">R1CS Constraint Check</div>
            {mode === "underconstrained" ? (
              <div className="text-amber-400">0 === 0 (No constraint enforced!)</div>
            ) : (
              <div className="text-emerald-400">
                {inputX} * {inputX} === {activeOut}
              </div>
            )}
          </div>

          <div
            className={`rounded-lg border p-3 flex items-start gap-2 text-[11px] ${
              mode === "underconstrained" && forgedOut !== honestOut
                ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
                : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
            }`}
          >
            {mode === "underconstrained" && forgedOut !== honestOut ? (
              <>
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>
                  EXPLOIT: Verifier returned <strong>TRUE</strong> for forged output {forgedOut} (expected {honestOut})!
                </span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                <span>
                  {constraintHolds
                    ? `Proof valid: ${inputX}² = ${activeOut}`
                    : "Proof rejected by R1CS"}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
