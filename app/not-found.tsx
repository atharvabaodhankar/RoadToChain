import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tracks } from "@/lib/curriculum";

// Next.js already sends a 404 status and noindex with this page.
export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page doesn't exist. Find your lesson in the RoadToChain curriculum.",
};

const PAGES = [
  { name: "Curriculum", href: "/curriculum", what: "Every lesson, in order" },
  { name: "Glossary", href: "/glossary", what: "Blockchain words, explained" },
  { name: "FAQ", href: "/faq", what: "Questions beginners ask" },
];

export default function NotFound() {
  return (
    <div className="bg-bg px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="space-y-4">
          <p className="font-mono text-sm font-semibold text-accent">404</p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-text sm:text-6xl">
            This page doesn&apos;t exist.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            The lesson may have moved, or the link has a typo. If you&apos;re new, start with Track 0.
          </p>
          <Link
            href="/learn/track-0"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-6 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-reduce:transition-none"
          >
            Start Track 0 <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <nav aria-label="Main pages" className="grid gap-x-8 border-t border-border sm:grid-cols-3">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group border-b border-border py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:border-b-0"
            >
              <span className="block font-display text-lg font-semibold text-text group-hover:text-accent">
                {page.name}
              </span>
              <span className="text-sm text-muted">{page.what}</span>
            </Link>
          ))}
        </nav>

        <nav aria-label="All tracks" className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-text">All tracks</h2>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {tracks.map((track) => (
              <li key={track.slug}>
                <Link
                  href={`/learn/${track.slug}`}
                  className="flex min-h-11 items-baseline gap-3 border-b border-border py-3 text-base text-text hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="font-mono text-sm text-accent">{track.number}</span>
                  {track.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
