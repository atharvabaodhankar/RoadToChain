"use client";

import Link from "next/link";
import { Lesson } from "@/lib/curriculum";
import { ArrowUpRight } from "lucide-react";
import LessonStatusBadge from "@/components/layout/LessonStatusBadge";

interface LessonItemProps {
  lesson: Lesson;
  trackSlug: string;
  moduleSlug: string;
  lessonIndex: number;
  trackColor: string;
  /** Off while the module is collapsed, so hidden links download nothing. */
  prefetch?: boolean;
}

export default function LessonItem({
  lesson,
  trackSlug,
  moduleSlug,
  lessonIndex,
  prefetch = true,
}: LessonItemProps) {
  const lessonNumber = String(lessonIndex + 1).padStart(2, "0");

  return (
    <Link
      href={`/learn/${trackSlug}/${moduleSlug}/${lesson.slug}`}
      prefetch={prefetch ? undefined : false}
      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-bg hover:bg-bg2 transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
    >
      <div className="flex items-start gap-4 min-w-0">
        <span className="font-mono text-xs font-semibold text-accent tabular-nums pt-0.5 shrink-0">
          {lessonNumber}
        </span>

        <div className="space-y-1 min-w-0">
          <h4 className="font-sans text-sm sm:text-base font-semibold tracking-tight text-text group-hover:text-accent transition-colors motion-reduce:transition-none">
            {lesson.title}
          </h4>
          <p className="text-sm text-muted leading-relaxed">
            {lesson.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 pl-8 sm:pl-0 sm:justify-end shrink-0">
        <LessonStatusBadge
          trackSlug={trackSlug}
          moduleSlug={moduleSlug}
          lessonSlug={lesson.slug}
        />

        {lesson.isRealProject && (
          <span className="font-sans text-xs font-semibold text-accent">
            Project
          </span>
        )}

        <span className="font-mono text-xs text-muted tabular-nums">
          {lesson.estimatedMinutes}m
        </span>

        <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-accent transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
