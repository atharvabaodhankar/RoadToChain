"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, X } from "lucide-react";
import { GLOSSARY_ENTRIES, GlossaryEntry } from "@/lib/glossary";
import { RtcNodeIcon } from "@/components/ui/RtcIcons";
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
      {/* Editorial Header */}
      <section className="relative overflow-hidden border-b border-border px-4 pt-20 pb-14 sm:px-6 lg:px-8 mb-10">
        <ReferenceDotField />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent font-semibold">
              <RtcNodeIcon className="w-4 h-4" />
              <span>Technical Reference</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.06]">
              Web3 Systems Glossary
            </h1>
            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Every term pairs a plain-English explanation with the real-world failure mode or gas trap you hit in production.
            </p>
          </div>
          <div className="font-mono text-xs text-muted tabular-nums shrink-0">
            {filtered.length} of {GLOSSARY_ENTRIES.length} entries
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <label htmlFor="glossary-search" className="sr-only">
              Search glossary terms
            </label>
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="glossary-search"
              type="text"
              aria-label="Search glossary terms"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms, opcodes, or gotchas (e.g. calldata, R1CS, ecrecover)..."
              className="w-full rounded-xl bg-white dark:bg-bg2 border border-neutral-200 dark:border-neutral-800 pl-10 pr-10 py-2.5 text-sm text-text placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-xl text-muted hover:text-text active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                    active
                      ? "bg-text text-bg border-text"
                      : "bg-white dark:bg-bg text-muted border-neutral-200 dark:border-neutral-800 hover:text-text"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Entries Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-bg p-8 space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-text">
              No matching entries
            </h2>
            <p className="text-sm text-muted">
              No glossary term matched &ldquo;{query}&rdquo;. Clear the search or switch back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-text hover:text-accent active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            {filtered.map((entry) => (
              <article
                key={entry.slug}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-bg p-6 space-y-4"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-mono text-lg font-bold tracking-tight text-text">
                    {entry.term}
                  </h2>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {entry.category}
                  </span>
                </div>

                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {entry.shortDef}
                </p>

                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-text">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                    <span>Production trap</span>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {entry.gotcha}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    href={entry.lessonUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
                  >
                    <span>Open related lesson</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
