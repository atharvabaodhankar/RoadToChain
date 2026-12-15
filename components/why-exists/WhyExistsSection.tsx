"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface WhyExistsSectionProps {
  isStandalonePage?: boolean;
}

const STORY_PILLARS = [
  {
    num: "01",
    title: "Nobody explained the system.",
    body: "Tutorials rushed into smart contracts and skipped how networks, wallets, RPCs, and gas actually work.",
  },
  {
    num: "02",
    title: "Nobody taught the expensive mistakes.",
    body: "I learned them the hard way: breaking live apps, debugging mysterious failures, and wasting gas.",
  },
  {
    num: "03",
    title: "Nobody hand-codes every line now.",
    body: "Builders ship with Cursor, Claude Code, Antigravity, and Kiro. Every lesson pairs a mental model with an AI-ready prompt and the bugs to catch before your agent deploys.",
  },
];

const SHIPPED_SYSTEMS = [
  { name: "Socio3", href: "/architecture-autopsies" },
  { name: "ProofChain", href: "/architecture-autopsies" },
  { name: "ChainCure", href: "/architecture-autopsies" },
  { name: "ZeroLeak", href: "/architecture-autopsies" },
];

export default function WhyExistsSection({
  isStandalonePage = false,
}: WhyExistsSectionProps) {
  const HeadingTag = isStandalonePage ? "h1" : "h2";

  return (
    <section
      className={`border-b border-border bg-bg text-text px-6 sm:px-10 lg:px-16 ${
        isStandalonePage ? "pt-28 pb-20" : "py-20 sm:py-24"
      }`}
    >
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Top Split: Editorial Headline + 4:5 Builder Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-8">
            <p className="text-sm font-semibold text-accent">
              About the builder
            </p>

            <HeadingTag className="font-display font-bold text-5xl sm:text-7xl lg:text-[84px] leading-[0.96] tracking-tight text-text">
              I built the resource{" "}
              <span className="text-accent">I wish I had.</span>
            </HeadingTag>

            <p className="text-lg sm:text-xl leading-relaxed text-muted max-w-xl">
              When I started, nobody explained blockchain properly. I pieced it together from dozens of sources. Now it&apos;s in one place.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/learn/track-0"
                className="inline-flex items-center justify-center rounded-full bg-accent px-8 min-h-12 text-base font-semibold text-white hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                Start Track 0
              </Link>
              <Link
                href="/curriculum"
                className="inline-flex items-center justify-center rounded-full border-2 border-text px-7 min-h-12 text-base font-semibold text-text hover:bg-bg2 active:scale-[0.98] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                See the curriculum
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/5] max-w-sm lg:max-w-none rounded-2xl overflow-hidden border border-border bg-bg2">
              <Image
                src="/images/pfp.png"
                alt="Atharva Baodhankar portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
                unoptimized
              />
            </div>
            <p className="mt-5 font-display text-2xl font-bold tracking-tight text-text">
              Atharva Baodhankar
            </p>
            <p className="mt-1 text-base text-muted">
              Founder and builder
            </p>
          </div>
        </div>

        {/* 3 Numbered Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {STORY_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="border-t-[3px] border-text pt-6 space-y-4"
            >
              <p className="font-mono text-sm font-semibold text-accent tabular-nums">
                {pillar.num}
              </p>
              <h3 className="font-display text-2xl sm:text-[28px] font-semibold leading-[1.15] tracking-tight text-text">
                {pillar.title}
              </h3>
              <p className="text-base leading-relaxed text-muted">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Big Manifesto Line */}
        <p className="font-display text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.1] tracking-tight text-text max-w-5xl">
          One clear, honest path, without piecing together broken tutorials or fighting AI-generated contracts blind.
        </p>

        {/* Shipped Systems Bar */}
        <div className="space-y-5">
          <p className="text-sm font-semibold text-muted">
            Shipped systems
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {SHIPPED_SYSTEMS.map((sys) => (
              <Link
                key={sys.name}
                href={sys.href}
                className="block border-t border-border2 pt-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
              >
                {sys.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Closing Intuition Banner */}
        <div className="rounded-2xl bg-neutral-950 text-white border border-neutral-800 p-8 sm:p-14 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-tight text-white">
              Start with real systems intuition.
            </h2>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Open Track 0 to see where funds, keys, and state actually live.
            </p>
          </div>
          <Link
            href="/learn/track-0"
            className="inline-flex items-center justify-center rounded-full bg-accent px-8 min-h-13 text-base font-semibold text-white hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shrink-0"
          >
            Start Track 0
          </Link>
        </div>
      </div>
    </section>
  );
}
