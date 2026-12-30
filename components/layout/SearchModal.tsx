"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { tracks, lessonModuleSlug } from "@/lib/curriculum";
import { GLOSSARY_ENTRIES } from "@/lib/glossary";

interface SearchResult {
  id: string;
  kind: "Lesson" | "Glossary";
  badge: string;
  subBadge: string;
  title: string;
  description: string;
  href: string;
  searchBlob: string;
}

export default function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  const allItems: SearchResult[] = useMemo(() => {
    const list: SearchResult[] = [];

    for (const track of tracks) {
      for (const mod of track.modules) {
        for (const les of mod.lessons) {
          const mSlug = lessonModuleSlug(mod, les);
          const tags = (les.tags || []).join(" ");
          list.push({
            id: `lesson-${track.slug}-${mSlug}-${les.slug}`,
            kind: "Lesson",
            badge: track.number,
            subBadge: mod.number,
            title: les.title,
            description: les.description,
            href: `/learn/${track.slug}/${mSlug}/${les.slug}`,
            searchBlob:
              `${les.title} ${les.description} ${track.name} ${mod.name} ${tags}`.toLowerCase(),
          });
        }
      }
    }

    for (const entry of GLOSSARY_ENTRIES) {
      list.push({
        id: `glossary-${entry.slug}`,
        kind: "Glossary",
        badge: "Glossary",
        subBadge: entry.category,
        title: entry.term,
        description: entry.shortDef,
        href: entry.lessonUrl,
        searchBlob:
          `${entry.term} ${entry.shortDef} ${entry.gotcha} ${entry.category}`.toLowerCase(),
      });
    }

    return list;
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter((item) => item.searchBlob.includes(q)).slice(0, 14);
  }, [query, allItems]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredResults]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length > 0 && prev < filteredResults.length - 1
            ? prev + 1
            : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredResults.length > 0 && prev > 0
            ? prev - 1
            : Math.max(0, filteredResults.length - 1)
        );
      } else if (e.key === "Enter" && filteredResults[selectedIndex]) {
        e.preventDefault();
        const target = filteredResults[selectedIndex];
        onClose();
        router.push(target.href);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex, onClose, router]);

  useEffect(() => {
    const container = resultsContainerRef.current;
    if (!container) return;
    const selectedEl = container.children[selectedIndex] as
      | HTMLElement
      | undefined;
    selectedEl?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Search curriculum and glossary"
    >
      <button
        type="button"
        onClick={onClose}
        tabIndex={-1}
        aria-label="Close search modal"
        className="fixed inset-0 w-full h-full cursor-default focus:outline-none"
      />

      <div className="relative z-10 w-full max-w-2xl bg-bg border border-border rounded-2xl overflow-hidden flex flex-col max-h-[78vh]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-bg2">
          <Search className="h-4 w-4 text-accent shrink-0" />
          <label htmlFor="modal-search-input" className="sr-only">
            Search lessons, tracks, and Web3 terms
          </label>
          <input
            id="modal-search-input"
            aria-label="Search lessons, tracks, and Web3 terms"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons, ERC-4337, Circom, gas, opcodes..."
            className="flex-1 min-w-0 bg-transparent text-text placeholder:text-muted text-sm sm:text-base font-sans outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg3 active:scale-[0.96] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="hidden sm:inline-flex items-center px-2 py-1 font-mono text-xs font-semibold text-muted hover:text-text border border-border rounded-lg bg-bg active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
          >
            Esc
          </button>
        </div>

        {/* Results */}
        <div
          ref={resultsContainerRef}
          className="flex-1 overflow-y-auto divide-y divide-border"
        >
          {filteredResults.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <p className="font-display text-base font-semibold text-text">
                No matching lessons or terms
              </p>
              <p className="text-sm text-muted">
                Try searching for solidity, paymaster, circom, or calldata.
              </p>
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = idx === selectedIndex;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-start justify-between gap-4 px-5 py-4 border-l-2 transition-colors motion-reduce:transition-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                    isSelected
                      ? "bg-bg2 border-accent"
                      : "bg-bg border-transparent hover:bg-bg2/60"
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                      <span
                        className={`font-semibold ${
                          isSelected ? "text-accent" : "text-muted"
                        }`}
                      >
                        {item.badge}
                      </span>
                      <span className="text-border3">&middot;</span>
                      <span className="text-muted truncate">
                        {item.subBadge}
                      </span>
                    </div>

                    <div className="font-sans text-sm sm:text-base font-semibold text-text">
                      {item.title}
                    </div>

                    <p className="text-sm text-muted line-clamp-1">
                      {item.description}
                    </p>
                  </div>

                  <span className="pt-1 shrink-0 text-muted">
                    {isSelected ? (
                      <CornerDownLeft className="h-4 w-4 text-accent" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </span>
                </Link>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-border bg-bg2 flex items-center justify-between text-xs font-sans text-muted tabular-nums">
          <div className="hidden sm:flex items-center gap-4">
            <span>Up/Down to move</span>
            <span>Enter to open</span>
            <span>Esc to close</span>
          </div>
          <span>
            {filteredResults.length}{" "}
            {filteredResults.length === 1 ? "result" : "results"}
          </span>
        </div>
      </div>
    </div>
  );
}
