import type { QuizResult, QuizTopicStat } from "@/lib/firebase";

export interface QuizQuestionInput {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface EvaluatedQuiz {
  score: number;
  total: number;
  percentage: number;
  topicBreakdown: Record<string, QuizTopicStat>;
  weakTopics: string[];
}

export interface WeakTopicSummary {
  topic: string;
  correct: number;
  total: number;
  accuracy: number;
  recommendedLessons: Array<{
    quizId: string;
    title: string;
    trackSlug: string;
    moduleSlug: string;
    lessonSlug?: string;
    percentage: number;
  }>;
}

export const WEAK_TOPIC_THRESHOLD = 70;

export function evaluateQuizSubmission(
  questions: QuizQuestionInput[],
  selectedAnswers: Record<number, number>
): EvaluatedQuiz {
  if (questions.length === 0) {
    return {
      score: 0,
      total: 0,
      percentage: 0,
      topicBreakdown: {},
      weakTopics: [],
    };
  }

  let score = 0;
  const topicBreakdown: Record<string, QuizTopicStat> = {};

  questions.forEach((q, idx) => {
    const topic = q.topic.trim() || "General";
    if (!topicBreakdown[topic]) {
      topicBreakdown[topic] = { correct: 0, total: 0 };
    }
    topicBreakdown[topic].total += 1;

    if (selectedAnswers[idx] === q.correctIndex) {
      score += 1;
      topicBreakdown[topic].correct += 1;
    }
  });

  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  const weakTopics = Object.entries(topicBreakdown)
    .filter(([, stat]) => {
      if (stat.total === 0) return false;
      const accuracy = Math.round((stat.correct / stat.total) * 100);
      return accuracy < WEAK_TOPIC_THRESHOLD;
    })
    .map(([topic]) => topic);

  return {
    score,
    total,
    percentage,
    topicBreakdown,
    weakTopics,
  };
}

export function aggregateWeakTopics(
  quizResults: Record<string, QuizResult> | undefined
): WeakTopicSummary[] {
  if (!quizResults) return [];

  const topicMap: Record<
    string,
    {
      correct: number;
      total: number;
      lessons: Map<
        string,
        {
          quizId: string;
          title: string;
          trackSlug: string;
          moduleSlug: string;
          lessonSlug?: string;
          percentage: number;
        }
      >;
    }
  > = {};

  Object.values(quizResults).forEach((result) => {
    const breakdown = result.topicBreakdown || {};
    Object.entries(breakdown).forEach(([topic, stat]) => {
      if (!topicMap[topic]) {
        topicMap[topic] = {
          correct: 0,
          total: 0,
          lessons: new Map(),
        };
      }
      topicMap[topic].correct += stat.correct;
      topicMap[topic].total += stat.total;

      const topicAcc = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 100;
      if (topicAcc < WEAK_TOPIC_THRESHOLD) {
        topicMap[topic].lessons.set(result.quizId, {
          quizId: result.quizId,
          title: result.title,
          trackSlug: result.trackSlug,
          moduleSlug: result.moduleSlug,
          lessonSlug: result.lessonSlug,
          percentage: result.percentage,
        });
      }
    });
  });

  return Object.entries(topicMap)
    .map(([topic, data]) => {
      const accuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
      return {
        topic,
        correct: data.correct,
        total: data.total,
        accuracy,
        recommendedLessons: Array.from(data.lessons.values()),
      };
    })
    .filter((item) => item.total > 0 && item.accuracy < WEAK_TOPIC_THRESHOLD)
    .sort((a, b) => a.accuracy - b.accuracy);
}

export function getOverallQuizStats(quizResults: Record<string, QuizResult> | undefined) {
  const entries = Object.values(quizResults || {});
  if (entries.length === 0) {
    return {
      quizzesTaken: 0,
      averagePercentage: 0,
      totalCorrect: 0,
      totalQuestions: 0,
    };
  }

  const totalCorrect = entries.reduce((sum, r) => sum + r.score, 0);
  const totalQuestions = entries.reduce((sum, r) => sum + r.total, 0);
  const averagePercentage =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return {
    quizzesTaken: entries.length,
    averagePercentage,
    totalCorrect,
    totalQuestions,
  };
}

export function mergeQuizResults(
  localResults: Record<string, QuizResult> | undefined,
  dbResults: Record<string, QuizResult> | undefined
): Record<string, QuizResult> {
  const merged: Record<string, QuizResult> = { ...(localResults || {}) };
  Object.entries(dbResults || {}).forEach(([quizId, dbEntry]) => {
    const localEntry = merged[quizId];
    if (!localEntry || (dbEntry.completedAt || 0) >= (localEntry.completedAt || 0)) {
      merged[quizId] = dbEntry;
    }
  });
  return merged;
}
