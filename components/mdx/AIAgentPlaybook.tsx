"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import { RtcAgentIcon, RtcShieldIcon, RtcWarningIcon } from "@/components/ui/RtcIcons";

interface AIAgentPlaybookProps {
  title?: string;
  prompt: string;
  watchFor?: string[];
  deployChecks?: string[];
}

const DEFAULT_DEPLOY_CHECKS = [
  "Test on a public testnet (Sepolia / Base Sepolia / Polygon Amoy) before touching mainnet.",
  "Confirm private keys and RPC secrets stay in .env.local and are listed in .gitignore.",
  "Verify the compiled contract on the block explorer and check gas/paymaster sponsorship.",
];

export default function AIAgentPlaybook({
  title = "Build This With Your AI Coding Agent",
  prompt,
  watchFor = [],
  deployChecks = DEFAULT_DEPLOY_CHECKS,
}: AIAgentPlaybookProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy prompt:", err);
    }
  };

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
            <RtcAgentIcon className="w-4 h-4" />
            <span>AI-Native Shortcut</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-text">{title}</h3>
          <p className="text-sm text-muted">
            Skip hand-writing boilerplate—use <strong>Cursor</strong>, <strong>Claude Code</strong>, <strong>Antigravity</strong>, or <strong>Kiro</strong> with this prompt.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-bg hover:bg-bg3 font-mono text-xs font-semibold text-text transition-colors motion-reduce:transition-none cursor-pointer shrink-0 self-start sm:self-center"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-500">Prompt Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Agent Prompt</span>
            </>
          )}
        </button>
      </div>

      {/* Prompt Box */}
      <div className="rounded-xl border border-border bg-bg p-4 font-mono text-xs sm:text-sm text-text leading-relaxed whitespace-pre-wrap">
        {prompt.trim()}
      </div>

      {/* Watch & Deploy Grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {watchFor.length > 0 && (
          <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/5 p-4 space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              <RtcWarningIcon className="w-4 h-4" />
              <span>What to Watch While AI Codes</span>
            </div>
            <ul className="space-y-2 text-sm text-text/90">
              {watchFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-700 dark:text-amber-400 font-bold mt-0.5">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          className={`rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/5 p-4 space-y-2.5 ${
            watchFor.length === 0 ? "md:col-span-2" : ""
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <RtcShieldIcon className="w-4 h-4" />
            <span>Compile &amp; Deploy Pre-Flight</span>
          </div>
          <ul className="space-y-2 text-sm text-text/90">
            {deployChecks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
