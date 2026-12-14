"use client";

import React from "react";

export type NodeVisualState = "idle" | "active" | "changed" | "valid" | "proof";

interface DiagramNodeProps {
  label: string;
  value?: string;
  fullValue?: string;
  meta?: string;
  state?: NodeVisualState;
  onClick?: () => void;
  ariaPressed?: boolean;
  className?: string;
}

const STATE_CLASS: Record<NodeVisualState, string> = {
  idle: "border border-border bg-bg text-text",
  active: "border-2 border-accent bg-bg text-text",
  proof: "border-2 border-accent bg-bg2 text-text",
  changed: "border-2 border-danger bg-bg text-text",
  valid: "border-2 border-success bg-bg text-text",
};

const VALUE_CLASS: Record<NodeVisualState, string> = {
  idle: "text-muted",
  active: "text-accent",
  proof: "text-accent",
  changed: "text-danger",
  valid: "text-success",
};

export default function DiagramNode({
  label,
  value,
  fullValue,
  meta,
  state = "idle",
  onClick,
  ariaPressed,
  className = "",
}: DiagramNodeProps) {
  const baseClass = `w-full min-h-[56px] rounded-xl px-4 py-3 text-left flex flex-col justify-center gap-1 transition-colors duration-200 motion-reduce:transition-none ${STATE_CLASS[state]} ${className}`;

  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm sm:text-base font-semibold tracking-tight leading-snug">
          {label}
        </span>
        {meta && (
          <span className={`text-xs font-semibold shrink-0 ${VALUE_CLASS[state]}`}>
            {meta}
          </span>
        )}
      </div>
      {value !== undefined && (
        <span
          title={fullValue || value}
          className={`font-mono text-base sm:text-lg font-semibold tabular-nums truncate ${VALUE_CLASS[state]}`}
        >
          {value}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={ariaPressed}
        className={`${baseClass} hover:border-accent active:scale-[0.99] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer`}
      >
        {content}
      </button>
    );
  }

  return <div className={baseClass}>{content}</div>;
}
