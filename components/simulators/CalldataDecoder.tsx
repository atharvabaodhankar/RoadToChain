"use client";

import { useState, useMemo } from "react";
import { Binary, Sparkles } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

const PRESETS = [
  {
    label: "ERC-20 transfer(address,uint256)",
    calldata:
      "0xa9059cbb000000000000000000000000d8da6bf26964af9d7eed9e03e53415d37aa960450000000000000000000000000000000000000000000000056bc75e2d63100000",
  },
  {
    label: "ERC-20 approve(address,uint256)",
    calldata:
      "0x095ea7b30000000000000000000000007a250d5630b4cf539739df2c5dacb4c659f2488dffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
  },
];

const KNOWN_SELECTORS: Record<string, string> = {
  "0xa9059cbb": "transfer(address,uint256)",
  "0x095ea7b3": "approve(address,uint256)",
  "0x23b872dd": "transferFrom(address,address,uint256)",
  "0x70a08231": "balanceOf(address)",
};

export default function CalldataDecoder() {
  const { trackSimulatorUsage } = useProgress();
  const [raw, setRaw] = useState(PRESETS[0].calldata);

  const parsed = useMemo(() => {
    const clean = raw.trim().toLowerCase().replace(/^0x/, "");
    if (!/^[0-9a-f]*$/.test(clean) || clean.length < 8) {
      return { valid: false, selector: "", words: [] as string[] };
    }
    const selector = "0x" + clean.slice(0, 8);
    const body = clean.slice(8);
    const words: string[] = [];
    for (let i = 0; i < body.length; i += 64) {
      words.push(body.slice(i, i + 64).padEnd(64, "0"));
    }
    return { valid: true, selector, words };
  }, [raw]);

  const handlePreset = (data: string) => {
    setRaw(data);
    trackSimulatorUsage("calldata-decoder");
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2/40 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
        <div className="flex items-center gap-2">
          <Binary className="w-4 h-4 text-accent" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-text">
            ABI & Calldata Byte-Decoder
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => handlePreset(p.calldata)}
              className="font-mono text-[10px] px-2.5 py-1 rounded-md border border-border bg-bg hover:border-accent/50 text-muted hover:text-text transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={raw}
        onChange={(e) => {
          setRaw(e.target.value);
          trackSimulatorUsage("calldata-decoder");
        }}
        rows={3}
        placeholder="Paste 0x-prefixed calldata..."
        className="w-full rounded-xl bg-bg border border-border p-3 font-mono text-xs text-text focus:outline-none focus:border-accent/60"
      />

      {parsed.valid ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-3 flex items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] uppercase text-purple-400">
                4-Byte Function Selector
              </div>
              <div className="font-mono text-sm font-bold text-text">
                {parsed.selector}
              </div>
            </div>
            <div className="font-mono text-xs text-purple-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{KNOWN_SELECTORS[parsed.selector] || "Custom Signature"}</span>
            </div>
          </div>

          <div className="space-y-2">
            {parsed.words.map((word, idx) => {
              const looksLikeAddress = word.startsWith("000000000000000000000000") && word.slice(24) !== "0".repeat(40);
              const asBigInt = BigInt("0x" + word).toString();
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-bg/70 p-3 space-y-1 font-mono text-xs"
                >
                  <div className="flex items-center justify-between text-[10px] text-dim">
                    <span>Word #{idx} (32 bytes · offset 0x{(4 + idx * 32).toString(16).padStart(2, "0")})</span>
                    <span className="text-emerald-400">
                      {looksLikeAddress ? "address" : "uint256 / bytes32"}
                    </span>
                  </div>
                  <div className="break-all text-muted text-[11px]">0x{word}</div>
                  <div className="text-[11px] text-text pt-1">
                    {looksLikeAddress
                      ? `Decoded Address: 0x${word.slice(24)}`
                      : `Decoded uint256: ${asBigInt}`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="font-mono text-xs text-rose-400">
          Enter valid hex calldata (at least 4 bytes / 8 hex chars).
        </div>
      )}
    </div>
  );
}
