"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import LivingNetworkCanvas from "@/components/hero/LivingNetworkCanvas";

// Pulls in three.js, so only the desktop Mistakes banner downloads it.
const PixelBlast = dynamic(() => import("@/components/hero/PixelBlast"), { ssr: false });

function useThemeMode() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const sync = () => {
      const isDark =
        document.documentElement.classList.contains("dark") ||
        document.documentElement.getAttribute("data-theme") === "dark";
      setTheme(isDark ? "dark" : "light");
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
}

/** 1. Mistakes Hub — Crimson/Rose PixelBlast Glitch Matrix */
export function MistakesPixelBanner() {
  const theme = useThemeMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(window.innerWidth >= 768);
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-30 dark:opacity-45 select-none"
    >
      <PixelBlast
        variant="square"
        pixelSize={4}
        color={theme === "dark" ? "#fb7185" : "#e11d48"}
        patternScale={5}
        patternDensity={0.35}
        pixelSizeJitter={0.18}
        enableRipples={true}
        rippleSpeed={0.45}
        rippleThickness={0.12}
        rippleIntensityScale={0.7}
        liquid={false}
        speed={0.25}
        edgeFade={0.55}
      />
    </div>
  );
}

/** 2. Architecture Autopsies — Interactive CAD Diagnostic Blueprint Grid */
export function AutopsyBlueprintBanner({ accentColor = "#7c3aed" }: { accentColor?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const theme = useThemeMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let raf = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -1000, y: -1000, active: false };
    let scanX = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const step = 36;
      const isDark = theme === "dark";

      // Subtle architectural grid
      ctx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.045)"
        : "rgba(15, 23, 42, 0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Grid intersection ticks near pointer
      if (pointer.active) {
        for (let x = 0; x <= width; x += step) {
          for (let y = 0; y <= height; y += step) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            if (dist < 140) {
              const alpha = (1 - dist / 140) * (isDark ? 0.5 : 0.35);
              ctx.strokeStyle = accentColor;
              ctx.globalAlpha = alpha;
              ctx.beginPath();
              ctx.moveTo(x - 4, y);
              ctx.lineTo(x + 4, y);
              ctx.moveTo(x, y - 4);
              ctx.lineTo(x, y + 4);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      // Diagnostic horizontal sweep beam
      if (!reduce) {
        scanX = (scanX + 1.2) % (width + 200);
        const grad = ctx.createLinearGradient(scanX - 160, 0, scanX, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, isDark ? "rgba(124, 58, 237, 0.14)" : "rgba(124, 58, 237, 0.08)");
        ctx.fillStyle = grad;
        ctx.fillRect(Math.max(0, scanX - 160), 0, 160, height);
      }

      if (!reduce) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.y >= 0 &&
        pointer.x <= rect.width &&
        pointer.y <= rect.height;
      if (reduce) draw();
    };

    const onLeave = () => {
      pointer.active = false;
      if (reduce) draw();
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [theme, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full z-0"
    />
  );
}

/** 3. Curriculum Roadmap — Subtle Live Node Mesh */
export function CurriculumNetworkBanner() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-35 dark:opacity-45 overflow-hidden select-none"
    >
      <LivingNetworkCanvas />
    </div>
  );
}

/** 4. Glossary & FAQ — Calm Signal Dot-Matrix Wave Field */
export function ReferenceDotField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const theme = useThemeMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let raf = 0;
    let width = 0;
    let height = 0;
    let t = 0;
    const pointer = { x: -1000, y: -1000 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const spacing = 26;
      const isDark = theme === "dark";
      t += 0.02;

      for (let x = 14; x < width; x += spacing) {
        for (let y = 14; y < height; y += spacing) {
          const wave = Math.sin(x * 0.015 + t) * Math.cos(y * 0.02 - t * 0.7);
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const boost = dist < 130 ? (1 - dist / 130) * 1.4 : 0;
          const r = 1.1 + (wave + 1) * 0.35 + boost;
          const alpha =
            (isDark ? 0.14 : 0.12) + (wave + 1) * 0.05 + boost * 0.25;

          ctx.fillStyle =
            boost > 0.25
              ? isDark
                ? `rgba(167, 139, 250, ${alpha})`
                : `rgba(109, 40, 217, ${alpha})`
              : isDark
              ? `rgba(161, 161, 170, ${alpha})`
              : `rgba(82, 82, 91, ${alpha})`;

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (reduce) draw();
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full z-0"
    />
  );
}
