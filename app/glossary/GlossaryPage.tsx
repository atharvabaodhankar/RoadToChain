"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { GLOSSARY_ENTRIES, GlossaryEntry } from "@/lib/glossary";
import { RtcNodeIcon, RtcWarningIcon } from "@/components/ui/RtcIcons";
import { ReferenceDotField } from "@/components/ui/TabAmbientEffect";

const CATEGORIES: Array<"All" | GlossaryEntry["category"]> = [
  "All",
  "EVM",
  "Cryptography",
  "Account Abstraction",
  "Architecture",
  "Security",
];

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | GlossaryEntry["category"]>("All");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchesCat = category === "All" || entry.category === category;
      const matchesQuery =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.shortDef.toLowerCase().includes(q) ||
        entry.gotcha.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen bg-bg text-text pb-24">
      <section className="relative overflow-hidden border-b border-border px-4 pt-20 pb-14 sm:px-6 lg:px-8 mb-8">
        <ReferenceDotField />
        <div className="relative z-10 max-w-5xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <RtcNodeIcon className="w-4 h-4" />
            <span>Technical Reference</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Web3 Systems Glossary
          </h1>
          <p className="text-base text-muted max-w-2xl leading-relaxed">
            Every term pairs a plain-English explanation with the real-world failure mode or gas trap you hit in production.
          </p>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-dim absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms, opcodes, or gotchas (e.g. calldata, R1CS, ecrecover)..."
              className="w-full rounded-xl bg-bg2/50 border border-border pl-10 pr-4 py-2.5 font-mono text-xs text-text placeholder:text-dim focus:outline-none focus:border-accent/60"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-2 rounded-lg font-mono text-[11px] border whitespace-nowrap transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-accent text-white border-accent"
                    : "bg-bg2/40 text-muted border-border hover:text-text"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Entries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry) => (
            <div
              key={entry.slug}
              className="rounded-xl border border-border bg-bg2/30 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-mono text-base font-bold text-text">
                    {entry.term}
                  </h2>
                  <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-bg border border-border text-dim">
                    {entry.category}
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {entry.shortDef}
                </p>
                <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 p-3.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-start gap-2.5 leading-relaxed">
                  <RtcWarningIcon className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>{entry.gotcha}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-border/40 flex justify-end">
                <Link
                  href={entry.lessonUrl}
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                >
                  <span>Open related lesson</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
