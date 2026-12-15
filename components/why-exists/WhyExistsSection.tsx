"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function WhyExistsSection() {
  return (
    <section className="relative border-b border-border px-6 py-24 sm:px-10 lg:px-16 bg-bg">
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Founder Context */}
        <div className="lg:col-span-4 flex flex-col items-start lg:sticky lg:top-[120px] lg:h-fit">
          <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-border bg-bg2 mb-6">
            <Image
              src="/images/pfp.png"
              alt="Atharva Baodhankar"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <h3 className="font-sans font-semibold text-base text-text">
            Atharva Baodhankar
          </h3>
          <p className="font-sans text-sm text-muted mt-1">
            Founder &amp; Builder
          </p>

          <div className="mt-6 pt-6 border-t border-border w-full space-y-1.5">
            <span className="block font-sans text-xs font-semibold text-text">
              Shipped systems
            </span>
            <p className="font-mono text-xs text-muted leading-relaxed">
              Socio3 &middot; ProofChain &middot; ChainCure &middot; ZeroLeak
            </p>
          </div>
        </div>

        {/* Right Column: Editorial Story */}
        <div className="lg:col-span-8 space-y-10 lg:pl-4 max-w-2xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUpVariant}
            className="space-y-6"
          >
            <h2 className="font-serif font-light text-3xl sm:text-4xl tracking-tight text-text leading-[1.15]">
              I built the resource I wish I had.
            </h2>

            <div className="font-sans text-base leading-relaxed text-muted space-y-5 max-w-prose">
              <p>
                When I started, there wasn&apos;t a single YouTube video or website that explained blockchain properly. Scattered tutorials rushed straight into writing smart contracts while completely skipping how distributed networks, wallets, RPCs, and gas actually work under the hood — so I had to piece it all together across dozens of sources and put it into one place here.
              </p>
              <p>
                Nobody taught the common, expensive mistakes almost every developer makes starting out. I had to learn those lessons the hard way — by breaking live apps, debugging mysterious failures, and wasting gas.
              </p>
              <p>
                And today nobody codes every contract line by hand anymore — builders ship with AI coding agents like Cursor, Claude Code, Antigravity, and Kiro. So RoadToChain adapts to that reality too: pairing clear systems mental models with AI-ready prompts and the exact bugs to catch before your agent deploys.
              </p>
              <p className="text-text font-semibold">
                I built this so fellow developers have one clear, honest path — without piecing together broken tutorials or fighting AI-generated contracts blind.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="font-sans font-semibold text-sm text-text">
                Start with real systems intuition
              </p>
              <p className="font-sans text-sm text-muted">
                Open Track 0 to see where funds, keys, and state actually live.
              </p>
            </div>

            <Link
              href="/learn/track-0"
              className="group inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent hover:opacity-80 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-xl"
            >
              <span>Start Track 0</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
