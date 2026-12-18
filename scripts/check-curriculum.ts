/**
 * Checks that the curriculum teaches every idea before using it.
 *
 *   npm run check:curriculum            every finished track must pass
 *   npm run check:curriculum -- --all   list the problems in every track
 *
 * A lesson may name a later idea only if it links to the lesson that teaches it.
 */
import * as fs from "fs";
import * as path from "path";
import matter from "gray-matter";
import { tracks, lessonModuleSlug } from "../lib/curriculum";

/** Tracks already put in order. Add a track here once it passes. */
const FINISHED_TRACKS = tracks.map((t) => t.slug);

/** [term, pattern, slug of the lesson that teaches it] */
const CONCEPTS: Array<[string, RegExp, string]> = [
  // Track 0
  ["node", /\bnodes?\b/i, "what-is-a-node"],
  ["proof of work / mining", /proof[- ]of[- ]work|\bPoW\b|\bminers?\b/i, "what-blockchain-invented"],
  ["hash", /\bhash(es|ed|ing)?\b/i, "what-is-a-block"],
  ["Merkle tree", /\bmerkle/i, "what-is-a-block"],
  ["nonce", /\bnonces?\b/i, "what-is-a-block"],
  ["mempool", /\bmempool\b/i, "transactions-visually"],
  ["consensus", /\bconsensus\b/i, "what-blockchain-invented"],
  ["validator", /\bvalidators?\b/i, "consensus-strangers-agree"],
  ["ETH", /\bETH\b|\bether\b/, "what-is-eth"],
  ["wei / gwei", /\bg?wei\b/i, "what-is-eth"],
  ["staking / slashing", /proof[- ]of[- ]stake|\bPoS\b|\bslash(ed|ing)\b|\bstak(e|ed|ing)\b/i, "pow-vs-pos"],
  ["wallet", /\bwallets?\b/i, "why-web3-needs-wallets"],
  ["MetaMask", /\bmetamask\b/i, "why-web3-needs-wallets"],
  ["private key", /\bprivate keys?\b/i, "why-web3-needs-wallets"],
  ["public key", /\bpublic keys?\b/i, "keys-and-addresses"],
  ["seed phrase", /\bseed phrases?\b|\bmnemonic\b/i, "seed-phrases-ux"],
  ["ECDSA / ecrecover", /\bECDSA\b|\becrecover\b/i, "how-signing-actually-works"],
  ["block explorer", /\b(ether|polygon|base)scan\b|\bblock explorers?\b/i, "block-explorers"],
  ["smart contract", /\bsmart contracts?\b/i, "what-is-a-smart-contract"],
  ["Solidity", /\bsolidity\b/i, "what-is-a-smart-contract"],
  ["EVM", /\bEVM\b/, "what-is-a-smart-contract"],
  ["ERC-20", /\bERC-?20\b/i, "coins-vs-tokens"],
  ["NFT", /\bNFTs?\b|\bERC-?721\b/i, "coins-vs-tokens"],
  ["gas", /\bgas\b/i, "why-gas-exists"],
  ["opcode", /\bopcodes?\b/i, "why-gas-exists"],
  ["base fee / EIP-1559", /\bbase ?fee\b|\bEIP-?1559\b/i, "base-fee-priority-fee"],
  ["testnet", /\btestnets?\b|\bsepolia\b/i, "mainnet-vs-testnet"],
  ["faucet", /\bfaucets?\b/i, "mainnet-vs-testnet"],
  ["chain ID", /\bchain ?ids?\b/i, "mainnet-vs-testnet"],
  ["Layer 2 / rollup", /\bL2s?\b|\brollups?\b|\blayer[- ]2\b/i, "ethereum-vs-polygon"],
  ["Polygon", /\bpolygon\b/i, "ethereum-vs-polygon"],
  ["RPC", /\bRPC\b/i, "rpc-explained"],
  ["viem / ethers", /\bviem\b|\bethers(\.js)?\b/i, "rpc-explained"],
  // Track 1
  ["Remix", /\bremix\b/i, "run-and-test-a-contract"],
  ["Foundry / Hardhat", /\bfoundry\b|\bhardhat\b|\bforge (test|build)\b/i, "run-and-test-a-contract"],
  ["storage slot", /\bstorage slots?\b/i, "storage-vs-memory"],
  ["calldata", /\bcalldata\b/i, "storage-vs-memory"],
  ["ABI", /\bABIs?\b/, "abi-as-translator"],
  ["function selector", /\bfunction selectors?\b/i, "abi-as-translator"],
  ["reentrancy", /\breentran/i, "reentrancy-explained"],
  ["replay attack", /\breplay attacks?\b/i, "replay-attacks-explained"],
  // Track 2
  ["wagmi", /\bwagmi\b/i, "connecting-metamask-to-react"],
  ["IPFS", /\bIPFS\b/, "blockchain-is-not-your-database"],
  ["Redis", /\bredis\b/i, "why-we-added-redis"],
  ["indexer / The Graph", /\bindexers?\b|\bsubgraphs?\b|\bThe Graph\b/, "why-blockchain-needs-indexers"],
  // Tracks 3 to 7
  ["Uniswap / AMM", /\buniswap\b|\bAMMs?\b/i, "how-uniswap-actually-works"],
  ["embedded wallet / Privy", /\bprivy\b|\bembedded wallets?\b/i, "why-privy-exists"],
  ["EOA", /\bEOAs?\b/, "what-onlyowner-actually-does"],
  ["smart account / account abstraction", /\baccount abstraction\b|\bsmart accounts?\b/i, "smart-accounts-explained"],
  ["ERC-4337", /\bERC-?4337\b/i, "erc-4337-explained"],
  ["paymaster", /\bpaymasters?\b/i, "erc-4337-explained"],
  ["UserOperation", /\buser ?operations?\b/i, "erc-4337-explained"],
  ["bundler", /\bbundlers?\b/i, "erc-4337-explained"],
  ["zero-knowledge proof", /\bzero-knowledge\b|\bzk[- ]?(proofs?|rollups?|snarks?|circuits?|evm)\b/i, "what-zk-means"],
  ["EIP-712", /\bEIP-?712\b/i, "eip712-typed-signatures"],
  ["upgradeable proxy", /\bproxy (contract|pattern)s?\b|\bupgradeable\b/i, "contract-upgrades-uups"],
  ["delegatecall", /\bdelegatecall\b/i, "contract-upgrades-uups"],
  ["session key", /\bsession keys?\b/i, "session-keys-ux"],
  ["Circom", /\bcircom\b/i, "your-first-zk-proof"],
  ["Groth16", /\bgroth16\b/i, "your-first-zk-proof"],
  ["Poseidon", /\bposeidon\b/i, "poseidon-vs-sha256"],
  ["front-running / MEV", /\bfront-?run|\bMEV\b/i, "front-running-and-mev"],
  ["oracle", /\boracles?\b/i, "oracle-manipulation"],
  ["invariant / fuzz test", /\bfuzz(ing)?\b|\binvariant tests?\b/i, "fuzz-and-invariant-testing"],
  ["timelock", /\btime-?locks?\b/i, "multisigs-and-timelocks"],
];

const CONTENT_DIR = path.join(process.cwd(), "content");
const showAll = process.argv.includes("--all");
const errors: string[] = [];

const lessons = tracks.flatMap((track) =>
  track.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      slug: lesson.slug,
      track: track.slug,
      label: `${mod.number} ${lesson.slug}`,
      file: path.join(track.slug, lessonModuleSlug(mod, lesson), `${lesson.slug}.mdx`),
      listing: `${lesson.title} ${lesson.description}`,
    }))
  )
);

// 1. The lesson list and the files on disk must match.
for (const track of tracks) {
  const listed = track.modules.flatMap((m) => m.lessons).length;
  if (listed !== track.lessonCount) errors.push(`${track.slug}: lessonCount is ${track.lessonCount} but ${listed} lessons are listed`);
  if (track.modules.length !== track.moduleCount) errors.push(`${track.slug}: moduleCount is ${track.moduleCount} but ${track.modules.length} modules are listed`);
}
for (const l of lessons) {
  if (!fs.existsSync(path.join(CONTENT_DIR, l.file))) errors.push(`${l.label}: missing file content/${l.file}`);
}
const known = new Set(lessons.map((l) => path.normalize(l.file)));
for (const track of fs.readdirSync(CONTENT_DIR).filter((d) => d.startsWith("track-"))) {
  for (const mod of fs.readdirSync(path.join(CONTENT_DIR, track))) {
    for (const file of fs.readdirSync(path.join(CONTENT_DIR, track, mod)).filter((f) => f.endsWith(".mdx"))) {
      const rel = path.join(track, mod, file);
      if (!known.has(rel)) errors.push(`content/${rel} is not listed in lib/curriculum.ts`);
    }
  }
}

// 2. Every term must be taught before it is used, or link to its lesson.
const position = new Map<string, number>();
lessons.forEach((l, i) => {
  // Two tracks can share a slug. The first one is where the idea is taught.
  if (!position.has(l.slug)) position.set(l.slug, i);
});
for (const [term, , taughtIn] of CONCEPTS) {
  if (!position.has(taughtIn)) errors.push(`"${term}" points to a lesson that does not exist: ${taughtIn}`);
}

const early = new Map<string, string[]>();
lessons.forEach((lesson, i) => {
  const full = path.join(CONTENT_DIR, lesson.file);
  if (!fs.existsSync(full)) return;
  const raw = matter(fs.readFileSync(full, "utf-8")).content;

  // 3. Internal lesson links must work.
  for (const [, url] of raw.matchAll(/\]\((\/learn\/[^)#\s]+)/g)) {
    const [, , track, mod, slug] = url.split("/");
    if (slug && !known.has(path.join(track, mod, `${slug}.mdx`))) errors.push(`${lesson.label}: broken link ${url}`);
  }

  // Ignore URLs and file paths: only text the learner reads counts.
  const visible = `${lesson.listing}\n${raw}`
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/\b(src|quizId|trackSlug|moduleSlug|lessonSlug|id)="[^"]*"/g, "")
    .replace(/<HeroProject name="[^"]*"/g, "<HeroProject");

  for (const [term, pattern, taughtIn] of CONCEPTS) {
    const taughtAt = position.get(taughtIn);
    if (taughtAt === undefined || i >= taughtAt || !pattern.test(visible)) continue;
    if (new RegExp(`\\]\\(/learn/[^)]*/${taughtIn}\\)`).test(raw)) continue;
    const list = early.get(lesson.track) ?? [];
    list.push(`${lesson.label}: uses "${term}" before ${taughtIn}, without a link to it`);
    early.set(lesson.track, list);
  }
});

for (const track of tracks) {
  const list = early.get(track.slug) ?? [];
  const finished = FINISHED_TRACKS.includes(track.slug);
  console.log(`${track.slug}: ${list.length} term(s) used too early${finished ? "" : " (not finished yet)"}`);
  if (finished || showAll) list.forEach((line) => console.log(`  - ${line}`));
  if (finished) errors.push(...list);
}

if (errors.length > 0) {
  console.error(`\n${errors.length} problem(s):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
console.log("\nCurriculum check passed.");
