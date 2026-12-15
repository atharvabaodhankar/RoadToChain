import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { tracks } from "@/lib/curriculum";
import {
  LESSON_BEATS,
  FEATURED_MISTAKES,
  TRACK_ONE_LINERS,
  COVERED_STACK,
} from "@/lib/home-content";
import HeroSection from "@/components/hero/HeroSection";
import MerkleTreeInteractive from "@/components/diagrams/MerkleTreeInteractive";

export default function HomePage() {
  const trackRows = tracks.map((track) => {
    const lessonCount = track.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    return {
      ...track,
      actualLessons: lessonCount,
      actualModules: track.modules.length,
      summary: TRACK_ONE_LINERS[track.slug] || track.tagline,
    };
  });

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Live Interactive Product Demo */}
      <section className="border-t border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text">
              Break a block. See what changes.
            </h2>
            <p className="text-base text-muted max-w-2xl leading-relaxed">
              Every lesson includes a live proof lab like this. Edit any transaction below to watch real SHA-256 hashes cascade to the root.
            </p>
          </div>

          <MerkleTreeInteractive />

          <p className="text-sm text-muted">
            Topics inside: EVM memory, smart accounts, zero-knowledge circuits, gas optimization, and security audits.
          </p>
        </div>
      </section>

      {/* 3. Dark Showcase: Mistakes That Cost Me Days */}
      <section className="bg-neutral-950 text-neutral-50 border-y border-neutral-800 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Mistakes that cost me days
              </h2>
              <p className="text-base text-neutral-400">
                Real failures from shipping live projects, documented inside every track.
              </p>
            </div>
            <Link
              href="/mistakes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-200 hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <span>See all mistakes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Numeric Visual Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-neutral-800 pt-8">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 font-mono font-bold tracking-tight tabular-nums">
                <div>
                  <span className="text-3xl sm:text-5xl text-danger tabular-nums">30,000</span>
                  <span className="text-2xl sm:text-4xl text-neutral-500 mx-2">&rarr;</span>
                  <span className="text-3xl sm:text-5xl text-success tabular-nums">904</span>
                  <span className="block text-xs text-neutral-400 mt-1">
                    R1CS circuit constraints
                  </span>
                </div>
                <div>
                  <span className="text-3xl sm:text-5xl text-danger tabular-nums">3 min</span>
                  <span className="text-2xl sm:text-4xl text-neutral-500 mx-2">&rarr;</span>
                  <span className="text-3xl sm:text-5xl text-success tabular-nums">0.4s</span>
                  <span className="block text-xs text-neutral-400 mt-1">
                    browser proof time
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <h3 className="font-display text-xl font-semibold text-white">
                I used SHA-256 inside a Circom circuit.
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                ZKredential proofs stalled for minutes in the browser until I swapped SHA-256 for Poseidon. Nobody mentions circuit-friendly hashing in intro tutorials.
              </p>
              <span className="block font-mono text-xs text-neutral-500">
                Track 5 · Module 2
              </span>
            </div>
          </div>

          {/* Three Plain Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-800 pt-8">
            {FEATURED_MISTAKES.map((item) => (
              <div key={item.title} className="space-y-2">
                <h3 className="font-sans text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {item.detail}
                </p>
                <span className="block font-mono text-xs text-neutral-500 pt-1">
                  {item.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Merged 4-Step How a Lesson Works */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text">
              How every lesson works
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Built for developers who prompt AI agents instead of typing boilerplate by hand.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {LESSON_BEATS.map((beat) => (
              <div
                key={beat.num}
                className="border-t-2 border-text pt-4 space-y-2"
              >
                <span className="block font-mono text-sm font-semibold text-accent tabular-nums">
                  {beat.num}
                </span>
                <h3 className="font-sans text-lg font-semibold text-text">
                  {beat.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {beat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Track Road (8 Stops Along a Path) */}
      <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text">
                The road from zero to shipped systems
              </h2>
              <p className="text-base text-muted">
                Eight sequential stops. T4 and T5 are the two signature tracks built directly from my production code.
              </p>
            </div>
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:opacity-80 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <span>Explore curriculum</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Vertical Road Spine */}
          <ol className="relative border-l-2 border-border ml-3 sm:ml-4 space-y-6 pl-8 sm:pl-10">
            {trackRows.map((track) => {
              const isStart = track.id === 0;
              const isSignature = track.isSignature;

              return (
                <li key={track.id} className="relative">
                  {/* Stop marker on the road */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[41px] sm:-left-[49px] top-1 flex items-center justify-center rounded-full font-mono text-xs font-bold tabular-nums ${
                      isSignature
                        ? "w-7 h-7 bg-accent text-white"
                        : isStart
                          ? "w-6 h-6 bg-text text-bg"
                          : "w-5 h-5 bg-bg border-2 border-border2 text-muted"
                    }`}
                  >
                    {isSignature || isStart ? track.number : ""}
                  </span>

                  <div
                    className={
                      isSignature
                        ? "rounded-2xl border-2 border-accent bg-bg p-6 space-y-2"
                        : isStart
                          ? "rounded-2xl border border-border bg-bg2 p-6 space-y-2"
                          : "py-2 space-y-1"
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                          {track.number}
                        </span>
                        {isStart && (
                          <span className="text-xs font-semibold text-accent">
                            Start here, free
                          </span>
                        )}
                        {isSignature && (
                          <span className="text-xs font-semibold text-accent">
                            Signature track
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {track.actualModules} modules · {track.actualLessons} lessons · {track.estimatedHours}h
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3
                        className={`font-display tracking-tight text-text ${
                          isSignature
                            ? "text-xl sm:text-2xl font-bold"
                            : "text-lg font-semibold"
                        }`}
                      >
                        {track.name}
                      </h3>

                      <Link
                        href={`/learn/${track.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-text hover:text-accent shrink-0 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
                      >
                        <span>{isStart ? "Start Track 0" : `Open ${track.number}`}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <p className="text-sm text-muted leading-relaxed">
                      {track.summary}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 6. Short Builder Note + Covered Stack Line */}
      <section className="border-b border-border px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-start gap-6">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-border bg-bg2 shrink-0">
            <Image
              src="/images/pfp.png"
              alt="Atharva Baodhankar"
              fill
              sizes="64px"
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="space-y-3">
            <p className="text-base text-text leading-relaxed">
              I built RoadToChain after piecing Web3 together from dozens of broken tutorials while shipping Socio3, ProofChain, ChainCure, and ZeroLeak.
            </p>
            <p className="text-sm text-muted leading-relaxed">
              <strong className="font-semibold text-text">Stack covered:</strong>{" "}
              <span className="font-mono text-xs">{COVERED_STACK}</span>
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <span>Read the full builder story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text">
            Start where the system actually clicks.
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Your first lesson takes 15 minutes. All 8 tracks are free and open without wallet setup.
          </p>
          <div>
            <Link
              href="/learn/track-0"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 min-h-12 font-semibold text-base text-white hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>Start Track 0</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
