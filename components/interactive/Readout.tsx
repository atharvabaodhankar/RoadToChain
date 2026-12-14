"use client";

import React from "react";

export type ReadoutTone = "neutral" | "accent" | "valid" | "invalid";

interface ReadoutProps {
  tone?: ReadoutTone;
  children: React.ReactNode;
}

const TONE_CLASS: Record<ReadoutTone, string> = {
  neutral: "text-muted",
  accent: "text-accent",
  valid: "text-success",
  invalid: "text-danger",
};

export default function Readout({ tone = "neutral", children }: ReadoutProps) {
  return (
    <div
      aria-live="polite"
      className={`pt-4 border-t border-border text-sm font-semibold leading-relaxed ${TONE_CLASS[tone]}`}
    >
      {children}
    </div>
  );
}
