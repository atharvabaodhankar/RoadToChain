"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ListTree,
  X,
} from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

export interface SidebarLessonItem {
  slug: string;
  title: string;
  estimatedMinutes: number;
  moduleSlug: string;
}

export interface SidebarModuleItem {
  id: string;
  number: string;
  name: string;
  lessons: SidebarLessonItem[];
}

interface LessonSidebarLayoutProps {
  trackSlug: string;
  trackNumber: string;
  trackName: string;
  trackColor: string;
  modules: SidebarModuleItem[];
  currentLessonSlug: string;
  children: React.ReactNode;
}

export default function LessonSidebarLayout({
  trackSlug,
  trackNumber,
  trackName,
  trackColor,
  modules,
  currentLessonSlug,
  children,
}: LessonSidebarLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const { isComplete, getCompletedCountForTrack } = useProgress();

  // Auto-expand the module containing the current lesson
  const activeModuleId = useMemo(() => {
    const found = modules.find((m) =>
      m.lessons.some((l) => l.slug === currentLessonSlug)
    );
    return found?.id || modules[0]?.id || "";
  }, [modules, currentLessonSlug]);

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() =>
    activeModuleId ? { [activeModuleId]: true } : {}
  );

  useEffect(() => {
    if (activeModuleId) {
      setExpandedModules((prev) => ({ ...prev, [activeModuleId]: true }));
    }
  }, [activeModuleId]);

  useEffect(() => {
    const saved = localStorage.getItem("lesson-sidebar-collapsed");
    if (saved === "true") {
      setIsCollapsed(true);
    }
  }, []);

  const toggleSidebar = () => {
    const next = !isCollapsed;
    setIsCollapsed(next);
    localStorage.setItem("lesson-sidebar-collapsed", String(next));
  };

  const toggleModule = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const totalLessons = useMemo(
    () => modules.reduce((acc, m) => acc + m.lessons.length, 0),
    [modules]
  );
  const completedCount = getCompletedCountForTrack(trackSlug);
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const filteredModules = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return modules;
    return modules
      .map((m) => ({
        ...m,
        lessons: m.lessons.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            m.name.toLowerCase().includes(q)
        ),
      }))
      .filter((m) => m.lessons.length > 0);
  }, [modules, filterQuery]);

  const sidebarBody = (onNavigate?: () => void, showCollapseBtn = false) => (
    <div className="flex flex-col h-full">
      {/* Track Header + Progress */}
      <div className="p-4 border-b border-border/60 space-y-3 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/learn/${trackSlug}`}
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted hover:text-text uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            <span>Track Overview</span>
          </Link>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border"
              style={{
                color: trackColor,
                borderColor: `${trackColor}40`,
                backgroundColor: `${trackColor}12`,
              }}
            >
              {trackNumber}
            </span>
            {showCollapseBtn && (
              <button
                type="button"
                onClick={toggleSidebar}
                title="Collapse Sidebar"
                className="p-1 rounded-md text-muted hover:text-text hover:bg-bg3 transition-colors cursor-pointer"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <p className="text-sm font-bold tracking-tight text-text leading-snug">
          {trackName}
        </p>

        {/* Live Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="text-muted">
              {completedCount}/{totalLessons} lessons
            </span>
            <span className="font-semibold" style={{ color: trackColor }}>
              {progressPct}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-bg3 overflow-hidden border border-border/40">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%`, backgroundColor: trackColor }}
            />
          </div>
        </div>

        {/* Quick Filter */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-dim absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter lessons..."
            className="w-full rounded-lg bg-bg border border-border/80 pl-8 pr-2.5 py-1.5 font-mono text-[11px] text-text placeholder:text-dim focus:outline-none focus:border-accent/60 transition-colors"
          />
        </div>
      </div>

      {/* Scrollable Modules & Lessons */}
      <nav aria-label="Lessons in this track" className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
        {filteredModules.length === 0 ? (
          <div className="py-8 text-center font-mono text-[11px] text-dim">
            No matching lessons
          </div>
        ) : (
          filteredModules.map((mod) => {
            const isExpanded = filterQuery.trim()
              ? true
              : !!expandedModules[mod.id];
            const modCompleted = mod.lessons.filter((l) =>
              isComplete(trackSlug, l.moduleSlug, l.slug)
            ).length;

            return (
              <div
                key={mod.id}
                className="rounded-xl border border-border/50 bg-bg/40 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-bg3/60 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold text-dim uppercase tracking-wider">
                      <span>{mod.number}</span>
                      <span>·</span>
                      <span>
                        {modCompleted}/{mod.lessons.length}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-text truncate mt-0.5">
                      {mod.name}
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-muted shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-muted shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <ul className="px-1.5 pb-2 pt-0.5 space-y-0.5 border-t border-border/40">
                    {mod.lessons.map((les) => {
                      const isCurrent = les.slug === currentLessonSlug;
                      const done = isComplete(trackSlug, les.moduleSlug, les.slug);
                      const lessonUrl = `/learn/${trackSlug}/${les.moduleSlug}/${les.slug}`;

                      return (
                        <li key={les.slug}>
                          <Link
                            href={lessonUrl}
                            onClick={onNavigate}
                            className={`group relative flex items-start gap-2 py-1.5 px-2.5 rounded-lg text-[12px] leading-snug transition-all ${
                              isCurrent
                                ? "bg-bg3 text-text font-semibold shadow-sm"
                                : "text-muted hover:text-text hover:bg-bg3/50"
                            }`}
                          >
                            {isCurrent && (
                              <span
                                className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full"
                                style={{ backgroundColor: trackColor }}
                              />
                            )}
                            <span className="mt-0.5 shrink-0">
                              {done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <span
                                  className={`block w-2 h-2 rounded-full mt-1 mx-0.5 ${
                                    isCurrent ? "" : "bg-border"
                                  }`}
                                  style={
                                    isCurrent
                                      ? { backgroundColor: trackColor }
                                      : undefined
                                  }
                                />
                              )}
                            </span>
                            <span className="flex-1 min-w-0 break-words">
                              {les.title}
                            </span>
                            <span className="font-mono text-[9px] text-dim shrink-0 mt-0.5">
                              {les.estimatedMinutes}m
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </nav>
    </div>
  );

  return (
    <div className="w-full relative">
      {/* ── DESKTOP FIXED LEFT SIDEBAR ─────────────────────────────────── */}
      <aside
        className={`hidden lg:flex flex-col fixed top-14 left-0 bottom-0 z-30 bg-bg2/95 backdrop-blur-md border-r border-border transition-all duration-300 ease-in-out select-none ${
          isCollapsed ? "w-12" : "w-72"
        }`}
      >
        {isCollapsed ? (
          <div className="flex flex-col items-center py-4 gap-4 h-full">
            <button
              type="button"
              onClick={toggleSidebar}
              title="Expand Lesson Sidebar"
              className="p-2 rounded-lg border border-border bg-bg hover:bg-bg3 text-muted hover:text-text transition-colors cursor-pointer"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
            <div
              className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border"
              style={{
                color: trackColor,
                borderColor: `${trackColor}40`,
                backgroundColor: `${trackColor}12`,
              }}
            >
              {trackNumber}
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col h-full w-72">
            {sidebarBody(undefined, true)}
          </div>
        )}
      </aside>

      {/* ── MOBILE DRAWER TRIGGER & OVERLAY ────────────────────────────── */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-bg2/95 border border-border text-text shadow-xl backdrop-blur-md font-mono text-xs font-semibold cursor-pointer"
      >
        <ListTree className="w-4 h-4 text-accent" />
        <span>Lessons ({completedCount}/{totalLessons})</span>
      </button>

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] h-full bg-bg2 border-r border-border flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-text uppercase">
                Track Curriculum
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg3 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              {sidebarBody(() => setMobileOpen(false))}
            </div>
          </div>
        </div>
      )}

      {/* ── MAIN CONTENT AREA (Reflows cleanly beside fixed sidebar) ───── */}
      <div
        className={`min-w-0 transition-all duration-300 ease-in-out ${
          isCollapsed ? "lg:pl-12" : "lg:pl-72"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
