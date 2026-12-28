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
    topic: "Wallets",
    question: "Where are coins actually stored?",
    assumption: "Inside my wallet app.",
    reality:
      "On the blockchain, a shared record of who owns what. Your wallet only holds the key that lets you move them.",
  },
  {
    topic: "The network",
    question: "Who runs a blockchain?",
    assumption: "One company with a lot of servers.",
    reality:
      "Thousands of computers around the world. They keep matching copies and check every change, so no single company is in charge.",
  },
  {
    topic: "Recovery words",
    question: "What if I lose my wallet's recovery words?",
    assumption: "I'll just reset it, like a password.",
    reality:
      "Most wallets have no reset button. Lose both the app and the words, and nobody can open that wallet again.",
  },
  {
    topic: "Fees",
    question: "Why do I pay when a transaction fails?",
    assumption: "Nothing changed, so it should be free.",
    reality:
      "The network did the work before your transaction failed. The fee, called gas, pays for that work.",
  },
  {
    topic: "AI and code",
    question: "Can AI just write my blockchain app?",
    assumption: "If the code runs, it's safe.",
    reality:
      "AI can write code that runs and still lets a stranger take the money. You need to know what to check.",
  },
];

export default function HeroSection() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isDesktop, setIsDesktop] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const track0LessonCount = tracks[0]
    ? tracks[0].modules.reduce((sum, m) => sum + m.lessons.length, 0)
    : 0;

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
            </span>{" "}

            <span className="hero-reveal hero-delay-1 font-serif font-light italic text-[42px] md:text-[72px] text-accent pl-3 leading-[1.08]">
              explained
            </span>{" "}

            <span
              className="hero-reveal hero-delay-2 font-light text-muted leading-[1.12]"
              style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.9rem)" }}
            >
              by someone who
            </span>{" "}

            <span
              className="hero-reveal hero-delay-3 font-bold tracking-tight text-text leading-[1.05] pb-1"
              style={{ fontSize: "clamp(2.6rem, 4.8vw, 4.4rem)" }}
            >
              recently{" "}
              <span className="text-accent whitespace-nowrap">got it.</span>
            </span>
          </h1>

          <p className="hero-reveal hero-delay-2 mt-6 text-base sm:text-lg leading-relaxed text-muted max-w-md">
            Start from zero. Learn how blockchain works, one idea at a time, then learn to direct and check the AI that writes the code.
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
              <span>See all the lessons</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="hero-reveal hero-delay-4 mt-6 space-y-1 text-sm text-muted">
            <p className="tabular-nums">
              Track 0 has {track0LessonCount} short lessons. It&apos;s free to start.
            </p>
            <p>Use the AI tool you like: Cursor, Claude Code, Antigravity or Kiro.</p>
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
                    What people assume
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    &ldquo;{currentCard.assumption}&rdquo;
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-sm font-semibold text-success">
                    What really happens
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
