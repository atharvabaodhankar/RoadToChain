"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import FluxLines from "./FluxLines";
import { tracks } from "@/lib/curriculum";

interface ConfusionCard {
  topic: string;
  question: string;
  assumption: string;
  reality: string;
}

const CONFUSION_CARDS: ConfusionCard[] = [
  {
    topic: "AI Code Gen",
    question: "Can AI just vibe-code my smart contract?",
    assumption: "If it compiles, it's safe to deploy.",
    reality: "AI agents still ship reentrancy, missing nonces, and bad storage layouts.",
  },
  {
    topic: "UX & Onboarding",
    question: "Why do most Web3 apps lose 95% of users?",
    assumption: "Everyone will write down 12 seed words.",
    reality: "Embedded smart accounts and paymasters remove wallet friction.",
  },
  {
    topic: "Storage",
    question: "Where are coins actually stored?",
    assumption: "Inside my MetaMask extension.",
    reality: "On-chain ledger mappings; wallets only store your signing keys.",
  },
  {
    topic: "Gas Cost",
    question: "Why does a reverted tx still charge gas?",
    assumption: "Nothing changed, so it should be free.",
    reality: "Validators executed the opcodes up to the revert point.",
  },
  {
    topic: "Network",
    question: "Who runs the blockchain?",
    assumption: "Central servers owned by a company.",
    reality: "Thousands of independent nodes verifying identical state.",
  },
];

export default function HeroSection() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isDesktop, setIsDesktop] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const track0LessonCount = tracks[0]
    ? tracks[0].modules.reduce((sum, m) => sum + m.lessons.length, 0)
    : 22;

  useEffect(() => {
    const updateTheme = () => {
      const isDark =
        document.documentElement.classList.contains("dark") ||
        document.documentElement.getAttribute("data-theme") === "dark";
      setTheme(isDark ? "dark" : "light");
    };

    updateTheme();

    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkScreen);
    };
  }, []);

  const currentCard = CONFUSION_CARDS[cardIndex];
  const nextCard = () => setCardIndex((i) => (i + 1) % CONFUSION_CARDS.length);
  const prevCard = () =>
    setCardIndex((i) => (i - 1 + CONFUSION_CARDS.length) % CONFUSION_CARDS.length);

  return (
    <section
      className="relative w-full flex items-center px-6 sm:px-10 lg:px-16 overflow-hidden"
      style={{
        minHeight: "84vh",
        paddingTop: "6.5rem",
        paddingBottom: "4rem",
      }}
    >
      {/* Background effect preserved verbatim */}
      {isDesktop && (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none">
          <FluxLines
            colors={
              theme === "dark"
                ? ["#a78bfa", "#7c3aed", "#4c1d95"]
                : ["#6d28d9", "#4f46e5", "#4338ca"]
            }
            speed={0.4}
            glow={theme === "dark" ? 1.15 : 1.0}
            rimWidth={0.16}
            lineWidth={1}
            flowDirection="down"
            opacity={theme === "dark" ? 0.36 : 0.18}
            mouseInteraction={true}
            clickSwirl={true}
            lightMode={theme === "light"}
          />
        </div>
      )}

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <h1 className="flex flex-col tracking-tight leading-[1.04]">
            <span
              className="hero-reveal font-bold text-text"
              style={{ fontSize: "clamp(2.8rem, 6.2vw, 5.2rem)" }}
            >
              Web3
            </span>

            <span className="hero-reveal hero-delay-1 font-serif font-light italic text-[42px] md:text-[72px] text-accent pl-3 leading-[1.08]">
              explained
            </span>

            <span
              className="hero-reveal hero-delay-2 font-light text-muted leading-[1.12]"
              style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.9rem)" }}
            >
              by someone who
            </span>

            <span
              className="hero-reveal hero-delay-3 font-bold tracking-tight text-text leading-[1.05] pb-1"
              style={{ fontSize: "clamp(2.8rem, 6.6vw, 5.2rem)" }}
            >
              recently <span className="text-accent">got it.</span>
            </span>
          </h1>

          <p className="hero-reveal hero-delay-2 mt-6 text-base sm:text-lg leading-relaxed text-muted max-w-md">
            Mental models, failure labs, and audit checks so your AI agent ships safe architecture.
          </p>

          <div className="hero-reveal hero-delay-3 mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/learn/track-0"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-8 min-h-13 bg-accent text-white font-semibold text-base hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>Start Track 0</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>

            <Link
              href="/curriculum"
              className="group inline-flex items-center gap-2 text-base font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-2"
            >
              <span>Explore curriculum</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="hero-reveal hero-delay-4 mt-6 space-y-1 text-sm text-muted">
            <p className="tabular-nums">
              {track0LessonCount} lessons in Track 0, free to start.
            </p>
            <p>Works with Cursor, Claude Code, Antigravity, Kiro</p>
          </div>
        </div>

        {/* Right Column: Flat Interactive Assumption vs Reality Card */}
        <div className="lg:col-span-6 hero-reveal hero-delay-3">
          <div className="rounded-2xl border border-border bg-bg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-accent">
                {currentCard.topic}
              </span>
              <span className="text-sm text-muted tabular-nums">
                {cardIndex + 1} / {CONFUSION_CARDS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={nextCard}
              aria-label={`Next misconception card: ${currentCard.question}`}
              className="w-full text-left space-y-5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text leading-snug">
                {currentCard.question}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-border">
                <div className="space-y-1.5">
                  <div className="text-sm font-semibold text-danger">
                    Assumption
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    &ldquo;{currentCard.assumption}&rdquo;
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-sm font-semibold text-success">
                    Reality
                  </div>
                  <p className="text-sm text-text leading-relaxed">
                    {currentCard.reality}
                  </p>
                </div>
              </div>
            </button>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={prevCard}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl px-2 py-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={nextCard}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:opacity-80 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl px-2 py-1 cursor-pointer"
              >
                <span>Next card</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
