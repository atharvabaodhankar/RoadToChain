"use client";

import { useState, useEffect } from "react";
import { KeyRound, ShieldCheck, AlertTriangle } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return (
    "0x" +
    Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  );
}

export default function EIP712Inspector() {
  const { trackSimulatorUsage } = useProgress();
  const [chainId, setChainId] = useState("1");
  const [verifyingContract, setVerifyingContract] = useState(
    "0x000000000022D473030F116dDEE9F6B43aC78BA3"
  );
  const [nonce, setNonce] = useState("0");
  const [domainHash, setDomainHash] = useState("");
  const [finalDigest, setFinalDigest] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function compute() {
      const dHash = await sha256Hex(`RoadToChain:1:${chainId}:${verifyingContract}`);
      const sHash = await sha256Hex(`Permit(owner,spender,value,nonce=${nonce})`);
      const digest = await sha256Hex(`0x1901:${dHash}:${sHash}`);
      if (!cancelled) {
        setDomainHash(dHash);
        setFinalDigest(digest);
      }
    }
    compute();
    return () => {
      cancelled = true;
    };
  }, [chainId, verifyingContract, nonce]);

  const missingChainGuard = !chainId || chainId === "0";

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2/40 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-border/50 pb-3">
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-orange-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-text">
            EIP-712 Domain Separator & Digest Inspector
          </span>
        </div>
        <span className="font-mono text-[10px] text-dim">0x1901 Prefix</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <label className="block space-y-1">
          <span className="text-[10px] uppercase text-dim">chainId</span>
          <select
            value={chainId}
            onChange={(e) => {
              setChainId(e.target.value);
              trackSimulatorUsage("eip712-inspector");
            }}
            className="w-full rounded-lg bg-bg border border-border px-2.5 py-2 text-text"
          >
            <option value="1">1 (Ethereum Mainnet)</option>
            <option value="137">137 (Polygon PoS)</option>
            <option value="8453">8453 (Base)</option>
            <option value="0">0 (UNSAFE: Omitted)</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[10px] uppercase text-dim">verifyingContract</span>
          <input
            type="text"
            value={verifyingContract}
            onChange={(e) => {
              setVerifyingContract(e.target.value);
              trackSimulatorUsage("eip712-inspector");
            }}
            className="w-full rounded-lg bg-bg border border-border px-2.5 py-2 text-text"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-[10px] uppercase text-dim">nonce</span>
          <input
            type="number"
            min={0}
            value={nonce}
            onChange={(e) => {
              setNonce(e.target.value);
              trackSimulatorUsage("eip712-inspector");
            }}
            className="w-full rounded-lg bg-bg border border-border px-2.5 py-2 text-text"
          />
        </label>
      </div>

      <div className="space-y-2 font-mono text-[11px]">
        <div className="rounded-lg bg-bg/70 border border-border p-3">
          <div className="text-[10px] text-dim uppercase">DOMAIN_SEPARATOR</div>
          <div className="text-orange-300 break-all">{domainHash || "computing..."}</div>
        </div>
        <div className="rounded-lg bg-bg/70 border border-border p-3">
          <div className="text-[10px] text-dim uppercase">Final EIP-712 Digest</div>
          <div className="text-emerald-300 break-all">{finalDigest || "computing..."}</div>
        </div>
      </div>

      <div
        className={`rounded-lg border p-3 font-mono text-[11px] flex items-center gap-2 ${
          missingChainGuard
            ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
            : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
        }`}
      >
        {missingChainGuard ? (
          <>
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>Cross-chain replay vulnerability: chainId is 0 / omitted from domain separator!</span>
          </>
        ) : (
          <>
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Domain-bound to chainId {chainId} and nonce #{nonce}.</span>
          </>
        )}
      </div>
    </div>
  );
}
