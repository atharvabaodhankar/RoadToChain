"use client";

import { useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/** Pulls its child a little towards the mouse. Does nothing on touch screens. */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (prefersReduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

function Word({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** A paragraph whose words light up one by one as it is scrolled through. */
export function ScrollWords({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 55%"],
  });
  const words = text.split(" ");

  if (prefersReduced) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

/**
 * Scrolls the page to a position. Uses the smooth scroller when it is
 * running, and animates by hand otherwise, because the browser's own smooth
 * scroll stops early when the page changes height on the way.
 */
export function scrollPageTo(target: number, instant = false) {
  if (typeof window === "undefined") return;
  if (instant) {
    if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
    return;
  }
  if (window.__lenis) {
    window.__lenis.scrollTo(target, {
      duration: 0.9,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  animate(window.scrollY, target, {
    duration: 0.7,
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (v) => window.scrollTo(0, v),
  });
}
