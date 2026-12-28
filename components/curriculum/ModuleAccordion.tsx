"use client";

import { useState } from "react";
import { Module, lessonModuleSlug } from "@/lib/curriculum";
import LessonItem from "./LessonItem";
import { ChevronDown } from "lucide-react";

interface ModuleAccordionProps {
  module: Module;
  trackSlug: string;
  trackColor: string;
  defaultOpen?: boolean;
}

export default function ModuleAccordion({
  module,
  trackSlug,
  trackColor,
  defaultOpen = false,
}: ModuleAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const totalMinutes = module.lessons.reduce(
    (sum, lesson) => sum + (lesson.estimatedMinutes || 0),
    0
  );

  return (
    <div className="bg-bg">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="group flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left hover:bg-bg2 active:scale-[0.995] disabled:opacity-45 disabled:pointer-events-none transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent cursor-pointer"
      >
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
            <span className="font-semibold text-accent">
              {module.number}
            </span>
            <span className="text-muted">
              {module.lessons.length} lessons &middot; {totalMinutes}m
            </span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-text group-hover:text-accent transition-colors motion-reduce:transition-none">
            {module.name}
          </h3>

          <p className="text-sm text-muted leading-relaxed">
            {module.description}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`mt-1 flex h-9 w-9 items-center justify-center rounded-full border shrink-0 transition-colors motion-reduce:transition-none ${
            isOpen
              ? "border-accent bg-accent text-white"
              : "border-border bg-bg text-muted group-hover:border-border2 group-hover:text-text"
          }`}
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {/* Always rendered, so search engines and readers without JavaScript get every lesson link. */}
      <div
        className={`grid transition-[grid-template-rows,visibility] duration-200 ease-out motion-reduce:transition-none ${
          isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="divide-y divide-border border-t border-border">
            {module.lessons.map((lesson, index) => {
              const moduleSlug = lessonModuleSlug(module, lesson);
              return (
                <LessonItem
                  key={lesson.slug}
                  lesson={lesson}
                  trackSlug={trackSlug}
                  moduleSlug={moduleSlug}
                  lessonIndex={index}
                  trackColor={trackColor}
                  prefetch={isOpen}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
