export interface GlossaryEntry {
  slug: string;
  term: string;
  category: "EVM" | "Cryptography" | "Account Abstraction" | "Architecture" | "Security";
  shortDef: string;
  gotcha: string;
  lessonUrl: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    slug: "calldata",
    term: "calldata",
    category: "EVM",
    shortDef:
      "Read-only, non-modifiable byte array containing the 4-byte function selector and ABI-encoded arguments sent to a smart contract.",
    gotcha:
      "Using calldata instead of memory for external function array/struct parameters avoids copying bytes and saves significant gas.",
    lessonUrl: "/learn/track-1/module-1/storage-vs-memory",
  },
  {
    slug: "sload-sstore",
    term: "SLOAD / SSTORE",
    category: "EVM",
    shortDef:
      "EVM opcodes that read from (SLOAD) and write to (SSTORE) persistent 32-byte contract storage slots.",
    gotcha:
      "SSTORE from zero to non-zero costs 20,000+ gas. Packing multiple smaller variables into one 32-byte slot cuts storage writes.",
    lessonUrl: "/learn/track-1/module-4/optimizing-smart-contract-storage",
  },
  {
    slug: "delegatecall",
    term: "delegatecall",
    category: "EVM",
    shortDef:
      "Executes another contract's bytecode in the context of the calling contract's storage, msg.sender, and msg.value.",
    gotcha:
      "Storage slot layouts between proxy and implementation contracts must match exactly, or state variables will silently corrupt.",
    lessonUrl: "/learn/track-7/module-1/storage-collision-proxies",
  },
  {
    slug: "mempool",
    term: "mempool",
    category: "Architecture",
    shortDef:
      "The public (or private) waiting room of unconfirmed transactions broadcast to nodes before block inclusion.",
    gotcha:
      "Public mempool transactions are visible to MEV searchers before mining, enabling front-running and sandwich attacks.",
    lessonUrl: "/learn/track-0/module-2/transactions-visually",
  },
  {
    slug: "nonce",
    term: "nonce",
    category: "Cryptography",
    shortDef:
      "A monotonically increasing per-account counter included in every transaction (and signed off-chain permits) to prevent replay.",
    gotcha:
      "Omitting a nonce in off-chain EIP-712 signatures lets an attacker replay the same signature infinitely.",
    lessonUrl: "/learn/track-1/module-5/replay-attacks-explained",
  },
  {
    slug: "reentrancy",
    term: "reentrancy",
    category: "Security",
    shortDef:
      "A vulnerability where an external call transfers control to an untrusted contract that calls back into the victim before state updates.",
    gotcha:
      "Always follow Checks-Effects-Interactions (CEI) or use a ReentrancyGuard before any ETH transfer or external call.",
    lessonUrl: "/learn/track-1/module-5/reentrancy-explained",
  },
  {
    slug: "eip-712",
    term: "EIP-712",
    category: "Cryptography",
    shortDef:
      "Standard for hashing and signing typed structured data instead of opaque hex strings, including a domain separator.",
    gotcha:
      "Always include chainId and verifyingContract in the domain separator to prevent cross-chain and cross-contract replay.",
    lessonUrl: "/learn/track-6/module-1/eip712-typed-signatures",
  },
  {
    slug: "ecrecover",
    term: "ecrecover",
    category: "Cryptography",
    shortDef:
      "EVM precompile (address 0x01) that recovers the signer's Ethereum address from a 32-byte digest and (v, r, s) signature.",
    gotcha:
      "ecrecover returns address(0) on invalid signatures instead of reverting, and raw ecrecover is vulnerable to s-value malleability.",
    lessonUrl: "/learn/track-6/module-1/ecrecover-malleability",
  },
  {
    slug: "useroperation",
    term: "UserOperation",
    category: "Account Abstraction",
    shortDef:
      "An ERC-4337 pseudo-transaction object describing an intent, signature, gas limits, and optional paymaster data for a smart account.",
    gotcha:
      "UserOperations go to an alt-mempool picked up by Bundlers, not directly into the standard Ethereum transaction mempool.",
    lessonUrl: "/learn/track-4/module-4/useroperations-anatomy",
  },
  {
    slug: "paymaster",
    term: "Paymaster",
    category: "Account Abstraction",
    shortDef:
      "An ERC-4337 smart contract that sponsors gas fees for a user's UserOperation or lets them pay gas in ERC-20 tokens.",
    gotcha:
      "Paymasters must stake ETH with the EntryPoint and carefully validate off-chain/on-chain policies to avoid griefing.",
    lessonUrl: "/learn/track-4/module-4/gas-sponsorship-mechanics",
  },
  {
    slug: "r1cs",
    term: "R1CS",
    category: "Cryptography",
    shortDef:
      "Rank-1 Constraint System: an algebraic representation (A*s · B*s = C*s) used by ZK-SNARKs to express computation as quadratic constraints.",
    gotcha:
      "Assignment (<--) without constraint (===) in Circom creates an under-constrained circuit where a prover can forge fake proofs.",
    lessonUrl: "/learn/track-5/module-1/under-constrained-circuits",
  },
  {
    slug: "subgraph",
    term: "Subgraph",
    category: "Architecture",
    shortDef:
      "An indexing manifest + AssemblyScript mapping for The Graph that transforms raw on-chain events into queryable GraphQL entities.",
    gotcha:
      "Never query historical state across thousands of blocks via eth_getLogs on the frontend—use an indexer or subgraph.",
    lessonUrl: "/learn/track-2/module-5/writing-your-first-subgraph",
  },
];

export function findGlossaryEntry(slugOrTerm: string): GlossaryEntry | undefined {
  const normalized = slugOrTerm.toLowerCase().trim();
  return GLOSSARY_ENTRIES.find(
    (e) => e.slug === normalized || e.term.toLowerCase() === normalized
  );
}
