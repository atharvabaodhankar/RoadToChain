"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FluxLines from "./FluxLines";
import CardSwap, { Card } from "./CardSwap";

interface ConfusionCard {
  id: string;
  topic: string;
  question: string;
  assumption: string;
  reality: string;
}

const CONFUSION_CARDS: ConfusionCard[] = [
  {
    id: "01",
    topic: "AI Code Gen",
    question: "Can AI just vibe-code my smart contract?",
    assumption: "If it compiles, it's safe to deploy.",
    reality: "AI agents still ship reentrancy, missing nonces, and bad storage layouts.",
  },
  {
    id: "02",
    topic: "Network",
    question: "Who runs the blockchain?",
    assumption: "Central servers owned by a company.",
    reality: "Thousands of independent nodes verifying identical state.",
  },
  {
    id: "03",
    topic: "Storage",
    question: "Where are coins actually stored?",
    assumption: "Inside my MetaMask extension.",
    reality: "On-chain ledger mappings; wallets only store your signing keys.",
  },
  {
    id: "04",
    topic: "Gas Cost",
    question: "Why does a reverted tx still charge gas?",
    assumption: "Nothing changed, so it should be free.",
    reality: "Validators executed the opcodes up to the revert point.",
  },
  {
    id: "05",
    topic: "UX & Onboarding",
    question: "Why do most Web3 apps lose 95% of users?",
    assumption: "Everyone will write down 12 seed words.",
    reality: "Embedded smart accounts and paymasters remove wallet friction.",
  },
];

export default function HeroSection() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isDesktop, setIsDesktop] = useState(false);
  const [isLg, setIsLg] = useState(false);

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
      setIsLg(window.innerWidth >= 1024);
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

  return (
    <section
      className="relative w-full flex items-center px-6 sm:px-10 lg:px-16 overflow-hidden border-b border-border"
      style={{
        minHeight: "86vh",
        paddingTop: "6.5rem",
        paddingBottom: "4rem",
      }}
    >
      {/* WebGL FluxLines ambient canvas on desktop only */}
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

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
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

          <p className="hero-reveal hero-delay-4 mt-8 pl-5 border-l-2 border-border text-base sm:text-lg leading-relaxed text-muted max-w-xl">
            Nobody hand-writes boilerplate anymore — you build with{" "}
            <strong className="font-semibold text-text">Cursor</strong>,{" "}
            <strong className="font-semibold text-text">Claude Code</strong>,{" "}
            <strong className="font-semibold text-text">Antigravity</strong>, and{" "}
            <strong className="font-semibold text-text">Kiro</strong>. Master the systems mental models, interactive failure labs, and audit checks so your agents ship safe architecture.
          </p>

          <div className="hero-reveal hero-delay-4 mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/learn/track-0"
              className="group inline-flex items-center justify-center gap-2 rounded-xl px-7 min-h-12 bg-accent text-white font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>Begin Track 0</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>

            <Link
              href="/curriculum"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-7 min-h-12 border border-border bg-bg text-text font-semibold text-sm hover:border-border2 hover:bg-bg2 active:scale-[0.98] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              Explore Curriculum
            </Link>
          </div>
        </div>

        {/* Right Column (Desktop CardSwap) */}
        {isLg && (
          <div className="hidden lg:flex lg:col-span-6 relative w-full h-[380px] justify-center lg:justify-end items-center hero-reveal hero-delay-3 pr-10 xl:pr-14">
            <CardSwap
              width={440}
              height={210}
              cardDistance={20}
              verticalDistance={26}
              delay={3500}
              pauseOnHover={true}
            >
              {CONFUSION_CARDS.map((card) => (
                <Card key={card.id} className="p-6 text-left select-none">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-border">
                    <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                      {card.id} &middot; {card.topic}
                    </span>
                    <span className="font-mono text-xs font-semibold text-success">
                      Verified
                    </span>
                  </div>

                  <div className="mt-3 space-y-3">
                    <h4 className="font-sans text-base font-semibold tracking-tight text-text leading-snug">
                      {card.question}
                    </h4>

                    <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
                      <div>
                        <div className="text-xs font-semibold text-danger mb-1">
                          Assumption
                        </div>
                        <p className="text-xs text-muted leading-relaxed">
                          &ldquo;{card.assumption}&rdquo;
                        </p>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-success mb-1">
                          Reality
                        </div>
                        <p className="text-xs text-text leading-relaxed">
                          {card.reality}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        )}
      </div>
    </section>
  );
}
