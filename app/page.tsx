import HeroSection from "@/components/hero/HeroSection";
import WhyExistsSection from "@/components/why-exists/WhyExistsSection";
import TracksShowcaseSection from "@/components/home/TracksShowcaseSection";
import {
  WhyLearnSection,
  MistakesStaggerSection,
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
          text="BITCOIN ✦ BLOCKS ✦ WALLETS ✦ PRIVATE KEYS ✦ ETHEREUM ✦ TRANSACTIONS ✦ SMART CONTRACTS ✦ TOKENS ✦ NFTS ✦ GAS FEES"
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

      {/* ── Why Learn With AI & What a Lesson Looks Like ───────── */}
      <WhyLearnSection />

      {/* ── Staggered Dark Post-Mortems ────────────────────────── */}
      <MistakesStaggerSection />

      {/* ── Scroll-Focused Closing CTA ─────────────────────────── */}
      <ClosingCtaStaggerSection />
    </div>
  );
}
