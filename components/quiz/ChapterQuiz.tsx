"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, HelpCircle, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { QuizQuestion } from "@/lib/quizzes";
import { useProgress } from "@/app/context/ProgressContext";

interface ChapterQuizProps {
  mode: "chapter" | "module";
  title?: string;
  questions: QuizQuestion[];
  trackSlug: string;
  moduleSlug: string;
  lessonSlug?: string;
  defaultCollapsed?: boolean;
}

export default function ChapterQuiz({
  mode,
  title,
  questions,
  trackSlug,
  moduleSlug,
  lessonSlug,
  defaultCollapsed = false,
}: ChapterQuizProps) {
  const { quizResults, saveQuizResult } = useProgress();
  const quizKey =
    mode === "chapter" && lessonSlug
      ? `${trackSlug}/${moduleSlug}/${lessonSlug}`
      : `${trackSlug}/${moduleSlug}`;

  const existingResult = quizResults[quizKey];
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions || questions.length === 0) return null;

  const allAnswered = questions.every((q) => typeof selected[q.id] === "number");

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = async () => {
    if (!allAnswered) return;
    let score = 0;
    const weakSet = new Set<string>();
    const topicBreakdown: Record<string, { correct: number; total: number }> = {};

    questions.forEach((q) => {
      if (!topicBreakdown[q.topicTag]) {
        topicBreakdown[q.topicTag] = { correct: 0, total: 0 };
      }
      topicBreakdown[q.topicTag].total += 1;
      if (selected[q.id] === q.correctIndex) {
        score += 1;
        topicBreakdown[q.topicTag].correct += 1;
      } else {
        weakSet.add(q.topicTag);
      }
    });

    setSubmitted(true);
    await saveQuizResult({
      quizId: quizKey,
      trackSlug,
      moduleSlug,
      ...(lessonSlug ? { lessonSlug } : {}),
      title:
        title ||
        (mode === "module"
          ? "Module Checkpoint"
          : "Chapter Check"),
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      weakTopics: Array.from(weakSet),
      topicBreakdown,
      completedAt: Date.now(),
    });
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  const currentScore = submitted
    ? questions.filter((q) => selected[q.id] === q.correctIndex).length
    : null;
  const currentWeakTopics = submitted
    ? Array.from(
        new Set(
          questions
            .filter((q) => selected[q.id] !== q.correctIndex)
            .map((q) => q.topicTag)
        )
      )
    : [];

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2/60 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{mode === "module" ? "Module Checkpoint" : "Quick Chapter Check"}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-text">
            {title ||
              (mode === "module"
                ? "Test Your Module Setup & Concepts"
                : "Check What Stuck Before Moving On")}
          </h3>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {existingResult && !submitted && (
            <span
              className={`font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                existingResult.weakTopics.length === 0
                  ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-500 border-amber-500/30"
              }`}
            >
              Last: {existingResult.score}/{existingResult.total}
            </span>
          )}
          {defaultCollapsed && (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border border-border bg-bg hover:bg-bg3 text-text cursor-pointer"
            >
              <span>{collapsed ? "Take Quiz" : "Hide"}</span>
              {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {!collapsed && (
        <div className="space-y-5">
          {questions.map((q, idx) => {
            const picked = selected[q.id];
            const isCorrect = picked === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-border/80 bg-bg p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-text leading-snug">
                    <span className="font-mono text-xs text-accent mr-2">Q{idx + 1}.</span>
                    {q.question}
                  </p>
                  <span className="font-mono text-[10px] text-dim px-2 py-0.5 rounded bg-bg2 border border-border/50 shrink-0">
                    {q.topicTag}
                  </span>
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = picked === optIdx;
                    const isRightOption = q.correctIndex === optIdx;

                    let optionStyle =
                      "border-border bg-bg2/40 hover:border-accent/50 text-text";
                    if (submitted) {
                      if (isRightOption) {
                        optionStyle =
                          "border-emerald-500/60 bg-emerald-500/10 text-emerald-400";
                      } else if (isPicked && !isRightOption) {
                        optionStyle = "border-red-500/60 bg-red-500/10 text-red-400";
                      } else {
                        optionStyle = "border-border/50 bg-bg2/20 text-muted opacity-70";
                      }
                    } else if (isPicked) {
                      optionStyle = "border-accent bg-accent/10 text-text";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2.5 ${
                          submitted ? "cursor-default" : "cursor-pointer"
                        } ${optionStyle}`}
                      >
                        <span className="font-mono text-[11px] font-bold mt-0.5 shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`rounded-lg p-3 text-xs leading-relaxed border ${
                      isCorrect
                        ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-300"
                        : "border-amber-500/30 bg-amber-500/5 text-amber-200"
                    }`}
                  >
                    <span className="font-bold mr-1">
                      {isCorrect ? "Spot on:" : "Missed:"}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          {/* Result & Weak Topic Diagnostic Banner */}
          {submitted && currentScore !== null && (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                currentWeakTopics.length === 0
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-amber-500/40 bg-amber-500/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-bold">
                  {currentWeakTopics.length === 0 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">
                        Score: {currentScore}/{questions.length} — Profile Updated (Strong)
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span className="text-amber-400">
                        Score: {currentScore}/{questions.length} — Weak Topic Flagged on Profile
                      </span>
                    </>
                  )}
                </div>
                <Link
                  href="/profile"
                  className="font-mono text-[11px] underline text-accent hover:text-accent2"
                >
                  View Profile
                </Link>
              </div>

              {currentWeakTopics.length > 0 && (
                <p className="text-xs text-text/90 leading-relaxed">
                  You are currently weak in:{" "}
                  <strong className="text-amber-300">{currentWeakTopics.join(", ")}</strong>.
                  Read this {mode === "module" ? "module" : "chapter"} properly and retake the check once it clicks.
                </p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-3">
            {!submitted ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all ${
                  allAnswered
                    ? "bg-accent text-white hover:opacity-90 cursor-pointer"
                    : "bg-bg3 text-dim border border-border cursor-not-allowed"
                }`}
              >
                Check Answers ({Object.keys(selected).length}/{questions.length})
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-bg hover:bg-bg3 font-mono text-xs font-semibold text-text cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Check</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
