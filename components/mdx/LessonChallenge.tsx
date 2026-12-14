"use client";

import React, { useState, useEffect } from "react";
import { InteractiveFrame, Readout } from "@/components/interactive";
import { useProgress } from "@/app/context/ProgressContext";

interface LessonChallengeProps {
  id?: string;
  children: React.ReactNode;
}

export default function LessonChallenge({ id, children }: LessonChallengeProps) {
  const { simulatorUsage, trackSimulatorUsage } = useProgress();
  const challengeKey = id ? `challenge:${id}` : "challenge:generic";
  const storageKey = `rtc_challenge_draft:${challengeKey}`;

  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setAnswer(saved);
    } catch {
      // Ignore storage read errors
    }
  }, [storageKey]);

  const isCompleted =
    submitted || (id ? (simulatorUsage[challengeKey] || 0) > 0 : false);

  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;
  const canSubmit = answer.trim().length >= 12;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    try {
      localStorage.setItem(storageKey, answer);
    } catch {
      // Ignore storage write errors
    }
    setSubmitted(true);
    trackSimulatorUsage(challengeKey);
  };

  const handleReset = () => {
    setAnswer("");
    setSubmitted(false);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage remove errors
    }
  };

  const readoutTone = isCompleted ? "valid" : answer.trim() ? "accent" : "neutral";
  const readoutText = isCompleted
    ? `Reasoning recorded (${wordCount} words). Compare your trade-offs against the lesson mental model above.`
    : answer.trim()
      ? `${wordCount} words drafted — explain what fails and how you prevent it, then submit.`
      : "Write your reasoning below before checking the rest of the track.";

  return (
    <InteractiveFrame
      title="System design challenge"
      helper="Reason through the failure mode in your own words."
      onReset={answer || submitted ? handleReset : undefined}
      readout={<Readout tone={readoutTone}>{readoutText}</Readout>}
    >
      <div className="space-y-4">
        <div className="text-base leading-relaxed text-text [&_p]:my-2 [&_p]:first:mt-0 [&_p]:last:mb-0 [&_strong]:font-semibold [&_strong]:text-text [&_a]:text-accent [&_a]:underline">
          {children}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor={`challenge-input-${challengeKey}`} className="sr-only">
              Your architectural reasoning
            </label>
            <textarea
              id={`challenge-input-${challengeKey}`}
              rows={4}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write your architecture diagnosis here (at least one complete sentence)..."
              className={`w-full rounded-xl bg-bg2 p-4 text-sm sm:text-base leading-relaxed text-text placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent resize-y transition-colors motion-reduce:transition-none ${
                isCompleted ? "border-2 border-success" : "border border-border focus:border-accent"
              }`}
            />
          </div>

          <div className="flex items-center justify-end">
            <button
              type="submit"
              disabled={!canSubmit}
              className="min-h-10 px-6 rounded-xl bg-accent text-white text-sm font-semibold hover:opacity-90 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              {isCompleted ? "Update answer" : "Record answer"}
            </button>
          </div>
        </form>
      </div>
    </InteractiveFrame>
  );
}
