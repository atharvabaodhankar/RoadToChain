"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { lessonModuleSlug, tracks } from "@/lib/curriculum";
import { Magnetic, ScrollWords, scrollPageTo } from "./motion";

const firstTrack = tracks[0];
const firstModule = firstTrack.modules[0];
const firstLesson = firstModule.lessons[0];
const FIRST_LESSON_HREF = `/learn/${firstTrack.slug}/${lessonModuleSlug(firstModule, firstLesson)}/${firstLesson.slug}`;

const TOTAL_LESSONS = tracks.reduce(
  (sum, t) => sum + t.modules.reduce((n, m) => n + m.lessons.length, 0),
  0
);
const TOTAL_HOURS = tracks.reduce((sum, t) => sum + t.estimatedHours, 0);

/* ─── Numbers band ───────────────────────────────────────────────────────── */

const STATS = [
  { value: String(tracks.length), label: "tracks, taken in order" },
  { value: String(TOTAL_LESSONS), label: "short lessons" },
  { value: `~${TOTAL_HOURS}h`, label: "of reading" },
  { value: "₹0", label: "it's free" },
];

export function StatsBand() {
  return (
    <section aria-label="The course in numbers" className="px-6 sm:px-10 lg:px-16 pt-10 md:pt-6">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 border-y border-border py-8 md:grid-cols-4 md:py-10">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse gap-1 px-2 md:px-8 ${
              i > 0 ? "md:border-l md:border-border" : "md:pl-0"
            }`}
          >
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ─── About the builder ──────────────────────────────────────────────────── */

const STORY_PILLARS = [
  {
    num: "01",
    title: "Nobody explained the system.",
    body: "Tutorials jumped straight to code. They skipped the basics: what the network is, what a wallet does, and why every transaction costs a fee.",
  },
  {
    num: "02",
    title: "Nobody taught the expensive mistakes.",
    body: "I learned them the hard way: breaking my own apps, chasing strange errors, and wasting gas, the fee on every transaction.",
  },
  {
    num: "03",
    title: "Nobody writes every line by hand now.",
    body: "AI tools write a lot of the code. So each lesson explains the idea first, then gives you a prompt to try and the mistakes to look for in what comes back.",
  },
];

export function BuilderSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1.18, 1.06]);

  return (
    <section ref={sectionRef} className="px-6 sm:px-10 lg:px-16 py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Portrait: stays in view while the story scrolls past */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-bg2 sm:max-w-sm lg:max-w-none">
              <motion.div
                className="absolute inset-0"
                style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
              >
                <Image
                  src="/images/pfp.png"
                  alt="Atharva Baodhankar portrait"
                  fill
                  sizes="(max-width: 1024px) 384px, 440px"
                  className="object-cover"
                />
              </motion.div>
            </div>
            <div className="mt-5 flex max-w-xs items-baseline justify-between gap-4 sm:max-w-sm lg:max-w-none">
              <p className="font-display text-2xl font-bold tracking-tight text-text">
                Atharva Baodhankar
              </p>
              <p className="text-sm text-muted">Founder and builder</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-12 md:space-y-16">
          <div className="space-y-6">
            <p className="text-sm font-semibold text-accent">About the builder</p>
            <h2 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-text">
              <span className="rtc-line">
                <span>I built the resource</span>
              </span>
              <span className="rtc-line">
                <span className="text-accent">I wish I had.</span>
              </span>
            </h2>
          </div>

          <ScrollWords
            text="When I started, nobody explained blockchain properly. I pieced it together from dozens of sources. Now it's in one place, in order."
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.25] tracking-tight text-text"
          />

          <ol className="space-y-10">
            {STORY_PILLARS.map((pillar) => (
              <li key={pillar.num} className="relative pt-6">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-border" />
                <span
                  aria-hidden="true"
                  className="rtc-draw absolute inset-x-0 top-0 h-px bg-text"
                />
                <div className="grid grid-cols-[3rem_1fr] gap-x-4 sm:grid-cols-[5rem_1fr]">
                  <span className="pt-1.5 font-mono text-sm font-semibold text-accent tabular-nums">
                    {pillar.num}
                  </span>
                  <div className="space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-[1.15] tracking-tight text-text">
                      {pillar.title}
                    </h3>
                    <p className="max-w-xl text-base leading-relaxed text-muted">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─── What a lesson looks like ───────────────────────────────────────────── */

const LESSON_STEPS = [
  {
    num: "01",
    title: "A problem, then the idea",
    desc: "You start with a question, like what stops someone spending the same \u20b9500 twice. The plain answer comes first and the technical word after it.",
  },
  {
    num: "02",
    title: "What people get wrong",
    desc: "You see the mix-ups and mistakes to watch for. Some of them are mistakes I made myself.",
  },
  {
    num: "03",
    title: "A prompt for your AI",
    desc: "Copy it into the AI tool you use. Below it is a list of what to check before you trust the answer.",
  },
  {
    num: "04",
    title: "A short quiz",
    desc: "A few questions show what stuck. Your profile lists the topics to go back to.",
  },
];

/** One part of the sample lesson. The text is taken from the real first lesson. */
function LessonBlock({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="space-y-3">
        <p className="font-display text-xl sm:text-2xl font-semibold leading-snug tracking-tight text-text">
          If I hand Tejas a ₹500 note, I no longer have it.
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-muted">
          Online, everything is a file. If I send a file, I just sent a copy, and I still have the original. So what stops me sending the same ₹500 to three people?
        </p>
        <p className="inline-flex items-center gap-2 rounded-full border border-border2 px-3 py-1 font-mono text-xs text-text">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          the double-spend problem
        </p>
      </div>
    );
  }
  if (step === 1) {
    return (
      <ul className="space-y-3">
        {[
          "The balance must go down as soon as the first payment is accepted. If it does not, the second payment will also pass.",
          "The total amount of money should be 500 before and after. If it grows, the code is copying money.",
        ].map((line) => (
          <li key={line} className="flex gap-3 text-sm sm:text-base leading-relaxed text-text">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (step === 2) {
    return (
      <div className="space-y-3">
        <div className="rounded-xl border border-border bg-bg2 p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              Prompt
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
              <Copy className="h-3 w-3" />
              Copy
            </span>
          </div>
          <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-text">
            Write one small JavaScript file with no packages. Keep a ledger where Atharva has 500, Tejas has 0 and Esha has 0. Add a send(from, to, amount) function that refuses a payment if the sender does not have enough left&hellip;
          </p>
        </div>
        <p className="flex gap-2.5 text-sm leading-relaxed text-muted">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
          <span>Run the file yourself. The first payment should pass and the second should be refused.</span>
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <p className="font-display text-lg sm:text-xl font-semibold leading-snug tracking-tight text-text">
        Why can&apos;t you double-spend a ₹500 note?
      </p>
      <ul className="space-y-2">
        {[
          { text: "Because once you hand it over, you no longer have it", right: true },
          { text: "Because the bank watches every note", right: false },
          { text: "Because shops check every serial number online", right: false },
        ].map((option) => (
          <li
            key={option.text}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm ${
              option.right
                ? "border-success/60 bg-success/10 text-text"
                : "border-border text-muted"
            }`}
          >
            <span>{option.text}</span>
            {option.right && <Check className="h-4 w-4 shrink-0 text-success" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

const BLOCK_LABELS = ["The idea", "Watch for", "Try it with AI", "Check yourself"];

function LessonMock({ active }: { active: number }) {
  const prefersReduced = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-border2 bg-bg shadow-[0_30px_80px_-40px_color-mix(in_srgb,var(--accent)_55%,transparent)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border bg-bg2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-border3" />
          <span className="h-2.5 w-2.5 rounded-full bg-border2" />
          <span className="h-2.5 w-2.5 rounded-full bg-border2" />
        </div>
        <span className="truncate font-mono text-[11px] text-muted">
          Track 0 &middot; Lesson 1 &middot; {firstLesson.estimatedMinutes} min
        </span>
      </div>

      <div className="divide-y divide-border">
        {BLOCK_LABELS.map((label, idx) => {
          const isOpen = idx === active;
          const isDone = idx < active;
          return (
            <div key={label} className="px-5 sm:px-7">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <span
                  className={`flex items-center gap-3 font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                    isOpen ? "text-accent" : "text-muted"
                  }`}
                >
                  <span className="tabular-nums">0{idx + 1}</span>
                  <span>{label}</span>
                </span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-300 ${
                    isDone
                      ? "border-success bg-success text-bg"
                      : isOpen
                        ? "border-accent"
                        : "border-border2"
                  }`}
                >
                  {isDone && <Check className="h-3 w-3" strokeWidth={3} />}
                  {isOpen && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                </span>
              </div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="body"
                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pt-1">
                      <LessonBlock step={idx} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LessonAnatomySection() {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      LESSON_STEPS.length - 1,
      Math.max(0, Math.floor(latest * LESSON_STEPS.length))
    );
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const jumpTo = (idx: number) => {
    const el = pinRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const target = top + (travel * (idx + 0.5)) / LESSON_STEPS.length;
    scrollPageTo(target, Boolean(prefersReduced));
  };

  return (
    <section className="border-y border-border bg-bg">
      <div className="px-6 sm:px-10 lg:px-16 pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl space-y-5">
          <p className="text-sm font-semibold text-accent">Why learn this</p>
          <h2 className="max-w-4xl font-display text-4xl sm:text-6xl font-bold tracking-tight text-text leading-[1.02]">
            <span className="rtc-line">
              <span>AI writes the code.</span>
            </span>
            <span className="rtc-line">
              <span className="text-accent">So why learn this?</span>
            </span>
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-muted leading-relaxed">
            Because code can run perfectly and still lose someone&apos;s money. On a blockchain, a payment can&apos;t be undone and live code is hard to change. So you need to know what to ask your AI for, and how to check what it gives you.
          </p>
        </div>
      </div>

      {/* Desktop: the lesson stays on screen and builds itself as you scroll */}
      <div ref={pinRef} className="relative hidden lg:block lg:h-[320vh]">
        <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] items-center px-16">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-14">
            <div className="col-span-5 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-sans text-sm font-semibold text-accent">
                  What a lesson looks like
                </h3>
                <span aria-hidden="true" className="font-mono text-xs text-muted tabular-nums">
                  0{active + 1} / 0{LESSON_STEPS.length}
                </span>
              </div>
              <div className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 top-1 bottom-1 w-px bg-border" />
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-1 bottom-1 w-px origin-top bg-accent"
                  style={{ scaleY: prefersReduced ? 1 : smooth }}
                />
                <ol className="space-y-6">
                  {LESSON_STEPS.map((step, idx) => {
                    const isActive = idx === active;
                    return (
                      <li key={step.num}>
                        <button
                          type="button"
                          onClick={() => jumpTo(idx)}
                          aria-current={isActive ? "step" : undefined}
                          className={`block w-full cursor-pointer rounded-lg text-left transition-opacity duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                          }`}
                        >
                          <span className="block font-mono text-xs font-semibold text-accent tabular-nums">
                            {step.num}
                          </span>
                          <span className="mt-1 block font-display text-2xl font-semibold tracking-tight text-text leading-snug">
                            {step.title}
                          </span>
                          <span
                            className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                              isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                          >
                            <span className="min-h-0 overflow-hidden">
                              <span className="block pt-1.5 text-sm leading-relaxed text-muted">
                                {step.desc}
                              </span>
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div className="col-span-7">
              <LessonMock active={active} />
            </div>
          </div>
        </div>
      </div>

      {/* Phones and tablets: the same four steps, one after another */}
      <div className="lg:hidden px-6 sm:px-10 py-12">
        <h3 className="font-sans text-sm font-semibold text-accent">What a lesson looks like</h3>
        <ol className="mt-6 space-y-10">
          {LESSON_STEPS.map((step, idx) => (
            <li key={step.num} className="rtc-rise space-y-4">
              <div>
                <span className="block font-mono text-xs font-semibold text-accent tabular-nums">
                  {step.num}
                </span>
                <h4 className="mt-1 font-display text-2xl font-semibold tracking-tight text-text leading-snug">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
              <div aria-hidden="true" className="rounded-2xl border border-border2 bg-bg p-5">
                <LessonBlock step={idx} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── Systems I built ────────────────────────────────────────────────────── */

const BUILT_SYSTEMS = [
  { name: "Socio3", what: "A social network" },
  { name: "ChainElect", what: "A voting app" },
  { name: "ProofChain", what: "Proves a file existed" },
  { name: "ChainCure", what: "Tracks medicine to catch fakes" },
  { name: "ZeroLeak", what: "Keeps exam papers from leaking" },
];

export function SystemsSection() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start end", "end start"],
  });
  const lineX = useTransform(scrollYProgress, [0, 1], ["8%", "-58%"]);

  return (
    <section className="bg-bg overflow-x-clip">
      {/* One sentence that travels across the screen with the scroll */}
      <div ref={lineRef} className="py-16 md:py-24">
        <motion.p
          style={prefersReduced ? undefined : { x: lineX }}
          className={`font-display font-bold tracking-tight text-text ${
            prefersReduced
              ? "px-6 text-4xl md:text-6xl leading-tight"
              : "w-max whitespace-nowrap leading-none text-[13vw] md:text-[9vw] will-change-transform"
          }`}
        >
          One clear path, from your first question to{" "}
          <span className="text-accent">checking the code your AI wrote.</span>
        </motion.p>
      </div>

      <div className="px-6 sm:px-10 lg:px-16 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text leading-[1.05]">
              Systems I built
            </h2>
            <p className="max-w-sm text-base text-muted leading-relaxed">
              See how each one works and what went wrong.
            </p>
          </div>

          <ul className="border-t border-border2">
            {BUILT_SYSTEMS.map((sys, idx) => (
              <li key={sys.name} className="border-b border-border2">
                <Link
                  href="/architecture-autopsies"
                  className="group relative flex items-center justify-between gap-6 overflow-hidden px-1 py-6 sm:px-4 sm:py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-[#6d28d9] transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                  />
                  <span className="relative flex items-baseline gap-4 sm:gap-8">
                    <span className="font-mono text-xs text-muted tabular-nums transition-colors duration-300 group-hover:text-white/80">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text transition-all duration-300 ease-out group-hover:translate-x-2 group-hover:text-white motion-reduce:transition-none">
                      {sys.name}
                    </span>
                  </span>
                  <span className="relative flex items-center gap-4 text-right">
                    <span className="hidden text-base text-muted transition-colors duration-300 group-hover:text-white sm:block">
                      {sys.what}
                    </span>
                    <ArrowUpRight className="h-6 w-6 shrink-0 text-text transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white motion-reduce:transition-none sm:h-8 sm:w-8" />
                  </span>
                </Link>
                <p className="-mt-4 pb-5 pl-9 text-sm text-muted sm:hidden">{sys.what}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ─── Closing call to action ─────────────────────────────────────────────── */

export function ClosingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 15%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 28]);

  return (
    <section ref={sectionRef} className="bg-bg px-3 pb-3 sm:px-4 sm:pb-4">
      <motion.div
        style={prefersReduced ? { borderRadius: 28 } : { scale, borderRadius: radius }}
        className="relative overflow-hidden bg-[#4c1d95] px-6 py-24 text-white will-change-transform sm:px-12 md:py-36 lg:px-20"
      >
        {/* Soft rings, like blocks linking outwards */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[38, 62, 86, 110].map((size) => (
            <span
              key={size}
              className="absolute right-[-10%] top-1/2 aspect-square -translate-y-1/2 rounded-full border border-white/10"
              style={{ width: `${size}vmin` }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-6xl space-y-8">
          <h2 className="font-display font-bold tracking-tight leading-[0.98] text-[clamp(2.6rem,8vw,7rem)]">
            <span className="rtc-line">
              <span>Start where it</span>
            </span>
            <span className="rtc-line">
              <span>
                actually{" "}
                <span className="font-serif font-light italic text-[#c4b5fd]">makes sense.</span>
              </span>
            </span>
          </h2>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80">
            Your first lesson takes about {firstLesson.estimatedMinutes} minutes. It begins with a simple question: why do we need banks? You don&apos;t need a wallet or any crypto to read it.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Magnetic>
              <Link
                href={FIRST_LESSON_HREF}
                className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-white px-9 font-sans text-base font-semibold text-[#4c1d95] transition-transform active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4c1d95]"
              >
                <span>Open the first lesson</span>
                <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link
              href="/curriculum"
              className="group inline-flex items-center gap-2 rounded-xl py-2 text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="relative">
                See the curriculum
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100 motion-reduce:transition-none"
                />
              </span>
              <ArrowRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
