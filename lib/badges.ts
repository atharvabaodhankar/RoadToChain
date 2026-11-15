export interface MasteryBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  checkUnlocked: (stats: {
    completedCount: number;
    simulatorRuns: number;
    uniqueSimulators: number;
    streakDays: number;
    completedTrackSlugs: string[];
  }) => boolean;
}

export const MASTERY_BADGES: MasteryBadge[] = [
  {
    id: "first-break",
    title: "First System Broken",
    description: "Completed your first lesson on RoadToChain.",
    icon: "Zap",
    color: "#7c3aed",
    checkUnlocked: ({ completedCount }) => completedCount >= 1,
  },
  {
    id: "sim-tinkerer",
    title: "Lab Tinkerer",
    description: "Interacted with at least 3 different Web3 simulators.",
    icon: "Cpu",
    color: "#3b82f6",
    checkUnlocked: ({ uniqueSimulators }) => uniqueSimulators >= 3,
  },
  {
    id: "streak-3",
    title: "3-Day Momentum",
    description: "Maintained a 3-day consecutive learning streak.",
    icon: "Flame",
    color: "#f59e0b",
    checkUnlocked: ({ streakDays }) => streakDays >= 3,
  },
  {
    id: "ten-lessons",
    title: "Zero-Magic Apprentice",
    description: "Completed 10+ engineering lessons across tracks.",
    icon: "Award",
    color: "#14b8a6",
    checkUnlocked: ({ completedCount }) => completedCount >= 10,
  },
  {
    id: "track-finisher",
    title: "Track Certified",
    description: "Completed 100% of all lessons in any full track.",
    icon: "ShieldCheck",
    color: "#22c55e",
    checkUnlocked: ({ completedTrackSlugs }) => completedTrackSlugs.length >= 1,
  },
];

export function calculateStreakDays(timestamps: number[]): number {
  if (!timestamps.length) return 0;
  const days = new Set(
    timestamps.map((ts) => new Date(ts).toISOString().slice(0, 10))
  );
  const sorted = Array.from(days).sort().reverse();
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prevDate = new Date(sorted[i - 1]);
    const currDate = new Date(sorted[i]);
    const diffDays = Math.round(
      (prevDate.getTime() - currDate.getTime()) / 86400000
    );
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
