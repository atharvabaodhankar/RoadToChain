export interface LearningPath {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  trackIds: number[];
  estimatedHours: number;
  startUrl: string;
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "all",
    title: "Full Systems Mastery",
    subtitle: "All 8 tracks in order, from your first question about blockchain to designing your own system.",
    badge: "Complete",
    trackIds: [0, 1, 2, 3, 4, 5, 6, 7],
    estimatedHours: 29,
    startUrl: "/learn/track-0",
  },
  {
    id: "frontend-to-web3",
    title: "Frontend Dev → Full-Stack Web3",
    subtitle: "For developers: the basics, reading Solidity, connecting an app, and logins without seed phrases.",
    badge: "For builders",
    trackIds: [0, 1, 2, 4],
    estimatedHours: 17,
    startUrl: "/learn/track-0",
  },
  {
    id: "security-auditor",
    title: "Smart Contract Security & Audits",
    subtitle: "Read contracts, design safer systems, and learn how attacks and audits work. Needs Track 0 basics.",
    badge: "Security",
    trackIds: [1, 3, 6, 7],
    estimatedHours: 14,
    startUrl: "/learn/track-1",
  },
  {
    id: "aa-and-zk",
    title: "Next-Gen UX & Cryptography",
    subtitle: "Smart accounts, sponsored gas, and proving facts without showing the data. Needs Tracks 0 to 3.",
    badge: "Deep Tech",
    trackIds: [4, 5],
    estimatedHours: 7,
    startUrl: "/learn/track-4",
  },
];
