/**
 * Titles and descriptions for search results. They answer what people type into
 * Google, while the page keeps its own story-like heading from lib/curriculum.ts.
 *
 * Lesson keys are the URL without "/learn/": "track-N/<module folder>/<lesson slug>".
 * The folder comes from lessonModuleSlug(), so it can differ from the module shown on screen.
 *
 * Rules: title at most 50 characters (the layout adds " · RoadToChain"),
 * description 120 to 155 characters, both unique across the site.
 */
export type SearchMeta = { title: string; description: string };

export const trackSearchMeta: Record<string, SearchMeta> = {
  "track-0": {
    title: "Blockchain Basics for Beginners: Free Course",
    description:
      "Learn blockchain basics from zero: blocks, nodes, wallets, transactions and gas fees, in short lessons with simulators. Free, and no coding needed.",
  },
  "track-1": {
    title: "Learn Solidity for Beginners: Smart Contracts",
    description:
      "Learn Solidity by reading real contracts: storage, mappings, events, access control and common security bugs, so you can check the code AI writes for you.",
  },
  "track-2": {
    title: "Full Stack Web3 Development: Build a dApp",
    description:
      "Build a full stack Web3 app step by step: connect MetaMask to React, add an Express backend, cache with Redis and index events with a subgraph.",
  },
  "track-3": {
    title: "Blockchain System Design and dApp Architecture",
    description:
      "Learn blockchain system design: what belongs on-chain, when a dApp needs a backend, cache or indexer, and how real projects broke as they grew.",
  },
  "track-4": {
    title: "Account Abstraction and Embedded Wallets Course",
    description:
      "Learn how apps hide wallet friction with embedded wallets, social login, ERC-4337 smart accounts, gas sponsorship and session keys. Free lessons.",
  },
  "track-5": {
    title: "Zero-Knowledge Proofs for Beginners with Circom",
    description:
      "Learn zero-knowledge proofs by making one: write Circom circuits, create proofs with snarkjs, and check them on-chain in a Solidity verifier contract.",
  },
  "track-6": {
    title: "Smart Contract Security and Production Course",
    description:
      "Learn smart contract security for real apps: signature replay, MEV, oracle attacks, fuzz testing, multisigs, upgrades, monitoring and backup RPCs.",
  },
  "track-7": {
    title: "Blockchain Case Studies and Smart Contract Audits",
    description:
      "Study real blockchain systems and failures, from fake medicine tracking to The DAO hack, then learn to audit a contract and design your own system.",
  },
};

export const lessonSearchMeta: Record<string, SearchMeta> = {
  // ── Track 0: Blockchain Foundations ────────────────────────────────────────
  "track-0/module-1/trust-problem": {
    title: "What Is the Double-Spend Problem in Blockchain?",
    description:
      "The double-spend problem explained simply: why digital money can be copied, how banks stop it, and how a shared blockchain ledger stops it without one.",
  },
  "track-0/module-1/centralized-vs-decentralized": {
    title: "Centralized vs Decentralized Systems Explained",
    description:
      "Centralized vs decentralized systems in plain English: single points of failure, how copies stay in sync, and what decentralization costs you.",
  },
  "track-0/module-1/what-is-a-node": {
    title: "What Is a Blockchain Node and What Does It Do?",
    description:
      "A blockchain node is a computer that keeps its own copy of the ledger and checks every change. See what nodes do, who runs them, and try to fool one.",
  },
  "track-0/module-1/what-blockchain-invented": {
    title: "What Did Bitcoin Invent? Nakamoto Consensus",
    description:
      "Most parts of Bitcoin already existed. Learn what was new: Nakamoto consensus, which joins proof of work, the longest chain rule and rewards.",
  },
  "track-0/module-1/where-not-to-use-blockchain": {
    title: "When Should You Not Use Blockchain?",
    description:
      "Four questions that tell you when not to use blockchain, plus a blockchain vs database comparison of speed, cost and privacy for your next project idea.",
  },
  "track-0/module-2/what-is-a-block": {
    title: "What Is a Block in Blockchain? Hashes Explained",
    description:
      "See what a block in blockchain contains, what a hash and a Merkle root are, and why changing one old block breaks every block that comes after it.",
  },
  "track-0/module-2/transactions-visually": {
    title: "How Does a Blockchain Transaction Work?",
    description:
      "Follow a blockchain transaction step by step, from pressing Send to the mempool to a block, and learn what the nonce, fee and signature are for.",
  },
  "track-0/module-2/consensus-strangers-agree": {
    title: "What Is Consensus in Blockchain? Simply Explained",
    description:
      "Consensus in blockchain is how strangers agree on one ledger. Learn how one computer proposes a block, the rest check it, and why honesty pays.",
  },
  "track-0/module-2/what-is-eth": {
    title: "What Is ETH? Ether, Gwei and Wei Explained",
    description:
      "What is ETH and how is it different from Ethereum? Learn what ether pays for, how gwei and wei relate to it, and where its price comes from.",
  },
  "track-0/module-2/pow-vs-pos": {
    title: "Proof of Work vs Proof of Stake: The Difference",
    description:
      "Proof of work vs proof of stake in simple terms: miners and validators, energy use, staking and slashing, and why Ethereum switched in 2022.",
  },
  "track-0/module-4/why-web3-needs-wallets": {
    title: "What Is a Crypto Wallet and Why Do You Need One?",
    description:
      "New to Web3? Learn what a crypto wallet is, why a blockchain has no sign-up page, and how your address, private key and MetaMask fit together.",
  },
  "track-0/module-4/keys-and-addresses": {
    title: "Private Key vs Public Key vs Wallet Address",
    description:
      "Understand private key vs public key vs address: how each one is made from the last, which you can share, and why nobody can work backwards.",
  },
  "track-0/module-4/seed-phrases-ux": {
    title: "What Is a Seed Phrase and How Does It Work?",
    description:
      "A seed phrase is 12 or 24 words that can rebuild your whole wallet. Learn how it works, how to store it safely, and how scammers try to get it.",
  },
  "track-0/module-4/wallets-dont-store-coins": {
    title: "Where Is Your Crypto Actually Stored?",
    description:
      "Your crypto is not stored in your wallet app. Learn where coins really live, what the wallet holds, and why a deleted wallet can be restored.",
  },
  "track-0/module-4/what-metamask-does": {
    title: "What Is MetaMask and What Does It Actually Do?",
    description:
      "What is MetaMask? Learn its four jobs, what it cannot do, what happens when you connect it to a website, and which pop-ups can move your money.",
  },
  "track-0/module-4/how-signing-actually-works": {
    title: "Is It Safe to Sign a Message in MetaMask?",
    description:
      "Learn what it means to sign a message in MetaMask, how that differs from sending a transaction, and what to check before you approve a signature.",
  },
  "track-0/module-4/block-explorers": {
    title: "How to Use Etherscan to Check a Transaction",
    description:
      "Learn how to use Etherscan to look up any address, transaction or block, and read what pending, success, failed and not found really mean.",
  },
  "track-0/module-5/what-is-a-smart-contract": {
    title: "What Is a Smart Contract? A Simple Explanation",
    description:
      "What is a smart contract? A program on the blockchain that can hold money and follow rules. See how it runs, a tiny example, and what it can't do.",
  },
  "track-0/module-5/coins-vs-tokens": {
    title: "Coin vs Token: ETH, USDC and NFTs Compared",
    description:
      "Coin vs token explained: ETH is built into Ethereum, while USDC and NFTs are records in smart contracts. Learn what ERC-20 and ERC-721 mean too.",
  },
  "track-0/module-5/why-gas-exists": {
    title: "What Are Gas Fees and How Are They Calculated?",
    description:
      "Learn what Ethereum gas fees pay for and how to calculate one: gas used times gas price, with a worked example and the reason saving data costs most.",
  },
  "track-0/module-5/base-fee-priority-fee": {
    title: "Base Fee vs Priority Fee: EIP-1559 Explained",
    description:
      "Base fee vs priority fee on Ethereum: who gets each one, what max fee means in your wallet, and how EIP-1559 moves the price from block to block.",
  },
  "track-0/module-5/failed-transaction-gas": {
    title: "Why Do Failed Transactions Still Cost Gas?",
    description:
      "Your transaction failed but you still paid gas. Learn why failed transactions cost gas, what revert and out of gas mean, and when you pay nothing.",
  },
  "track-0/module-4/transaction-anatomy": {
    title: "What's Inside an Ethereum Transaction?",
    description:
      "Open up an Ethereum transaction field by field: chain ID, nonce, to, value, gas limit, data and signature, and see why there is no from field.",
  },
  "track-0/module-3/mainnet-vs-testnet": {
    title: "Mainnet vs Testnet, and How to Get Sepolia ETH",
    description:
      "Mainnet vs testnet explained: why testnet ETH is worth nothing, what a chain ID does, and how to get free Sepolia ETH and send a test transaction.",
  },
  "track-0/module-3/ethereum-vs-polygon": {
    title: "Ethereum vs Polygon vs Base: Which to Choose?",
    description:
      "Ethereum vs Polygon vs Base for your first app: how Layer 2 rollups and sidechains differ in cost and security, and which network suits what.",
  },
  "track-0/module-5/polygon-cheaper": {
    title: "Why Is Polygon Cheaper Than Ethereum?",
    description:
      "Why is Polygon cheaper than Ethereum when both run the same code? It comes down to block space, demand and fewer validators, and it has a trade-off.",
  },
  "track-0/module-3/rpc-explained": {
    title: "What Is an RPC URL in Blockchain?",
    description:
      "What is an RPC URL? It is the address your app uses to ask a blockchain node questions. See a real request, and why reads are free but writes cost gas.",
  },

  // ── Track 1: Solidity & Smart Contract Engineering ─────────────────────────
  "track-1/module-1/how-to-read-a-smart-contract": {
    title: "How to Read a Smart Contract, Line by Line",
    description:
      "Learn how to read a smart contract: state variables, constructor, functions, visibility and require, and four questions to ask of each function.",
  },
  "track-1/module-1/run-and-test-a-contract": {
    title: "Remix IDE Tutorial: Deploy Your First Contract",
    description:
      "A Remix IDE tutorial for beginners: compile, deploy and call a Solidity contract in your browser, make it fail on purpose, then meet Foundry tests.",
  },
  "track-1/module-1/variables-and-state": {
    title: "Solidity State Variables vs Local Variables",
    description:
      "Understand state variables vs local variables in Solidity, what public, internal and private do, and why a private variable is not actually secret.",
  },
  "track-1/module-1/storage-vs-memory": {
    title: "Storage vs Memory vs Calldata in Solidity",
    description:
      "Storage vs memory vs calldata in Solidity, explained through one bug: a struct update that succeeds but never saves. Learn when to use each one.",
  },
  "track-1/module-1/arrays-and-mappings": {
    title: "Mapping vs Array in Solidity: Which to Use?",
    description:
      "Mapping vs array in Solidity: compare lookup cost, length and looping, see why growing arrays get expensive, and learn how to use both together.",
  },
  "track-1/module-1/structs-and-data-modeling": {
    title: "Solidity Structs and Storage Packing Explained",
    description:
      "Learn how Solidity structs work, how to combine them with mappings, and how field order packs values into fewer storage slots to save gas.",
  },
  "track-1/module-1/events-explained": {
    title: "Solidity Events Explained: emit and indexed",
    description:
      "Learn what Solidity events are for, when to emit one instead of using storage, and how the indexed keyword lets an app search the logs later.",
  },
  "track-1/module-2/what-onlyowner-actually-does": {
    title: "What Does onlyOwner Do in Solidity?",
    description:
      "See what onlyOwner does in Solidity, how it checks msg.sender, how to transfer ownership safely, and the missing check that lets strangers take over.",
  },
  "track-1/module-2/modifiers-explained": {
    title: "Solidity Modifiers Explained: What Does _; Mean?",
    description:
      "Understand Solidity modifiers: what the _; line does, the order several modifiers run in, and why a modifier must revert instead of failing silently.",
  },
  "track-1/module-2/role-based-access-control": {
    title: "OpenZeppelin AccessControl: Roles in Solidity",
    description:
      "Use OpenZeppelin AccessControl to give each account only the role it needs, and learn why exposing _grantRole lets anyone make themselves a minter.",
  },
  "track-1/module-2/why-people-trust-smart-contracts": {
    title: "Can You Trust a Verified Smart Contract?",
    description:
      "What a verified smart contract on Etherscan proves, what it doesn't, and how to spot owner powers that break the promise made on the website.",
  },
  "track-1/module-3/what-deployment-actually-means": {
    title: "What Happens When You Deploy a Smart Contract?",
    description:
      "See what happens when you deploy a smart contract: bytecode, the constructor, how CREATE and CREATE2 pick the address, and who becomes the owner.",
  },
  "track-1/module-3/abi-as-translator": {
    title: "What Is an ABI in Solidity? Function Selectors",
    description:
      "What is an ABI in Solidity? Learn how it turns a function call into bytes, what a function selector is, and why one wrong type makes a call revert.",
  },
  "track-1/module-3/how-evm-executes-code": {
    title: "How the EVM Works, and Why Stack Too Deep Happens",
    description:
      "Learn how the EVM works with a stack, memory and storage, what each costs in gas, and what the Solidity error Stack too deep means and how to fix it.",
  },
  "track-1/module-3/contract-lifecycle": {
    title: "Can You Change a Smart Contract After Deployment?",
    description:
      "Can you change a smart contract after deployment? Follow the five stages from writing to retirement and learn what you can still fix at each one.",
  },
  "track-1/module-4/building-first-voting-system": {
    title: "Build a Voting Smart Contract in Solidity",
    description:
      "Build a simple voting smart contract in Solidity: write the rules first, stop double votes, test it in Remix, and watch the gas rise with every voter.",
  },
  "track-1/module-4/how-i-broke-my-first-voting-system": {
    title: "Solidity For Loop Gas Cost and the Block Limit",
    description:
      "See how a Solidity for loop over a growing array raises the gas of every call until none fit, with measured numbers, and how a mapping fixes it.",
  },
  "track-1/module-4/optimizing-smart-contract-storage": {
    title: "Solidity Gas Optimization: Storage Slots First",
    description:
      "Practical Solidity gas optimization: pack a struct into one slot, use immutable and custom errors, and compare three measured versions of one contract.",
  },
  "track-1/module-4/blockchain-is-not-your-database": {
    title: "How to Store a File Hash On-Chain with Solidity",
    description:
      "Storing files in a contract is very expensive. Learn to store a file hash on-chain instead, keep the file on IPFS, and what that hash really proves.",
  },
  "track-1/module-4/how-i-designed-apis-for-web3": {
    title: "Is .env Safe in React? Hiding a Pinata API Key",
    description:
      "Is a .env file safe in React? Not with REACT_APP_, VITE_ or NEXT_PUBLIC_ names. See how a small backend keeps your Pinata API key out of the page.",
  },
  "track-1/module-5/reentrancy-explained": {
    title: "What Is a Reentrancy Attack in Solidity?",
    description:
      "Understand a reentrancy attack in Solidity step by step, fix it with checks-effects-interactions, and see why nonReentrant alone may not be enough.",
  },
  "track-1/module-5/replay-attacks-explained": {
    title: "Signature Replay Attacks: Why You Need a Nonce",
    description:
      "A signature replay attack uses one valid signature many times. Learn how to add a nonce to a Solidity voucher, and why the signer must sign it too.",
  },
  "track-1/module-5/common-beginner-security-mistakes": {
    title: "tx.origin vs msg.sender and Other Solidity Bugs",
    description:
      "tx.origin vs msg.sender, missing input checks, ignored return values and comments that don't match the code: Solidity mistakes and how to spot them.",
  },
  "track-1/module-5/production-reality-smart-contracts": {
    title: "Before You Deploy a Smart Contract to Mainnet",
    description:
      "Going to mainnet? Learn what to prepare before you deploy a smart contract: audits, fork tests, an emergency pause, and who should hold the keys.",
  },

  // ── Track 2: Full Stack Web3 (how to build it) ─────────────────────────────
  "track-2/module-1/my-first-thought-i-only-need-blockchain": {
    title: "Can You Build a dApp Without a Backend?",
    description:
      "Can you build a dApp without a backend? Yes, at first. See how React, MetaMask and a contract work together, and what is missing when users arrive.",
  },
  "track-2/module-1/connecting-metamask-to-react": {
    title: "How to Connect MetaMask to React with wagmi",
    description:
      "Connect MetaMask to React with wagmi 3 and viem: set up the config, check for the wrong network, switch chains, and handle a rejected request well.",
  },
  "track-2/module-1/reading-and-writing-contracts": {
    title: "Read and Write Smart Contracts in React with wagmi",
    description:
      "Read and write a smart contract from React with wagmi hooks: simulate first, send, wait for the receipt, then refetch so the page shows the new value.",
  },
  "track-2/module-2/why-fetching-from-blockchain-hurt": {
    title: "How to Batch Contract Reads with viem Multicall",
    description:
      "Reading a contract in a loop causes 429 Too Many Requests errors. Learn to batch contract reads with viem multicall and handle the ones that fail.",
  },
  "track-2/module-2/eth-getlogs-limits": {
    title: "Fix eth_getLogs Block Range Limit Errors",
    description:
      "Why eth_getLogs fails with a block range error or returns an empty array, what limits some RPC providers set, and how to fetch logs in small steps.",
  },
  "track-2/module-2/event-driven-data-loading": {
    title: "Listen to Smart Contract Events in React",
    description:
      "Listen to smart contract events in React: load past logs, watch for new ones, and handle duplicates and reorgs so that nothing is counted twice.",
  },
  "track-2/module-3/data-location": {
    title: "Where Does a dApp Store Its Data?",
    description:
      "Where does a dApp store its data? Decide field by field what goes in the contract, a database or IPFS, and why server checks can't replace require.",
  },
  "track-2/module-3/the-day-i-realized-frontend-is-not-enough": {
    title: "API Key Exposed in Frontend? What to Do",
    description:
      "If an API key is exposed in your frontend bundle, rotate it first. Learn why .env didn't hide it, and how a proxy and server-only stop a repeat.",
  },
  "track-2/module-3/building-the-express-proxy-layer": {
    title: "Upload Files to IPFS with Express and Pinata",
    description:
      "Upload files to IPFS from an Express server with Pinata: sessions, rate limits, file checks with multer, and an API key that never reaches the browser.",
  },
  "track-2/module-4/why-we-added-redis": {
    title: "Why Is IPFS So Slow? Fix It with a Cache",
    description:
      "Why is IPFS slow the first time you load a file? Learn how gateways find content, and what to cache in Redis, in a CDN and in the visitor's browser.",
  },
  "track-2/module-4/how-to-set-up-redis-with-nextjs": {
    title: "How to Use Upstash Redis in Next.js",
    description:
      "Set up Upstash Redis in a Next.js API route: why normal Redis connections run out on serverless, how to cache JSON, and what to do if Redis is down.",
  },
  "track-2/module-4/cache-invalidation-in-web3": {
    title: "How to Cache Smart Contract Data Safely",
    description:
      "Cache smart contract data without showing old numbers: choose a short TTL, clear the cache when an event arrives, and know what never to cache.",
  },
  "track-2/module-5/why-blockchain-needs-indexers": {
    title: "What Is a Blockchain Indexer?",
    description:
      "What is a blockchain indexer? Learn why a smart contract can't sort or filter its data, how an indexer solves that, and which events it needs.",
  },
  "track-2/module-5/how-the-graph-works": {
    title: "How a Subgraph Works: Manifest, Schema, Mappings",
    description:
      "How a subgraph works inside The Graph: what the manifest, schema and AssemblyScript mappings do, how it syncs, and why one failed handler stops it.",
  },
  "track-2/module-5/writing-your-first-subgraph": {
    title: "Subgraph Tutorial: Build and Deploy Your First One",
    description:
      "A beginner subgraph tutorial: deploy a small contract to Sepolia, write the schema and event handlers, deploy to Subgraph Studio, and query it.",
  },

  // ── Track 3: Blockchain System Design (when and why to choose it) ──────────
  "track-3/module-1/actor-modeling": {
    title: "How to Design Smart Contract Roles and Permissions",
    description:
      "Plan smart contract roles before you code: list each actor, what it may do, and what happens if its key is stolen. Includes a supply chain example.",
  },
  "track-3/module-1/blockchain-is-not-your-database": {
    title: "What Is a Trust Boundary in a dApp?",
    description:
      "A trust boundary separates facts users can check from facts they must believe. Learn to draw one across a contract, IPFS, an indexer and a database.",
  },
  "track-3/module-1/onchain-boundaries": {
    title: "On-Chain vs Off-Chain Data: How to Decide",
    description:
      "On-chain vs off-chain data: three questions to ask of every field, a veto for private data, and a worked example from a document registry contract.",
  },
  "track-3/module-2/how-data-moves-through-systems": {
    title: "dApp Architecture: How Data Flows Through It",
    description:
      "Follow one photo post through a dApp architecture, from browser to server, IPFS, contract and indexer, and learn what to do when each step fails.",
  },
  "track-3/module-2/event-driven-architecture": {
    title: "Process Blockchain Events Reliably in a Backend",
    description:
      "Design a backend worker that processes blockchain events without losing any: save the last block, ignore duplicates, and wait out reorgs before acting.",
  },
  "track-3/module-2/how-uniswap-actually-works": {
    title: "How Does Uniswap Work? x * y = k Explained",
    description:
      "How does Uniswap work without an order book? Learn x * y = k with real sums, plus price impact, slippage, arbitrage and safe swap settings in V2.",
  },
  "track-3/module-3/why-direct-rpc-dies": {
    title: "Public RPC vs Paid RPC vs Running Your Own Node",
    description:
      "Public RPC, paid provider or your own node? Estimate how many calls your dApp will make, cut the waste first, then choose the option that fits.",
  },
  "track-3/module-3/why-redis-exists": {
    title: "When Should a dApp Use Redis Caching?",
    description:
      "Decide when a dApp needs Redis caching: what is worth caching, how long to keep it, how to stop a cache stampede, and what happens if Redis fails.",
  },
  "track-3/module-3/why-the-graph-exists": {
    title: "The Graph vs Your Own Indexer: When to Use Each",
    description:
      "The Graph vs your own indexer vs direct contract reads: compare cost, freshness and upkeep, and learn how to handle stale data and reorgs safely.",
  },
  "track-3/module-4/why-backends-exist-in-web3": {
    title: "Does a dApp Need a Backend? What It Should Do",
    description:
      "Does a dApp need a backend? Learn which jobs a server may do, which it must never do, and how a signed note lets a contract use off-chain checks.",
  },
  "track-3/module-4/rate-limiting-and-abuse": {
    title: "How to Stop Sybil Attacks on a Crypto Faucet",
    description:
      "Protect a crypto faucet or any free offer from Sybil attacks and bots: choose what to count, avoid race conditions, and cap the total paid per day.",
  },
  "track-3/module-5/chainelect-autopsy": {
    title: "Blockchain Voting System Design: A Case Study",
    description:
      "A blockchain voting system case study: what happens when too much data goes on-chain, how a loop outgrows the gas limit, and how to repair both.",
  },
  "track-3/module-5/socio3-autopsy": {
    title: "How to Scale a dApp: Social App Case Study",
    description:
      "See how to scale a dApp through one real social app: why the feed was slow, what fixed it, and why too many parts led to starting again.",
  },
  "track-3/module-5/chaincure-autopsy": {
    title: "Multisig Approval Design for a Supply Chain",
    description:
      "One stolen key could block real medicine. Learn to design multisig approval in a supply chain contract: what to sign, who signs, and what it slows.",
  },

  // ── Track 4: Web3 UX, embedded wallets and account abstraction ─────────────
  "track-4/module-1/why-metamask-confusion": {
    title: "Connect Wallet Button Not Working? Here's Why",
    description:
      "Why a Connect Wallet button does nothing for many users: window.ethereum is undefined without an extension. Learn who hits this and what confuses them.",
  },
  "track-4/module-1/why-seed-phrases-fail": {
    title: "Why Seed Phrases Make New Users Leave Your App",
    description:
      "Why seed phrases make new users leave at sign-up, what people really do with the 12 words, and four things a better Web3 sign-up has to do instead.",
  },
  "track-4/module-1/why-web3-mobile-onboarding-sucks": {
    title: "MetaMask Not Connecting on Mobile: What Breaks",
    description:
      "Why MetaMask may not connect on mobile: in-app browsers without extensions, deep links that lose the connection, and new wallets with no gas money.",
  },
  "track-4/module-1/why-network-switching-pain": {
    title: "Fix the Wrong Network Error in Your dApp",
    description:
      "Handle the wrong network error in a dApp: wallet_switchEthereumChain, error 4902, and why a transaction on the wrong chain can succeed and do nothing.",
  },
  "track-4/module-2/why-privy-exists": {
    title: "What Is an Embedded Wallet? Privy vs MetaMask",
    description:
      "What is an embedded wallet? Learn how apps such as those using Privy create one at email login, how it differs from MetaMask, and who can sign.",
  },
  "track-4/module-1/what-privy-does": {
    title: "Is Privy Safe? How It Protects Private Keys",
    description:
      "Is Privy safe? Follow one private key as it is split into shares and used inside a secure enclave, and see who could still steal it and how to leave.",
  },
  "track-4/module-2/eoa-creation-flow": {
    title: "How Is an Ethereum Wallet Address Created?",
    description:
      "An Ethereum wallet address is calculated, not registered. See each step from random number to address, and when Privy creates a wallet at login.",
  },
  "track-4/module-2/social-login-integration": {
    title: "Add Privy Login to a Next.js App, Step by Step",
    description:
      "Add Privy login to a Next.js app with email and Google: set up the provider, build the button, and verify the access token on your server.",
  },
  "track-4/module-3/why-eoas-are-limiting": {
    title: "What Is an EOA in Ethereum? Its Limits Explained",
    description:
      "What is an EOA? An Ethereum account ruled by one private key. Learn why it can't have its gas paid, batch calls or limit spending by default.",
  },
  "track-4/module-3/smart-accounts-explained": {
    title: "What Is a Smart Account? EOA vs Smart Account",
    description:
      "What is a smart account? A wallet that is a contract, so its key can be replaced. See a tiny Solidity example and where EIP-7702 fits next to it.",
  },
  "track-4/module-3/erc-4337-explained": {
    title: "ERC-4337 Explained Simply: Account Abstraction",
    description:
      "ERC-4337 explained with a simple delivery story: what the UserOperation, bundler, EntryPoint and paymaster each do, and who ends up paying the gas.",
  },
  "track-4/module-4/useroperations-anatomy": {
    title: "ERC-4337 Error Codes: AA21, AA23, AA24 and More",
    description:
      "What ERC-4337 error codes such as AA13, AA21, AA23, AA24 and AA33 mean, and which UserOperation field to check first: nonce, gas or signature.",
  },
  "track-4/module-4/how-bundlers-work": {
    title: "What Is a Bundler in ERC-4337?",
    description:
      "What is a bundler in ERC-4337? Learn how it checks and sends UserOperations, why a userOpHash is not a transaction hash, and what AA25 means.",
  },
  "track-4/module-4/what-pimlico-does": {
    title: "What Is Pimlico? Bundler and Paymaster Guide",
    description:
      "What is Pimlico? Learn what its bundler and paymaster do, who pays the gas, how to keep the API key off the browser, and which spending limits to set.",
  },
  "track-4/module-4/gas-sponsorship-mechanics": {
    title: "How Does a Paymaster Work? Sponsoring Gas Fees",
    description:
      "How a verifying paymaster sponsors gas fees: the signed voucher, the checks your server must make, and how to fix AA31 paymaster deposit too low.",
  },
  "track-4/module-5/progressive-onboarding": {
    title: "Web3 Onboarding: Let Users Browse Before Login",
    description:
      "Better Web3 onboarding: let people read and write a draft before they sign in, and keep that draft safe when the login page reloads your app.",
  },
  "track-4/module-5/invisible-wallets": {
    title: "Web3 UX Writing: Replace Mint, Sign and Gas",
    description:
      "Practical Web3 UX writing: swap words like mint and sign for plain actions, show results instantly, and know which facts you must never hide.",
  },
  "track-4/module-5/session-keys-ux": {
    title: "What Are Session Keys in Account Abstraction?",
    description:
      "What are session keys? Temporary keys that let a smart account act without a popup each time. Learn which limits to set and why approve is risky.",
  },
  "track-4/module-5/consumer-web3-realities": {
    title: "Gasless Transactions: Cost and Abuse Explained",
    description:
      "Gasless transactions are free for users, not for you. Estimate what sponsoring gas costs, stop bots from draining it, and choose what stays off-chain.",
  },

  // ── Track 5: Zero Knowledge & Privacy ──────────────────────────────────────
  "track-5/module-1/what-zk-means": {
    title: "What Is a Zero-Knowledge Proof? Simply Explained",
    description:
      "What is a zero-knowledge proof? The cave story, the three promises every proof makes, how it differs from encryption, and what it can't tell you.",
  },
  "track-5/module-1/identity-privacy-problem": {
    title: "Is a Hash of Personal Data Safe On-Chain?",
    description:
      "A hash of personal data on-chain can often be guessed. Learn why a secret salt matters, and how selective disclosure and nullifiers protect people.",
  },
  "track-5/module-1/your-first-zk-proof": {
    title: "Circom and snarkjs Tutorial: Your First ZK Proof",
    description:
      "A Circom and snarkjs tutorial for beginners: write a tiny circuit, make the Groth16 keys, create a zero-knowledge proof, verify it, then break it.",
  },
  "track-5/module-2/circom-language-basics": {
    title: "Circom Basics: Signals, Templates, Constraints",
    description:
      "Learn Circom basics: signals, templates and constraints, why if works differently, and how to fix Non quadratic constraints are not allowed.",
  },
  "track-5/module-1/under-constrained-circuits": {
    title: "Under-Constrained Circuits: Circom <-- vs <==",
    description:
      "Under-constrained circuits let attackers forge proofs. Learn the difference between <--, <== and === in Circom, and why range checks are needed.",
  },
  "track-5/module-2/poseidon-vs-sha256": {
    title: "Poseidon vs SHA-256 in ZK Circuits",
    description:
      "Poseidon vs SHA-256 in a ZK circuit: why one hash takes about 240 constraints and the other over 29,000, and how to match hashes in Node.js.",
  },
  "track-5/module-2/trusted-setup-explained": {
    title: "What Is a Trusted Setup in ZK Proofs?",
    description:
      "What is a trusted setup? Learn what toxic waste is, why one honest person keeps a Groth16 ceremony safe, and how a skipped step let proofs be faked.",
  },
  "track-5/module-2/witness-generation": {
    title: "Generate a ZK Proof in the Browser with snarkjs",
    description:
      "Generate a ZK proof in the browser with snarkjs fullProve: which files to ship, what a witness is, and why an old zkey makes every proof fail.",
  },
  "track-5/module-2/verifier-sol-export": {
    title: "Verify a ZK Proof in Solidity with snarkjs",
    description:
      "Verify a ZK proof in Solidity: export the Groth16 verifier from snarkjs, pass the proof correctly, and check every public signal yourself.",
  },
  "track-5/module-3/zk-credential-circuits": {
    title: "How to Use a Nullifier in a Circom Circuit",
    description:
      "Design a ZK credential circuit in Circom with a salt, a nullifier and a bound wallet address, so a proof can't be guessed, repeated or copied.",
  },
  "track-5/module-3/soulbound-erc5192-credentials": {
    title: "How to Make a Soulbound NFT with ERC-5192",
    description:
      "Make a soulbound NFT in Solidity with ERC-721 and ERC-5192: block transfers in _update, mint from a ZK proof, and plan how to revoke a badge.",
  },
  "track-5/module-3/when-to-use-zk": {
    title: "When to Use Zero-Knowledge Proofs (and When Not)",
    description:
      "When should you use zero-knowledge proofs? A short test for your idea, simpler tools to try first, and what ZK really costs in gas, time and audits.",
  },

  // ── Track 6: Security & Production ─────────────────────────────────────────
  "track-6/module-1/replay-attacks-nonces": {
    title: "Prevent Cross-Chain Signature Replay in Solidity",
    description:
      "Prevent signature replay in Solidity with four guards inside the signed hash: a nonce, a deadline, the chain ID and the contract address.",
  },
  "track-6/module-1/eip712-typed-signatures": {
    title: "EIP-712 Explained: Typed Data and Domain Separator",
    description:
      "EIP-712 explained: what the domain separator and typehash do, how to verify typed data in Solidity, sign it with viem, and debug a wrong signer.",
  },
  "track-6/module-1/ecrecover-malleability": {
    title: "ecrecover Returns Zero Address? Why It's Risky",
    description:
      "Why ecrecover returns the zero address for a bad signature, what signature malleability is, and how OpenZeppelin ECDSA protects you from both.",
  },
  "track-6/module-4/front-running-and-mev": {
    title: "What Is a Sandwich Attack? MEV Explained",
    description:
      "What is a sandwich attack? Follow one with real sums, learn what MEV means, and limit it with slippage, a real deadline, and commit and reveal.",
  },
  "track-6/module-4/oracle-manipulation": {
    title: "Oracle Manipulation and Flash Loans Explained",
    description:
      "How an oracle manipulation attack uses a flash loan to bend a pool price, and how to read a Chainlink feed safely: sign, age and decimals.",
  },
  "track-6/module-4/fuzz-and-invariant-testing": {
    title: "Foundry Fuzz and Invariant Testing Tutorial",
    description:
      "Learn Foundry fuzz testing and invariant testing on one small contract with two bugs: pick inputs with bound, write a handler, avoid vm.assume traps.",
  },
  "track-6/module-1/aes-browser-crypto": {
    title: "Encrypt Files in the Browser with AES-GCM",
    description:
      "Encrypt a file in the browser with AES-GCM and the Web Crypto API before you upload it to IPFS, and learn why an IV must never be used twice.",
  },
  "track-6/module-1/shamir-secret-sharing": {
    title: "Shamir's Secret Sharing Explained Simply",
    description:
      "Shamir's Secret Sharing explained with a line on graph paper: split a key so that any 3 of 5 people can rebuild it, and learn what it can't prevent.",
  },
  "track-6/module-2/rate-limiting-contracts": {
    title: "How to Add a Withdrawal Limit in Solidity",
    description:
      "Add a withdrawal limit in Solidity with a token bucket, so a stolen key can't empty a vault at once, and see why tx.origin checks don't stop bots.",
  },
  "track-6/module-2/proxyshield-waf": {
    title: "Protect a Web3 Backend: WAF, Honeypots and CORS",
    description:
      "Protect a Web3 backend with a reverse proxy: set honeypot routes, find the real client IP, and learn why CORS doesn't stop scripts calling your API.",
  },
  "track-6/module-3/multisigs-and-timelocks": {
    title: "Multisig vs Timelock: What Each One Protects",
    description:
      "What a multisig and a timelock each protect, how to combine them for a smart contract owner, and the mistakes that make 3-of-5 as weak as one key.",
  },
  "track-6/module-3/contract-upgrades-uups": {
    title: "UUPS vs Transparent Proxy: Upgradeable Contracts",
    description:
      "UUPS vs transparent proxy: how delegatecall makes a contract upgradeable, why initialize replaces the constructor, and which mistakes lose control.",
  },
  "track-6/module-3/fallback-rpc-resilience": {
    title: "Set Up a Fallback RPC with viem",
    description:
      "Set up a fallback RPC in viem so one provider's outage doesn't stop your app. Covers circuit breakers, stuck transactions and safe retries.",
  },
  "track-6/module-3/monitoring-and-incident-response": {
    title: "Smart Contract Monitoring and Incident Response",
    description:
      "Set up smart contract monitoring that wakes you for the right things, add a safe pause switch, and write an incident response plan before you need it.",
  },

  // ── Track 7: Real-World Blockchain Systems ─────────────────────────────────
  "track-7/module-1/problem-solution-mapping": {
    title: "Blockchain Project Ideas: How to Pick a Real One",
    description:
      "Test blockchain project ideas with four questions before you build: who writes the data, who distrusts whom, what must be public, and how it's read.",
  },
  "track-7/module-1/chaincure-counterfeit-problem": {
    title: "Blockchain for Fake Medicine: Supply Chain Design",
    description:
      "How blockchain can help catch fake medicine: a supply chain contract with roles, batch states and one-time codes, and why a QR code isn't enough.",
  },
  "track-7/module-2/zerotrust-systems-first": {
    title: "Zero-Trust Architecture for Web3 Apps Explained",
    description:
      "Zero-trust architecture for Web3 apps: check every layer from browser to contract, ask for proof instead of claims, and plan for one leaked key.",
  },
  "track-7/module-2/immutable-audit-trails": {
    title: "How to Build a Blockchain Audit Trail",
    description:
      "Build a blockchain audit trail with Solidity events: what to record, what to keep private, what it costs, and how users can verify each record.",
  },
  "track-7/module-4/the-dao-hack": {
    title: "The DAO Hack Explained: Code, Attack and Fork",
    description:
      "The DAO hack explained step by step: the reentrancy bug in simplified code, how the ETH was drained, and why Ethereum and Ethereum Classic split.",
  },
  "track-7/module-1/storage-collision-proxies": {
    title: "What Is a Proxy Storage Collision in Solidity?",
    description:
      "A proxy storage collision makes an upgrade read the wrong slot. See how inserting a variable breaks a vault, and how to compare layouts with Foundry.",
  },
  "track-7/module-1/spot-the-bug-audit-lab": {
    title: "Solidity Audit Practice: Find the Bug",
    description:
      "Free Solidity audit practice: find the vulnerable line in three small contracts, covering reentrancy, precision loss and price manipulation.",
  },
  "track-7/module-4/how-to-run-an-audit": {
    title: "How to Audit a Smart Contract, Step by Step",
    description:
      "How to audit a smart contract in six steps: scope, threat model, reading, tools and AI, a test that proves the bug, and a finding people can act on.",
  },
  "track-7/module-3/failed-blockchain-projects": {
    title: "Why Blockchain Projects Fail: TradeLens and More",
    description:
      "Why do blockchain projects fail? Lessons from TradeLens, the Ronin and Wormhole bridges and three student projects, with a check for your own design.",
  },
  "track-7/module-3/scalability-tradeoffs-prod": {
    title: "Blockchain Scalability Trade-offs Explained",
    description:
      "Blockchain scalability is three questions: writes, reads and cost. Learn what Layer 2, Merkle roots, indexers and sponsored gas each give and take.",
  },
  "track-7/module-3/capstone-design-your-own-system": {
    title: "Blockchain Capstone Project: Design Document Guide",
    description:
      "Plan a blockchain capstone project with a design document template, three starter problems, and a checklist for reviewing your own system design.",
  },
};
