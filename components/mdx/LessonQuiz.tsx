"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, AlertTriangle, RotateCcw, HelpCircle } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";
import { evaluateQuizSubmission, QuizQuestionInput } from "@/lib/quiz-analytics";

interface LessonQuizProps {
  quizId: string;
  title?: string;
  scope?: "chapter" | "module";
  trackSlug: string;
  moduleSlug: string;
  lessonSlug?: string;
  questions: QuizQuestionInput[];
}

export default function LessonQuiz({
  quizId,
  title,
  scope = "chapter",
  trackSlug,
  moduleSlug,
  lessonSlug,
  questions = [],
}: LessonQuizProps) {
  const { quizResults, saveQuizResult } = useProgress();
  const previousResult = quizResults?.[quizId];

  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions || questions.length === 0) return null;

  const allAnswered = questions.every((_, idx) => selected[idx] !== undefined);
  const evaluation = submitted ? evaluateQuizSubmission(questions, selected) : null;

  const defaultTitle =
    scope === "module" ? "Module Mastery Check" : "Quick Chapter Check";

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = async () => {
    if (!allAnswered || submitted) return;
    const result = evaluateQuizSubmission(questions, selected);
    setSubmitted(true);

    await saveQuizResult({
      quizId,
      trackSlug,
      moduleSlug,
      ...(lessonSlug ? { lessonSlug } : {}),
      title: title || defaultTitle,
      score: result.score,
      total: result.total,
      percentage: result.percentage,
      weakTopics: result.weakTopics,
      topicBreakdown: result.topicBreakdown,
      completedAt: Date.now(),
    });
  };

  const handleRetake = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <section className="not-prose my-10 rounded-2xl border border-border bg-bg2/60 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-accent">
            <HelpCircle className="w-4 h-4" />
            <span>{scope === "module" ? "Module Check" : "Chapter Check"}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-text">
            {title || defaultTitle}
          </h3>
          <p className="text-xs sm:text-sm text-muted">
            Practical check on setups, prompting, and core mental models. Your score updates your profile.
          </p>
        </div>

        {previousResult && !submitted && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-bg font-mono text-xs text-muted shrink-0 self-start sm:self-center">
            <span>Last attempt:</span>
            <strong
              className={
                previousResult.percentage >= 70
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-amber-800 dark:text-amber-300"
              }
            >
              {previousResult.score}/{previousResult.total} ({previousResult.percentage}%)
            </strong>
          </div>
        )}
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const chosen = selected[qIdx];
          const isCorrect = submitted && chosen === q.correctIndex;

          return (
            <div
              key={qIdx}
              className="rounded-xl border border-border/80 bg-bg p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm sm:text-[15px] font-semibold text-text leading-snug">
                  <span className="font-mono text-accent mr-2">Q{qIdx + 1}.</span>
                  {q.question}
                </p>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-border bg-bg2 text-dim shrink-0">
                  {q.topic}
                </span>
              </div>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isRightOption = optIdx === q.correctIndex;

                  let optionStyle =
                    "border-border bg-bg2/40 hover:border-accent/50 text-text";
                  if (submitted) {
                    if (isRightOption) {
                      optionStyle =
                        "border-emerald-500/60 bg-emerald-500/10 text-text";
                    } else if (isSelected && !isRightOption) {
                      optionStyle =
                        "border-rose-500/60 bg-rose-500/10 text-text";
                    } else {
                      optionStyle = "border-border/50 bg-bg2/20 text-muted opacity-70";
                    }
                  } else if (isSelected) {
                    optionStyle = "border-accent bg-accent/10 text-text";
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors motion-reduce:transition-none flex items-center justify-between gap-3 ${
                        submitted ? "cursor-default" : "cursor-pointer"
                      } ${optionStyle}`}
                    >
                      <span className="leading-relaxed">{opt}</span>
                      {submitted && isRightOption && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {submitted && isSelected && !isRightOption && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`rounded-lg px-3 py-2 text-xs leading-relaxed border ${
                    isCorrect
                      ? "border-emerald-500/30 bg-emerald-500/5 text-text/90"
                      : "border-amber-500/30 bg-amber-500/5 text-text/90"
                  }`}
                >
                  <strong className="font-mono uppercase text-[10px] mr-1.5">
                    {isCorrect ? "Why that's right:" : "Atharva's note:"}
                  </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer / Submit / Result */}
      {!submitted ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <span className="font-mono text-xs text-dim">
            {Object.keys(selected).length}/{questions.length} answered
          </span>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="px-4 py-2.5 rounded-xl bg-accent text-white font-mono text-xs font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity cursor-pointer"
          >
            Check Answers &amp; Update Profile
          </button>
        </div>
      ) : (
        evaluation && (
          <div className="space-y-4 pt-2">
            {evaluation.weakTopics.length > 0 || evaluation.percentage < 70 ? (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4" />
                    <span>
                      Score: {evaluation.score}/{evaluation.total} ({evaluation.percentage}%) — Needs Review
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text/90">
                    {evaluation.weakTopics.length > 0 ? (
                      <>
                        You&apos;re weak in{" "}
                        <strong>{evaluation.weakTopics.join(", ")}</strong>.{" "}
                      </>
                    ) : null}
                    Read this module properly before moving ahead — I&apos;ve flagged it on your{" "}
                    <a href="/profile" className="underline text-accent">
                      profile
                    </a>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-bg hover:bg-bg2 font-mono text-xs font-semibold text-text cursor-pointer shrink-0 self-start sm:self-center"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      Score: {evaluation.score}/{evaluation.total} ({evaluation.percentage}%) — Cleared
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text/90">
                    Solid grasp of this section. Synced to your{" "}
                    <a href="/profile" className="underline text-accent">
                      profile
                    </a>
                    .
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-bg hover:bg-bg2 font-mono text-xs font-semibold text-text cursor-pointer shrink-0 self-start sm:self-center"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>
              </div>
            )}
          </div>
        )
      )}
    </section>
  );
}
