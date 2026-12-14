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
    <section className="not-prose my-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-bg p-5 sm:p-6 font-sans space-y-5">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <span className="block font-mono text-xs text-neutral-500 dark:text-neutral-400">
            AI-Native Shortcut
          </span>
          <h3 className="font-sans text-[20px] font-semibold leading-snug tracking-tight text-neutral-900 dark:text-neutral-100">
            {title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Skip hand-writing boilerplate—use{" "}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-200">Cursor</strong>,{" "}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-200">Claude Code</strong>,{" "}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-200">Antigravity</strong>, or{" "}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-200">Kiro</strong> with this prompt.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-muted hover:text-accent hover:bg-bg2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy prompt</span>
            </>
          )}
        </button>
      </div>

      {/* Main element: Agent prompt code block */}
      <div className="rounded-lg border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-4">
        <pre className="font-mono text-[13.5px] leading-relaxed text-neutral-800 dark:text-neutral-200 whitespace-pre-wrap break-words m-0">
          <code>{prompt.trim()}</code>
        </pre>
      </div>

      {/* Two plain columns separated by a 1px divider */}
      <div
        className={`grid grid-cols-1 items-start ${
          watchFor.length > 0
            ? "md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800"
            : ""
        }`}
      >
        {watchFor.length > 0 && (
          <div className="pb-5 md:pb-0 md:pr-6 space-y-2.5">
            <h4 className="flex items-center gap-2 font-sans text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span>What to watch</span>
            </h4>
            <ul className="space-y-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {watchFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-neutral-400 dark:text-neutral-500 select-none shrink-0" aria-hidden="true">
                    &ndash;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          className={`${
            watchFor.length > 0 ? "pt-5 md:pt-0 md:pl-6" : ""
          } space-y-2.5`}
        >
          <h4 className="flex items-center gap-2 font-sans text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span>Verify before you trust it</span>
          </h4>
          <ul className="space-y-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {deployChecks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-neutral-400 dark:text-neutral-500 select-none shrink-0" aria-hidden="true">
                  &ndash;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
