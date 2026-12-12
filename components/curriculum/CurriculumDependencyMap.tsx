"use client";

import { useState } from "react";
import { ArrowDown, RotateCcw } from "lucide-react";
import { Track } from "@/lib/curriculum";

interface CurriculumDependencyMapProps {
  tracks: Track[];
  activeTrackId: number;
  onSelectTrack: (trackId: number) => void;
}

interface GraphNode {
  id: number;
  code: string;
  shortTitle: string;
  x: number;
  y: number;
  w: number;
  h: number;
  stage: number;
  requires: number[];
  isSignature?: boolean;
}

interface GraphEdge {
  from: number;
  to: number;
  d: string;
}

const GRAPH_NODES: GraphNode[] = [
  {
    id: 0,
    code: "T0",
    shortTitle: "Foundations",
    x: 12,
    y: 121,
    w: 104,
    h: 58,
    stage: 0,
    requires: [],
  },
  {
    id: 1,
    code: "T1",
    shortTitle: "Solidity",
    x: 148,
    y: 121,
    w: 104,
    h: 58,
    stage: 1,
    requires: [0],
  },
  {
    id: 2,
    code: "T2",
    shortTitle: "Full-Stack",
    x: 284,
    y: 121,
    w: 104,
    h: 58,
    stage: 2,
    requires: [0, 1],
  },
  {
    id: 3,
    code: "T3",
    shortTitle: "Sys Design",
    x: 422,
    y: 22,
    w: 112,
    h: 58,
    stage: 3,
    requires: [0, 1, 2],
  },
  {
    id: 4,
    code: "T4",
    shortTitle: "AA & UX",
    x: 422,
    y: 121,
    w: 112,
    h: 58,
    stage: 3,
    requires: [0, 1, 2],
    isSignature: true,
  },
  {
    id: 5,
    code: "T5",
    shortTitle: "ZK Privacy",
    x: 422,
    y: 220,
    w: 112,
    h: 58,
    stage: 3,
    requires: [0, 1, 2],
    isSignature: true,
  },
  {
    id: 6,
    code: "T6",
    shortTitle: "Security",
    x: 568,
    y: 70,
    w: 100,
    h: 58,
    stage: 4,
    requires: [0, 1, 2, 3, 4],
  },
  {
    id: 7,
    code: "T7",
    shortTitle: "Real Systems",
    x: 568,
    y: 172,
    w: 100,
    h: 58,
    stage: 4,
    requires: [0, 1, 2, 4, 5],
  },
];

const GRAPH_EDGES: GraphEdge[] = [
  // Core chain: T0 -> T1 -> T2
  { from: 0, to: 1, d: "M 116 150 L 148 150" },
  { from: 1, to: 2, d: "M 252 150 L 284 150" },
  // Branching from T2 to specializations T3, T4, T5
  { from: 2, to: 3, d: "M 388 140 C 405 140, 405 51, 422 51" },
  { from: 2, to: 4, d: "M 388 150 L 422 150" },
  { from: 2, to: 5, d: "M 388 160 C 405 160, 405 249, 422 249" },
  // Convergence into Security (T6) & Real Systems (T7)
  { from: 3, to: 6, d: "M 534 51 C 551 51, 551 90, 568 90" },
  { from: 4, to: 6, d: "M 534 142 C 551 142, 551 108, 568 108" },
  { from: 4, to: 7, d: "M 534 158 C 551 158, 551 192, 568 192" },
  { from: 5, to: 7, d: "M 534 249 C 551 249, 551 210, 568 210" },
];

const MOBILE_STAGES = [
  { label: "Stage 1 · Core", ids: [0] },
  { label: "Stage 2 · Chain", ids: [1] },
  { label: "Stage 3 · App", ids: [2] },
  { label: "Stage 4 · Specializations", ids: [3, 4, 5] },
  { label: "Stage 5 · Production", ids: [6, 7] },
];

export default function CurriculumDependencyMap({
  tracks,
  activeTrackId,
  onSelectTrack,
}: CurriculumDependencyMapProps) {
  const [focusedId, setFocusedId] = useState<number>(4);

  const selectedNode =
    GRAPH_NODES.find((n) => n.id === focusedId) ?? GRAPH_NODES[0];
  const selectedTrack =
    tracks.find((t) => t.id === focusedId) ?? tracks[0];

  const upstreamIds = new Set(selectedNode.requires);
  const directNextIds = new Set(
    GRAPH_EDGES.filter((e) => e.from === focusedId).map((e) => e.to)
  );

  const isEdgeHighlighted = (edge: GraphEdge) => {
    if (edge.to === focusedId) return true;
    if (upstreamIds.has(edge.from) && upstreamIds.has(edge.to)) return true;
    return false;
  };

  const isEdgeNext = (edge: GraphEdge) => edge.from === focusedId;

  const actualLessons = selectedTrack
    ? selectedTrack.modules.reduce((sum, m) => sum + m.lessons.length, 0)
    : 0;

  const requiresText =
    selectedNode.requires.length === 0
      ? "No prerequisites · Entry point"
      : `Builds on ${selectedNode.requires.map((id) => `T${id}`).join(" → ")}`;

  return (
    <div
      id="roadmap-blueprint"
      className="rounded-2xl border border-border bg-bg p-6 sm:p-8 space-y-6"
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text">
            Track dependency map
          </h2>
          <p className="text-sm text-muted">
            Select any track to trace its prerequisites and inspect the build.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFocusedId(activeTrackId)}
          disabled={focusedId === activeTrackId}
          aria-label="Reset selection to active scroll track"
          className="inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg font-sans text-xs font-semibold text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Sync</span>
        </button>
      </div>

      {/* Desktop Architectural SVG Graph */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 680 300"
          className="w-full h-auto overflow-visible"
          role="group"
          aria-label="Curriculum prerequisite graph"
        >
          <defs>
            <marker
              id="dep-arrow-idle"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path
                d="M 0 1 L 5 3 L 0 5"
                fill="none"
                stroke="var(--border3)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="dep-arrow-active"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path
                d="M 0 1 L 5 3 L 0 5"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Dependency Edges */}
          {GRAPH_EDGES.map((edge) => {
            const active = isEdgeHighlighted(edge);
            const unlocks = isEdgeNext(edge);
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                d={edge.d}
                fill="none"
                stroke={
                  active || unlocks ? "var(--accent)" : "var(--border2)"
                }
                strokeWidth={active ? 2.5 : 1.5}
                strokeDasharray={unlocks ? "5 4" : undefined}
                opacity={active ? 1 : unlocks ? 0.65 : 0.7}
                markerEnd={
                  active || unlocks
                    ? "url(#dep-arrow-active)"
                    : "url(#dep-arrow-idle)"
                }
                className="transition-colors duration-200 motion-reduce:transition-none"
              />
            );
          })}

          {/* Track Nodes */}
          {GRAPH_NODES.map((node) => {
            const isSelected = focusedId === node.id;
            const isUpstream = upstreamIds.has(node.id);
            const isNext = directNextIds.has(node.id);

            const stroke = isSelected
              ? "var(--accent)"
              : isUpstream || isNext
                ? "var(--border3)"
                : "var(--border2)";

            const strokeWidth = isSelected || node.isSignature ? 2 : 1;
            const fill = isSelected
              ? "var(--bg2)"
              : isUpstream
                ? "var(--bg)"
                : "var(--bg)";

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.code}: ${node.shortTitle}`}
                aria-pressed={isSelected}
                onClick={() => setFocusedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFocusedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={12}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  className="transition-colors duration-150 motion-reduce:transition-none"
                />

                {isSelected && (
                  <rect
                    x={node.x + 12}
                    y={node.y + 4}
                    width={node.w - 24}
                    height={3}
                    rx={1.5}
                    fill="var(--accent)"
                  />
                )}

                <text
                  x={node.x + node.w / 2}
                  y={node.y + 24}
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight={600}
                  className="font-mono tabular-nums"
                  fill={
                    isSelected || isUpstream
                      ? "var(--accent)"
                      : "var(--text-secondary)"
                  }
                >
                  {node.code}
                </text>

                <text
                  x={node.x + node.w / 2}
                  y={node.y + 44}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={600}
                  className="font-sans"
                  fill="var(--text)"
                >
                  {node.shortTitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Clean Stage Flow (zero horizontal overflow) */}
      <div className="sm:hidden space-y-3">
        {MOBILE_STAGES.map((stage) => (
          <div key={stage.label} className="space-y-1.5">
            <span className="block font-sans text-xs font-semibold text-muted">
              {stage.label}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {stage.ids.map((id) => {
                const node = GRAPH_NODES.find((n) => n.id === id);
                if (!node) return null;
                const isSelected = focusedId === node.id;
                const isUpstream = upstreamIds.has(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setFocusedId(node.id)}
                    aria-pressed={isSelected}
                    className={`min-h-12 px-2.5 py-2 rounded-xl text-left border active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                      isSelected
                        ? "border-2 border-accent bg-bg2"
                        : isUpstream
                          ? "border-border3 bg-bg"
                          : "border-border bg-bg"
                    }`}
                  >
                    <span
                      className={`block font-mono text-xs font-semibold tabular-nums ${
                        isSelected || isUpstream ? "text-accent" : "text-muted"
                      }`}
                    >
                      {node.code}
                    </span>
                    <span className="block font-sans text-xs font-semibold text-text truncate">
                      {node.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Live Track & Prerequisite Readout */}
      {selectedTrack && (
        <div className="pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                {selectedTrack.number}
              </span>
              <h3 className="font-display text-base font-semibold text-text">
                {selectedTrack.name}
              </h3>
              {selectedNode.isSignature && (
                <span className="font-sans text-xs font-semibold text-accent">
                  Signature track
                </span>
              )}
            </div>
            <p className="text-sm text-muted tabular-nums">
              {requiresText} &middot; {actualLessons} lessons &middot;{" "}
              {selectedTrack.estimatedHours}h &middot; Build:{" "}
              {selectedTrack.heroProject.name}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectTrack(selectedTrack.id)}
            className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 rounded-xl border border-border2 bg-bg hover:border-accent hover:text-accent active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none font-sans text-sm font-semibold text-text transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shrink-0"
          >
            <span>Jump to {selectedTrack.number}</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
