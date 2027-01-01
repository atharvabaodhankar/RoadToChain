"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Magnetic } from "@/components/home/motion";

// The animated background is decoration, so it never delays the headline.
const FluxLines = dynamic(() => import("./FluxLines"), { ssr: false });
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
  const prefersReduced = useReducedMotion();
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isDesktop, setIsDesktop] = useState(false);
  // Pinned: the hero stays put and the rest of the page slides over it.
  const [pinned, setPinned] = useState(false);
  const [covered, setCovered] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState(1);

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
      setPinned(window.innerWidth >= 1024 && window.innerHeight >= 720);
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

  // Scroll: the hero sinks back and dims while the next section covers it.
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (v) =>
    typeof window === "undefined" ? 0 : Math.min(1, Math.max(0, v / window.innerHeight))
  );
  const scale = useTransform(progress, [0, 1], [1, 0.9]);
  const opacity = useTransform(progress, [0, 0.85], [1, 0.25]);
  const lift = useTransform(progress, [0, 1], [0, -60]);
  const animateOut = pinned && !prefersReduced;

  useMotionValueEvent(progress, "change", (v) => {
    const isCovered = v >= 1;
    setCovered((prev) => (prev === isCovered ? prev : isCovered));
  });

  // The cards waiting underneath drift with the mouse. The card you click
  // never moves, so a click can't slide off its button.
  const driftX = useMotionValue(0);
  const driftY = useMotionValue(0);
  const deckX = useSpring(driftX, { stiffness: 140, damping: 18 });
  const deckY = useSpring(driftY, { stiffness: 140, damping: 18 });
  const deckXFar = useTransform(deckX, (v) => v * 2);
  const deckYFar = useTransform(deckY, (v) => v * 2);

  const currentCard = CONFUSION_CARDS[cardIndex];
  const nextCard = () => {
    setDirection(1);
    setCardIndex((i) => (i + 1) % CONFUSION_CARDS.length);
  };
  const prevCard = () => {
    setDirection(-1);
    setCardIndex((i) => (i - 1 + CONFUSION_CARDS.length) % CONFUSION_CARDS.length);
  };

  return (
    <section
      className={`relative w-full flex items-center px-6 sm:px-10 lg:px-16 overflow-hidden ${
        pinned ? "sticky top-0" : ""
      }`}
      style={{
        minHeight: pinned ? "100svh" : "84vh",
        paddingTop: "6.5rem",
        paddingBottom: "4rem",
        visibility: pinned && covered ? "hidden" : "visible",
      }}
    >
      {/* Background effect */}
      {isDesktop && !covered && (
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

      <motion.div
        style={animateOut ? { scale, opacity, y: lift } : undefined}
        className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center will-change-transform"
      >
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
            <Magnetic>
              <Link
                href="/learn/track-0"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 min-h-13 bg-accent text-white font-semibold text-base active:scale-[0.98] transition-transform motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-bottom scale-y-0 bg-text transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                />
                <span className="relative transition-colors duration-300 group-hover:text-bg">
                  Start Track 0
                </span>
                <ArrowRight className="relative h-4 w-4 transition-all duration-300 motion-reduce:transition-none group-hover:translate-x-1 group-hover:text-bg" />
              </Link>
            </Magnetic>

            <Link
              href="/curriculum"
              className="group inline-flex items-center gap-2 text-base font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-2"
            >
              <span className="relative">
                See all the lessons
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100 motion-reduce:transition-none"
                />
              </span>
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

        {/* Right Column: a small deck of "what people assume" cards */}
        <div
          className="lg:col-span-6 hero-reveal hero-delay-3"
          onPointerMove={(e) => {
            if (prefersReduced || e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            driftX.set(((e.clientX - r.left) / r.width - 0.5) * 12);
            driftY.set(((e.clientY - r.top) / r.height - 0.5) * 8);
          }}
          onPointerLeave={() => {
            driftX.set(0);
            driftY.set(0);
          }}
        >
          <div className="relative">
            {/* The cards waiting underneath */}
            <motion.div
              aria-hidden="true"
              style={{ x: deckXFar, y: deckYFar }}
              className="absolute inset-x-6 -bottom-5 top-6 rounded-2xl border border-border bg-bg2"
            />
            <motion.div
              aria-hidden="true"
              style={{ x: deckX, y: deckY }}
              className="absolute inset-x-3 -bottom-2.5 top-3 rounded-2xl border border-border bg-bg2"
            />

            <div className="relative rounded-2xl border border-border2 bg-bg p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-accent">
                  {currentCard.topic}
                </span>
                <span className="font-mono text-xs text-muted tabular-nums">
                  0{cardIndex + 1} / 0{CONFUSION_CARDS.length}
                </span>
              </div>

              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.button
                    key={cardIndex}
                    type="button"
                    onClick={nextCard}
                    aria-label={`Next misconception card: ${currentCard.question}`}
                    custom={direction}
                    initial={prefersReduced ? false : { x: 36 * direction, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { x: -36 * direction, opacity: 0 }}
                    transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full text-left space-y-5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text leading-snug sm:min-h-[4rem]">
                      {currentCard.question}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-border sm:min-h-[9.5rem]">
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
                  </motion.button>
                </AnimatePresence>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prevCard}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-text active:scale-[0.98] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl px-2 py-1 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div aria-hidden="true" className="flex items-center gap-1.5">
                  {CONFUSION_CARDS.map((card, i) => (
                    <span
                      key={card.topic}
                      className={`h-1 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                        i === cardIndex ? "w-6 bg-accent" : "w-1.5 bg-border2"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextCard}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:opacity-80 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl px-2 py-1 cursor-pointer"
                >
                  <span>Next card</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      {pinned && (
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            Scroll
          </span>
          <span className="block h-8 w-px overflow-hidden bg-border">
            <span className="rtc-scroll-cue block h-full w-full bg-accent" />
          </span>
        </div>
      )}
    </section>
  );
}
