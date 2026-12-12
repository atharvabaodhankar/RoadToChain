"use client";

import HeroSection from "@/components/hero/HeroSection";
import WhyExistsSection from "@/components/why-exists/WhyExistsSection";
import TracksShowcaseSection from "@/components/home/TracksShowcaseSection";
import {
  AIStrategyAndFlowSections,
  MistakesStaggerSection,
  KineticStackSection,
  ClosingCtaStaggerSection,
} from "@/components/home/HomeShowcaseSections";
import TextLoop from "@/components/ui/TextLoop";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-text overflow-x-clip">
      <HeroSection />

      {/* ── Dynamic Text Ribbon (Hidden on Mobile) ───────────────── */}
      <div className="hidden md:block relative py-0 overflow-hidden bg-transparent select-none">
        <TextLoop
          text="SOLIDITY ✦ SMART CONTRACTS ✦ EVM MEMORY ✦ ACCOUNT ABSTRACTION ✦ ZERO KNOWLEDGE ✦ PROOF OF STAKE ✦ GAS OPTIMIZATION ✦ WEB3 ARCHITECTURE"
          shape="wave"
          speed={80}
          direction="forward"
          separator="✦"
          curviness={28}
          fontSize={18}
          fontWeight={800}
          letterSpacing={3}
          uppercase
          color="#ffffff"
          ribbon
          ribbonColor="var(--accent)"
          ribbonWidth={48}
          viewBoxHeight={90}
          pauseOnHover
        />
      </div>

      <WhyExistsSection />

      {/* ── 8-Track Winding Staggered Roadmap ──────────────────── */}
      <TracksShowcaseSection />

      {/* ── Repositioned: AI Strategy & Lesson Structure ───────── */}
      <AIStrategyAndFlowSections />

      {/* ── Staggered Dark Post-Mortems ────────────────────────── */}
      <MistakesStaggerSection />

      {/* ── Kinetic Parallax Stack ─────────────────────────────── */}
      <KineticStackSection />

      {/* ── Scroll-Focused Closing CTA ─────────────────────────── */}
      <ClosingCtaStaggerSection />
    </div>
  );
}
