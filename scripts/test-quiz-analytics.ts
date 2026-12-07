import assert from "node:assert/strict";
import {
  evaluateQuizSubmission,
  aggregateWeakTopics,
  getOverallQuizStats,
  mergeQuizResults,
  QuizQuestionInput,
} from "../lib/quiz-analytics";
import type { QuizResult } from "../lib/firebase";

const sampleQuestions: QuizQuestionInput[] = [
  {
    question: "Why do we need a shared ledger?",
    options: ["Speed", "Prevent double-spend without a central bank", "Free storage"],
    correctIndex: 1,
    explanation: "Digital files copy easily; a shared ledger prevents double-spending.",
    topic: "Trust & Double-Spend",
  },
  {
    question: "What should you tell your AI agent when building a local ledger?",
    options: [
      "Connect straight to mainnet",
      "Use sequential nonces and in-memory state first",
      "Hardcode your real private key",
    ],
    correctIndex: 1,
    explanation: "Start locally with sequential nonces and never use real keys.",
    topic: "Prompting & AI Setup",
  },
  {
    question: "How do you keep private keys safe in a repo?",
    options: ["Commit .env", "Put in .env.local + .gitignore", "Paste in README"],
    correctIndex: 1,
    explanation: "Always keep secrets in .env.local and ignore them in git.",
    topic: "Prompting & AI Setup",
  },
];

// 1. Empty questions edge case
const emptyEval = evaluateQuizSubmission([], {});
assert.equal(emptyEval.score, 0);
assert.equal(emptyEval.total, 0);
assert.equal(emptyEval.percentage, 0);
assert.deepEqual(emptyEval.weakTopics, []);

// 2. All correct -> 100%, no weak topics
const perfectEval = evaluateQuizSubmission(sampleQuestions, { 0: 1, 1: 1, 2: 1 });
assert.equal(perfectEval.score, 3);
assert.equal(perfectEval.percentage, 100);
assert.deepEqual(perfectEval.weakTopics, []);

// 3. Partial miss (1/2 in Prompting & AI Setup = 50% < 70%) -> flagged weak
const partialEval = evaluateQuizSubmission(sampleQuestions, { 0: 1, 1: 0, 2: 1 });
assert.equal(partialEval.score, 2);
assert.equal(partialEval.percentage, 67);
assert.deepEqual(partialEval.weakTopics, ["Prompting & AI Setup"]);

// 4. Aggregation across multiple quizzes + retake improvement
const quizResults: Record<string, QuizResult> = {
  "track-0/module-1/trust-problem": {
    quizId: "track-0/module-1/trust-problem",
    trackSlug: "track-0",
    moduleSlug: "module-1",
    lessonSlug: "trust-problem",
    title: "The Trust Problem",
    score: partialEval.score,
    total: partialEval.total,
    percentage: partialEval.percentage,
    weakTopics: partialEval.weakTopics,
    topicBreakdown: partialEval.topicBreakdown,
    completedAt: Date.now(),
  },
  "track-0/module-3/rpc-explained": {
    quizId: "track-0/module-3/rpc-explained",
    trackSlug: "track-0",
    moduleSlug: "module-3",
    lessonSlug: "rpc-explained",
    title: "RPC Explained",
    score: 0,
    total: 2,
    percentage: 0,
    weakTopics: ["RPC & Testnets"],
    topicBreakdown: {
      "RPC & Testnets": { correct: 0, total: 2 },
    },
    completedAt: Date.now(),
  },
};

const weak = aggregateWeakTopics(quizResults);
assert.equal(weak.length, 2);
assert.equal(weak[0].topic, "RPC & Testnets");
assert.equal(weak[0].accuracy, 0);
assert.equal(weak[1].topic, "Prompting & AI Setup");
assert.equal(weak[1].accuracy, 50);

const stats = getOverallQuizStats(quizResults);
assert.equal(stats.quizzesTaken, 2);
assert.equal(stats.totalCorrect, 2);
assert.equal(stats.totalQuestions, 5);
assert.equal(stats.averagePercentage, 40);

// 5. Empty aggregate check
assert.deepEqual(aggregateWeakTopics(undefined), []);
assert.equal(getOverallQuizStats(undefined).quizzesTaken, 0);

// 6. mergeQuizResults keeps whichever attempt has the newer completedAt timestamp
const olderDb: Record<string, QuizResult> = {
  "track-0/module-1/trust-problem": {
    ...quizResults["track-0/module-1/trust-problem"],
    score: 1,
    percentage: 33,
    completedAt: 1000,
  },
  "track-0/module-2/what-is-a-block": {
    ...quizResults["track-0/module-1/trust-problem"],
    quizId: "track-0/module-2/what-is-a-block",
    score: 3,
    percentage: 100,
    completedAt: 2000,
  },
};
const newerLocal: Record<string, QuizResult> = {
  "track-0/module-1/trust-problem": {
    ...quizResults["track-0/module-1/trust-problem"],
    score: 3,
    percentage: 100,
    weakTopics: [],
    completedAt: 5000,
  },
};
const merged = mergeQuizResults(newerLocal, olderDb);
assert.equal(merged["track-0/module-1/trust-problem"].score, 3);
assert.equal(merged["track-0/module-1/trust-problem"].completedAt, 5000);
assert.equal(merged["track-0/module-2/what-is-a-block"].score, 3);

console.log("All quiz analytics tests passed!");
