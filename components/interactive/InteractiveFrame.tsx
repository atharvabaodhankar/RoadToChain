"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

interface InteractiveFrameProps {
  title: string;
  helper?: string;
  onReset?: () => void;
  resetLabel?: string;
  controls?: React.ReactNode;
  readout?: React.ReactNode;
  children: React.ReactNode;
}

export default function InteractiveFrame({
  title,
  helper,
  onReset,
  resetLabel = "Reset",
  controls,
  readout,
  children,
}: InteractiveFrameProps) {
  return (
    <section className="not-prose my-8 rounded-[16px] border border-border bg-bg p-6 sm:p-8 font-sans space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h3 className="font-sans text-[18px] sm:text-[20px] font-semibold tracking-tight text-text leading-snug">
            {title}
          </h3>
          {helper && (
            <p className="text-sm text-muted leading-relaxed">{helper}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {controls}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-2 min-h-10 px-4 rounded-xl text-sm font-semibold text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{resetLabel}</span>
            </button>
          )}
        </div>
      </div>

      <div className="w-full">{children}</div>

      {readout}
    </section>
  );
}
