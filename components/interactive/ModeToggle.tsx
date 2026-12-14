"use client";

import React from "react";

export interface ModeOption<T extends string> {
  value: T;
  label: string;
}

interface ModeToggleProps<T extends string> {
  options: readonly [ModeOption<T>, ModeOption<T>];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}

export default function ModeToggle<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: ModeToggleProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-xl border border-border bg-bg2 p-1 gap-1"
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`min-h-8 px-4 py-1.5 rounded-lg text-sm font-semibold active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
              active
                ? "bg-bg border-2 border-accent text-text"
                : "border-2 border-transparent text-muted hover:text-text"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
