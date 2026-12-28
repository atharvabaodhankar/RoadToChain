"use client";

import { useState, useMemo, type ReactNode } from "react";
import Link from "next/link";
import { Search, HelpCircle, ArrowUpRight } from "lucide-react";
import { ReferenceDotField } from "@/components/ui/TabAmbientEffect";

export interface FaqItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  related: { href: string; label: string };
  /** Lower-case text of the answer, for the search box. */
  searchText: string;
  /** The answer, already rendered from Markdown on the server. */
  body: ReactNode;
}

export default function FaqPage({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.searchText.includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div className="min-h-screen bg-bg text-text pb-24">
      <section className="relative overflow-hidden border-b border-border px-4 pt-20 pb-14 sm:px-6 lg:px-8 mb-8">
        <ReferenceDotField />
        <div className="relative z-10 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <HelpCircle className="w-4 h-4" />
            <span>Mental Models & Gotchas Hub</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Web3 Engineering FAQ
          </h1>
          <p className="text-base text-muted max-w-2xl leading-relaxed">
            Concise, practical answers to the questions that trip up Web2 and Web3 developers alike.
          </p>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        <div className="relative">
          <Search className="w-4 h-4 text-dim absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Search questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. gas, testnet, faucet, RPC, indexer)..."
            className="w-full rounded-xl bg-bg2/50 border border-border pl-10 pr-4 py-2.5 font-mono text-xs text-text placeholder:text-dim focus:outline-none focus:border-accent/60"
          />
        </div>

        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.slug}
              id={item.slug}
              className="scroll-mt-20 rounded-xl border border-border bg-bg2/30 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-bold text-text">{item.title}</h2>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-bg border border-border text-dim shrink-0">
                  {item.category}
                </span>
              </div>
              {item.description && (
                <p className="text-xs text-muted font-medium">{item.description}</p>
              )}
              <div className="prose prose-sm dark:prose-invert max-w-none prose-p:text-text/90 prose-code:font-mono prose-table:text-xs">
                {item.body}
              </div>
              <div className="pt-2 border-t border-border/40 flex justify-end">
                <Link
                  href={item.related.href}
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                >
                  <span>{item.related.label}</span>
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
