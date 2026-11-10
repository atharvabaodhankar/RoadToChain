"use client";

import { Bookmark } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

interface LessonBookmarkButtonProps {
  trackSlug: string;
  moduleSlug: string;
  lessonSlug: string;
}

export default function LessonBookmarkButton({
  trackSlug,
  moduleSlug,
  lessonSlug,
}: LessonBookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useProgress();
  const bookmarked = isBookmarked(trackSlug, moduleSlug, lessonSlug);

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(trackSlug, moduleSlug, lessonSlug)}
      aria-pressed={bookmarked}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
        bookmarked
          ? "bg-amber-500/10 text-amber-500 border-amber-500/30 hover:bg-amber-500/20"
          : "bg-bg2/60 text-muted border-border hover:text-text hover:border-border/80"
      }`}
    >
      <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? "fill-amber-500" : ""}`} />
      <span>{bookmarked ? "Bookmarked" : "Bookmark"}</span>
    </button>
  );
}
