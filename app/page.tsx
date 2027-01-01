import HeroSection from "@/components/hero/HeroSection";
import TracksShowcaseSection from "@/components/home/TracksShowcaseSection";
import { MistakesStaggerSection } from "@/components/home/HomeShowcaseSections";
import {
  StatsBand,
  BuilderSection,
  LessonAnatomySection,
  SystemsSection,
  ClosingSection,
} from "@/components/home/LandingSections";
import SmoothScroll from "@/components/home/SmoothScroll";
import TextLoop from "@/components/ui/TextLoop";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-text overflow-x-clip">
      <HeroSection />

      <SmoothScroll />

      {/* Everything below slides up over the pinned hero, like a sheet of paper */}
      <div className="relative z-10">
        {/* The ribbon rides on the sheet's top edge: its top half sits over the
            hero and its bottom half over the sheet, so no strip of page colour
            shows above it. The ribbon is 7.5% of the page width tall. */}
        <div className="hidden md:block relative z-10 select-none">
          <TextLoop
            text="BITCOIN ✦ BLOCKS ✦ WALLETS ✦ PRIVATE KEYS ✦ ETHEREUM ✦ TRANSACTIONS ✦ SMART CONTRACTS ✦ TOKENS ✦ NFTS ✦ GAS FEES"
            shape="wave"
            speed={80}
            direction="forward"
            separator="✦"
            curviness={40}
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

        <div className="relative rounded-t-[28px] border-t border-border bg-bg shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.45)] md:-mt-[3.75%] md:rounded-none md:border-t-0 md:pt-[3.75%] md:shadow-none">
          <StatsBand />
          <BuilderSection />
          <TracksShowcaseSection />
          <LessonAnatomySection />
          <MistakesStaggerSection />
          <SystemsSection />
          <ClosingSection />
        </div>
      </div>
    </div>
  );
}
