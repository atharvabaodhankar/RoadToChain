"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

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
    <section className="not-prose my-8 rounded-[16px] border border-border bg-bg p-6 sm:p-8 font-sans space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h3 className="font-sans text-[18px] sm:text-[20px] font-semibold leading-snug tracking-tight text-text">
            {title}
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            AI-Native Shortcut — run with{" "}
            <strong className="font-semibold text-text">Cursor</strong>,{" "}
            <strong className="font-semibold text-text">Claude Code</strong>,{" "}
            <strong className="font-semibold text-text">Antigravity</strong>, or{" "}
            <strong className="font-semibold text-text">Kiro</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 min-h-10 px-4 rounded-xl text-sm font-semibold text-muted hover:text-accent hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shrink-0 self-start"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-success" />
              <span className="text-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy prompt</span>
            </>
          )}
        </button>
      </div>

      <div className="rounded-xl bg-bg2 border border-border p-4 sm:p-6">
        <pre className="font-mono text-sm leading-relaxed text-text whitespace-pre-wrap break-words m-0">
          <code>{prompt.trim()}</code>
        </pre>
      </div>

      <div
        className={`grid grid-cols-1 items-start ${
          watchFor.length > 0 && deployChecks.length > 0
            ? "md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border"
            : ""
        }`}
      >
        {watchFor.length > 0 && (
          <div className="pb-6 md:pb-0 md:pr-6 space-y-2">
            <h4 className="flex items-center gap-2 font-sans text-sm font-semibold text-text">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span>What to watch</span>
            </h4>
            <ul className="space-y-2 text-sm text-muted leading-relaxed">
              {watchFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-dim select-none shrink-0" aria-hidden="true">
                    &ndash;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {deployChecks.length > 0 && (
          <div
            className={`${
              watchFor.length > 0 ? "pt-6 md:pt-0 md:pl-6" : ""
            } space-y-2`}
          >
            <h4 className="flex items-center gap-2 font-sans text-sm font-semibold text-text">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span>Verify before you trust it</span>
            </h4>
            <ul className="space-y-2 text-sm text-muted leading-relaxed">
              {deployChecks.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-dim select-none shrink-0" aria-hidden="true">
                    &ndash;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
