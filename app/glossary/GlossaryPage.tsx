"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { GLOSSARY_ENTRIES, GlossaryEntry } from "@/lib/glossary";
import { ReferenceDotField } from "@/components/ui/TabAmbientEffect";

const CATEGORIES: Array<"All" | GlossaryEntry["category"]> = [
  "All",
  "EVM",
  "Cryptography",
  "Account Abstraction",
  "Architecture",
  "Security",
];

export default function GlossaryPage({
  lessonTitles,
}: {
  /** Lesson title by address, so each link says where it goes. */
  lessonTitles: Record<string, string>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<"All" | GlossaryEntry["category"]>("All");
  const prefersReduced = useReducedMotion();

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
    <div className="min-h-screen bg-bg text-text selection:bg-accent/30 font-sans pb-24 overflow-x-clip">
      {/* Editorial Header */}
      <section className="relative overflow-hidden border-b border-border bg-bg px-4 py-16 sm:py-24 sm:px-6 lg:px-8 mb-10">
        <ReferenceDotField />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block font-sans text-sm font-semibold text-accent">
              Technical reference
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-[1.04]">
              Web3 Systems Glossary
            </h1>
            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Every term pairs a plain-English explanation with the real-world failure mode or gas trap you hit in production.
            </p>
          </div>
          <div className="font-mono text-xs text-muted tabular-nums shrink-0">
            {filtered.length} / {GLOSSARY_ENTRIES.length} entries
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="relative flex-1 lg:max-w-md">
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
              placeholder="Search terms, opcodes, or gotchas..."
              className="w-full min-h-10 rounded-xl bg-bg border border-border pl-10 pr-10 py-2 text-sm text-text placeholder:text-muted focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-muted hover:text-text active:scale-[0.96] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Glossary categories"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-10 px-4 rounded-xl font-sans text-sm font-semibold active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                    active
                      ? "bg-accent text-white"
                      : "border border-border bg-bg text-text hover:border-border2 hover:bg-bg2"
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
          <div className="rounded-2xl border border-border bg-bg p-8 space-y-4">
            <h2 className="font-display text-lg font-semibold tracking-tight text-text">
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
              className="inline-flex items-center gap-2 min-h-10 px-4 rounded-xl border border-border2 bg-bg font-sans text-sm font-semibold text-text hover:border-accent hover:text-accent active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            {filtered.map((entry, idx) => (
              <motion.article
                key={entry.slug}
                id={entry.slug}
                initial={prefersReduced ? false : { y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 4) * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group scroll-mt-24 target:border-accent rounded-2xl border border-border bg-bg p-6 sm:p-7 space-y-5 hover:border-border2 transition-colors motion-reduce:transition-none"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-mono text-lg sm:text-xl font-bold tracking-tight text-text group-hover:text-accent transition-colors motion-reduce:transition-none">
                    <a href={`#${entry.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded">
                      {entry.term}
                    </a>
                  </h2>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {entry.category}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {entry.shortDef}
                </p>

                <div className="border-l-2 border-accent pl-4 space-y-1.5">
                  <h3 className="font-sans text-xs font-semibold text-accent">
                    Production trap
                  </h3>
                  <p className="text-sm text-text leading-relaxed">
                    {entry.gotcha}
                  </p>
                </div>

                <div className="pt-2 border-t border-border">
                  <Link
                    href={entry.lessonUrl}
                    className="group/link inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg py-0.5"
                  >
                    <span>Lesson: {lessonTitles[entry.lessonUrl] ?? "open it"}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform motion-reduce:transition-none group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
