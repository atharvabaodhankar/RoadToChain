"use client";

import { useState, useEffect } from "react";
import { StickyNote, Save, Trash2, ChevronDown, ChevronUp, Check } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

interface LessonNotesDrawerProps {
  trackSlug: string;
  moduleSlug: string;
  lessonSlug: string;
}

export default function LessonNotesDrawer({
  trackSlug,
  moduleSlug,
  lessonSlug,
}: LessonNotesDrawerProps) {
  const { getNote, saveNote, deleteNote } = useProgress();
  const existing = getNote(trackSlug, moduleSlug, lessonSlug);
  const [isOpen, setIsOpen] = useState(Boolean(existing));
  const [draft, setDraft] = useState(existing);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setDraft(existing);
    if (existing) setIsOpen(true);
  }, [existing]);

  const handleSave = async () => {
    await saveNote(trackSlug, moduleSlug, lessonSlug, draft.trim());
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const handleDelete = async () => {
    await deleteNote(trackSlug, moduleSlug, lessonSlug);
    setDraft("");
  };

  return (
    <div className="my-6 rounded-xl border border-border bg-bg2/30 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-bg2/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <StickyNote className="w-4 h-4 text-accent" />
          <span className="font-mono text-xs font-semibold text-text">
            Personal Engineering Notes
          </span>
          {existing && (
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
              Saved
            </span>
          )}
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-muted" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted" />
        )}
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-1 border-t border-border/50 space-y-2.5">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
            placeholder="Jot down mental models, EVM gotchas, or questions for this lesson (synced to your profile)..."
            className="w-full rounded-lg bg-bg border border-border p-3 font-mono text-xs text-text placeholder:text-dim focus:outline-none focus:border-accent/60 resize-y"
          />
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-dim">
              {draft.length} chars · Stored locally & synced when signed in
            </span>
            <div className="flex items-center gap-2">
              {existing && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[11px] text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={!draft.trim()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-[11px] font-medium bg-accent text-white hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer"
              >
                {savedToast ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3 h-3" />
                    <span>Save Note</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
