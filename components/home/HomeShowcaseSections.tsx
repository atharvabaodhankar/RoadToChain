"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { findLesson } from "@/lib/curriculum";

/**
 * Links a mistake to the lesson on that topic. The label comes from the
 * curriculum, so it stays right when modules are reordered.
 */
function lessonPlace(trackSlug: string, moduleSlug: string, lessonSlug: string) {
  const found = findLesson(trackSlug, moduleSlug, lessonSlug);
  if (!found) return { track: "Mistakes", href: "/mistakes" };
  // Module.number looks like "M0.3": track number, then displayed module number.
  const moduleNumber = found.mod.number.split(".")[1];
  return {
    track: `Track ${found.track.id} \u00b7 Module ${moduleNumber}`,
    href: `/learn/${trackSlug}/${found.moduleSlug}/${lessonSlug}`,
  };
}

const TOP_MISTAKES = [
  {
    num: "01",
    title: "I got a $512 bill for an API key",
    summary:
      "An API key is a password that lets your app use a paid service, so it works like a payment card. Mine leaked, and I still don't know how. Keep such keys on your own server, and set a spending limit before you launch.",
    ...lessonPlace("track-4", "module-4", "what-pimlico-does"),
  },
  {
    num: "02",
    title: "I thought MetaMask was the blockchain",
    summary:
      "MetaMask is a wallet app, and its job is to hold your keys. The record of who owns what lives on thousands of other computers.",
    ...lessonPlace("track-0", "module-4", "what-metamask-does"),
  },
  {
    num: "03",
    title: "I tried to keep too much data on the blockchain",
    summary:
      "My voting app worked in small tests and broke when a crowd of friends tried it. Saving data costs work, and one transaction may only do so much. Keep big data somewhere else, and store only a short fingerprint of it on the blockchain.",
    ...lessonPlace("track-1", "module-4", "blockchain-is-not-your-database"),
  },
  {
    num: "04",
    title: "I shipped old code from a tutorial",
    summary:
      "It was written for version 5 of ethers, a library that connects websites to a blockchain. The versions didn't match, and I went in circles until I noticed. Check the version first, then lock it.",
    ...lessonPlace("track-2", "module-1", "reading-and-writing-contracts"),
  },
  {
    num: "05",
    title: "I used the wrong formula in a privacy proof",
    summary:
      "I wanted to prove a fact without revealing the data behind it. The usual formula, SHA-256, needed over 30,000 checks. Poseidon, which is made for this, needed 904.",
    ...lessonPlace("track-5", "module-2", "poseidon-vs-sha256"),
  },
  {
    num: "06",
    title: "We built a report button we didn't understand",
    summary:
      "The comments in our code said popular posts were safe. The code itself removed any post after three reports. And people couldn't delete their own posts. Read what the code does, not what its comments promise.",
    ...lessonPlace("track-3", "module-5", "socio3-autopsy"),
  },
];

export function MistakesStaggerSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      TOP_MISTAKES.length - 1,
      Math.max(0, Math.round(latest * (TOP_MISTAKES.length - 1)))
    );
    setActiveIdx(idx);
  });

  const activeMistake = TOP_MISTAKES[activeIdx] ?? TOP_MISTAKES[0];

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-border bg-bg text-text px-4 py-16 md:py-24 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Sticky Editorial Rail with Live Scroll Number */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <motion.div
            initial={prefersReduced ? false : { y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.05]">
              The things nobody tells you
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Six mistakes I made while building. Each one links to the lesson on that topic.
            </p>
          </motion.div>

          {/* Giant Scroll-Linked Counter & Progress Line */}
          <div className="hidden lg:block pt-6 border-t border-border space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-6xl font-bold tracking-tight text-accent tabular-nums leading-none">
                {activeMistake.num}
              </span>
              <span className="font-mono text-xs text-muted tabular-nums">
                {activeMistake.track}
              </span>
            </div>
            <div className="h-0.5 w-full bg-bg3 overflow-hidden">
              <motion.div
                className="h-full bg-accent origin-left"
                style={{ scaleX: prefersReduced ? 1 : smoothProgress }}
              />
            </div>
            <p className="text-sm font-semibold text-text leading-snug">
              {activeMistake.title}
            </p>
          </div>

          <div>
            <Link
              href="/mistakes"
              className="group inline-flex items-center gap-2 font-sans text-sm font-semibold text-text hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl py-1"
            >
              <span>See all mistakes</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Staggered Post-Mortem List with Vertical Scroll Line */}
        <div className="lg:col-span-8 relative pl-5 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-0.5 bg-border overflow-hidden pointer-events-none"
          >
            <motion.div
              className="w-full h-full bg-accent origin-top"
              style={{ scaleY: prefersReduced ? 1 : smoothProgress }}
            />
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            {TOP_MISTAKES.map((item, idx) => {
              const isFocused = idx === activeIdx;
              return (
                <motion.div
                  key={item.num}
                  initial={
                    prefersReduced
                      ? false
                      : { y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className={`group relative block py-6 sm:py-7 transition-opacity duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl ${
                      isFocused
                        ? "opacity-100"
                        : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    {/* Hover horizontal sweep indicator */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 bottom-0 h-0.5 w-full bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out motion-reduce:transition-none"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums transition-colors motion-reduce:transition-none ${
                            isFocused ? "text-accent" : "text-muted group-hover:text-accent"
                          }`}
                        >
                          {item.num}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1.5">
                          {item.title}
                        </h3>
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-xs text-muted tabular-nums shrink-0 pl-8 sm:pl-0">
                        <span>{item.track}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity motion-reduce:transition-none" />
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-muted leading-relaxed pl-8 sm:pl-9">
                      {item.summary}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
