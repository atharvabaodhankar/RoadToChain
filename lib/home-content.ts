export interface LessonBeat {
  num: string;
  title: string;
  desc: string;
}

export interface MistakeHighlight {
  title: string;
  detail: string;
  location: string;
}

export const LESSON_BEATS: LessonBeat[] = [
  {
    num: "01",
    title: "The real problem",
    desc: "Every chapter starts with a live bug or production outage. Never a dictionary definition.",
  },
  {
    num: "02",
    title: "Mental model and lab",
    desc: "Break Merkle trees, corrupt nodes, or stall validators yourself before touching code.",
  },
  {
    num: "03",
    title: "The mistake I made",
    desc: "What broke when I shipped it wrong the first time and how much gas or time it cost.",
  },
  {
    num: "04",
    title: "AI shortcut and checks",
    desc: "Copy-ready spec for Cursor, Claude Code, Antigravity, or Kiro, plus deploy checks before shipping.",
  },
];

export const FEATURED_MISTAKES: MistakeHighlight[] = [
  {
    title: "I thought MetaMask held my coins",
    detail: "Asked if MetaMask was down when a transfer failed. Wallets only store keys. State lives on thousands of nodes.",
    location: "Track 0 · Module 4",
  },
  {
    title: "I stored full text directly on-chain",
    detail: "Every write hit unpredictable block gas limits. Blockchains verify state; bulky data belongs off-chain on IPFS.",
    location: "Track 1 · Module 1",
  },
  {
    title: "I forgot nonces in signature checks",
    detail: "Off-chain approvals could be replayed forever. Bind every signature to a chain ID, contract, and nonce.",
    location: "Track 6 · Module 1",
  },
];

export const TRACK_ONE_LINERS: Record<string, string> = {
  "track-0": "Where keys, balances, gas, and blocks actually live before you write a line of code.",
  "track-1": "Solidity storage slots, calldata vs memory, access control, and contract lifecycles.",
  "track-2": "Connecting React and Node backends to contracts without RPC rate-limit traps.",
  "track-3": "Distributed systems design, indexing trade-offs, and architecture post-mortems.",
  "track-4": "Replace seed phrases and gas popups with ERC-4337 smart accounts and paymasters.",
  "track-5": "Build Circom circuits, avoid under-constrained bugs, and verify zero-knowledge proofs.",
  "track-6": "Spot reentrancy, signature replay, Shamir secret sharing pitfalls, and upgrade bugs.",
  "track-7": "Production patterns across rollups, multisigs, proxies, and resilient RPC routing.",
};

export const COVERED_STACK =
  "Next.js, Solidity, viem, wagmi, Privy, Pimlico, Circom, The Graph, IPFS, Base, Cursor, Claude Code.";
