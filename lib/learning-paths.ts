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
    subtitle: "Complete 8-track journey from raw keys & gas to ZK circuits and security audits.",
    badge: "Complete",
    trackIds: [0, 1, 2, 3, 4, 5, 6, 7],
    estimatedHours: 48,
    startUrl: "/learn/track-0",
  },
  {
    id: "frontend-to-web3",
    title: "Frontend Dev → Full-Stack Web3",
    subtitle: "Skip theory fluff—master wallets, RPCs, Solidity ABIs, event indexing, and Account Abstraction.",
    badge: "Most Popular",
    trackIds: [0, 1, 2, 4],
    estimatedHours: 24,
    startUrl: "/learn/track-2",
  },
  {
    id: "security-auditor",
    title: "Smart Contract Security & Audits",
    subtitle: "EVM storage, reentrancy, signature replay, architecture autopsies, and Spot-the-Bug labs.",
    badge: "Security",
    trackIds: [1, 3, 6, 7],
    estimatedHours: 22,
    startUrl: "/learn/track-1/module-5/reentrancy-explained",
  },
  {
    id: "aa-and-zk",
    title: "Next-Gen UX & Cryptography",
    subtitle: "ERC-4337 bundlers, paymasters, session keys, and zero-knowledge constraint systems.",
    badge: "Deep Tech",
    trackIds: [4, 5],
    estimatedHours: 14,
    startUrl: "/learn/track-4",
  },
];
