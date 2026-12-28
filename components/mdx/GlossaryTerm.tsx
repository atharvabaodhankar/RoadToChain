"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowUpRight } from "lucide-react";
import { findGlossaryEntry } from "@/lib/glossary";

interface GlossaryTermProps {
  term: string;
  children?: React.ReactNode;
}

export default function GlossaryTerm({ term, children }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const entry = findGlossaryEntry(term);

  if (!entry) {
    return <span className="font-mono text-accent">{children || term}</span>;
  }

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="font-mono text-accent underline decoration-dotted decoration-accent/60 underline-offset-4 hover:decoration-accent cursor-pointer"
      >
        {children || entry.term}
      </button>

      {open && (
        <span className="absolute left-0 bottom-full mb-2 z-50 w-72 sm:w-80 rounded-xl border border-border bg-bg p-3.5 shadow-2xl text-left block">
          <span className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-mono text-xs font-bold text-text flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-accent" />
              {entry.term}
            </span>
            <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-bg2 border border-border text-dim">
              {entry.category}
            </span>
          </span>
          <span className="block text-[11px] text-muted leading-relaxed mb-2">
            {entry.shortDef}
          </span>
          <span className="block text-[11px] text-amber-950 dark:text-amber-200 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 rounded-md p-2 mb-2">
            Gotcha: {entry.gotcha}
          </span>
          <span className="flex items-center gap-4">
            <Link
              href={entry.lessonUrl}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline"
            >
              <span>Read deep dive</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
            <Link
              href={`/glossary#${entry.slug}`}
              className="font-mono text-[10px] text-muted hover:text-text hover:underline"
            >
              See in glossary
            </Link>
          </span>
        </span>
      )}
    </span>
  );
}
