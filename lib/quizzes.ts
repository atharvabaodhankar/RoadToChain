export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const LESSON_QUIZZES: Record<string, QuizQuestion[]> = {
  // ── Module 1: Why Blockchain Exists ────────────────────────────────────────
  "track-0/module-1/trust-problem": [
    {
      id: "t0-m1-l1-q1",
      question: "You ask your AI coding agent to simulate a double-spend check in TypeScript. What must you verify it includes?",
      options: [
        "Only a check that balance >= amount",
        "A per-sender sequential nonce or spent-input set so the same funds cannot be spent twice",
        "A full PostgreSQL cluster before testing locally",
        "Hardcoded mainnet private keys inside the test script",
      ],
      correctIndex: 1,
      explanation: "Checking balance >= amount alone does not stop two concurrent transfers from spending the same balance; you need sequential nonces or spent-UTXO tracking.",
      topicTag: "Double-Spend & Prompting",
    },
    {
      id: "t0-m1-l1-q2",
      question: "What is the main reason digital money failed before Bitcoin?",
      options: [
        "Internet speeds were too slow for JSON",
        "Digital files can be copied infinitely, creating the double-spend problem without a central bank",
        "Browsers did not support CSS animations",
        "SQL databases did not exist yet",
      ],
      correctIndex: 1,
      explanation: "Sending a digital file sends a copy. Without a central gatekeeper or shared consensus, someone could spend the same digital coin multiple times.",
      topicTag: "Double-Spend & Trust",
    },
  ],
  "track-0/module-1/centralized-vs-decentralized": [
    {
      id: "t0-m1-l2-q1",
      question: "When should you accept the latency and redundancy cost of a decentralized system?",
      options: [
        "Whenever you want millisecond read speeds for a private chat app",
        "When censorship resistance or removing a single point of failure is a real requirement",
        "Whenever you want to store 4K video files on-chain",
        "For every startup MVP by default",
      ],
      correctIndex: 1,
      explanation: "Decentralization trades speed and cost for censorship resistance and availability—only pay that cost when you actually need it.",
      topicTag: "System Architecture",
    },
    {
      id: "t0-m1-l2-q2",
      question: "If you prompt Cursor or Claude Code to design a P2P node demo, what is a good sanity check?",
      options: [
        "Make sure every node has a central admin override button",
        "Verify nodes validate transactions independently instead of trusting one hub server",
        "Store all user passwords in plain text in localStorage",
        "Require a paid Alchemy mainnet key just to run the local simulation",
      ],
      correctIndex: 1,
      explanation: "In a P2P network, each node independently verifies and gossips valid transactions rather than relying on a single hub.",
      topicTag: "P2P & Prompting",
    },
  ],
  "track-0/module-1/what-blockchain-invented": [
    {
      id: "t0-m1-l3-q1",
      question: "Which statement best describes what Satoshi Nakamoto actually invented in 2008?",
      options: [
        "SHA-256 hashing and Merkle trees from scratch",
        "Combining existing primitives (P2P, hashing, signatures, PoW) with economic incentives for untrusted consensus",
        "A faster replacement for PostgreSQL",
        "The MetaMask browser extension",
      ],
      correctIndex: 1,
      explanation: "Hashing, Merkle trees, and P2P networks existed for decades; Nakamoto's breakthrough was combining them with PoW incentives so strangers can agree.",
      topicTag: "Nakamoto Consensus",
    },
    {
      id: "t0-m1-l3-q2",
      question: "Why can't an attacker just spin up 10,000 cheap cloud VMs to outvote honest nodes in Proof of Work?",
      options: [
        "Cloud providers block blockchain ports",
        "Consensus weight comes from real computational work (or staked capital), not IP/node count",
        "Ethereum bans AWS IP addresses",
        "Each VM needs a unique email address",
      ],
      correctIndex: 1,
      explanation: "Sybil resistance ties voting power to scarce physical work (PoW) or locked capital (PoS), not how many fake nodes you spawn.",
      topicTag: "Sybil Resistance",
    },
  ],
  "track-0/module-1/where-not-to-use-blockchain": [
    {
      id: "t0-m1-l4-q1",
      question: "You want to build a social app with AI. What is the best architecture prompt to give your AI agent?",
      options: [
        "Store every post's full text and profile image directly inside Solidity storage",
        "Store post text and media in a standard database/IPFS and only anchor a hash or ownership proof on-chain if needed",
        "Put user emails and passwords in a public smart contract mapping",
        "Deploy directly to Ethereum Mainnet on the first test",
      ],
      correctIndex: 1,
      explanation: "Storing text and images directly on-chain costs thousands in gas and leaks private data. Keep heavy/private data off-chain.",
      topicTag: "On-Chain vs Off-Chain",
    },
    {
      id: "t0-m1-l4-q2",
      question: "Under the Wüst & Gervais check, when is a standard database like PostgreSQL the right choice?",
      options: [
        "When there is only one writer or all writers already trust a central coordinator",
        "When you want every user to pay $5 per click",
        "When you need 12-second write latency",
        "Never—Web3 apps must put everything on-chain",
      ],
      correctIndex: 0,
      explanation: "If one company writes the data or everyone trusts the coordinator, Postgres is orders of magnitude faster, cheaper, and private.",
      topicTag: "Database vs Blockchain",
    },
  ],

  // ── Module 2: How Blockchain Actually Works ────────────────────────────────
  "track-0/module-2/what-is-a-block": [
    {
      id: "t0-m2-l1-q1",
      question: "Why does changing one old transaction in Block #3 break Block #4, #5, and every block after it?",
      options: [
        "Because Ethereum deletes old blocks after 24 hours",
        "Because each block header stores the cryptographic hash of the previous block",
        "Because MetaMask caches the block number",
        "Because timestamps must be even numbers",
      ],
      correctIndex: 1,
      explanation: "Each block's header includes the Previous Block Hash. Changing any data in Block #3 changes its hash, breaking the link in Block #4.",
      topicTag: "Block Structure",
    },
    {
      id: "t0-m2-l1-q2",
      question: "Why do block headers store a Merkle Root instead of hashing the entire raw block body every time?",
      options: [
        "It lets light clients verify a single transaction is in the block using a small Merkle path (O(log N))",
        "It hides transaction amounts from everyone",
        "It eliminates the need for gas fees",
        "It converts Solidity into TypeScript",
      ],
      correctIndex: 0,
      explanation: "A Merkle Root lets you prove a transaction belongs to a block with just a few sibling hashes instead of downloading the whole block.",
      topicTag: "Merkle Trees",
    },
  ],
  "track-0/module-2/transactions-visually": [
    {
      id: "t0-m2-l2-q1",
      question: "You restarted your local Hardhat/Anvil node and MetaMask suddenly throws a nonce error. What is the quick setup fix?",
      options: [
        "Delete your seed phrase and make a new wallet",
        "Use MetaMask's 'Clear activity tab data / Reset Account' in Advanced settings so its nonce cache resets",
        "Send 10 ETH to Ethereum Mainnet",
        "Reinstall Chrome",
      ],
      correctIndex: 1,
      explanation: "MetaMask caches your local nonce. When a local chain resets to nonce 0, clearing activity data syncs MetaMask back to 0 without touching your keys.",
      topicTag: "Nonce & Local Setup",
    },
    {
      id: "t0-m2-l2-q2",
      question: "If you submit a transaction with nonce 5 while nonce 4 is still missing, what happens?",
      options: [
        "The network skips nonce 4 and executes nonce 5 immediately",
        "Nonce 5 sits stuck in the mempool until nonce 4 is confirmed",
        "Your wallet automatically burns your ETH",
        "The RPC provider rewrites your nonce to 0",
      ],
      correctIndex: 1,
      explanation: "Account nonces must be processed strictly in order. A gap leaves later transactions stuck in the mempool.",
      topicTag: "Mempool & Nonces",
    },
  ],
  "track-0/module-2/consensus-strangers-agree": [
    {
      id: "t0-m2-l3-q1",
      question: "In consensus, what does Byzantine Fault Tolerance (BFT) mean in plain terms?",
      options: [
        "Nodes never go offline",
        "The network still reaches the right shared state even if some nodes are offline or lying",
        "Transactions are encrypted so nobody can read them",
        "Gas fees are always $0.00",
      ],
      correctIndex: 1,
      explanation: "BFT means honest nodes can still agree on the valid chain despite faulty or malicious participants.",
      topicTag: "Consensus Mechanics",
    },
    {
      id: "t0-m2-l3-q2",
      question: "What stops a validator from proposing a block that includes a fake 1,000 ETH transfer to themselves?",
      options: [
        "Every other node independently verifies signatures and balances and rejects invalid blocks",
        "The Ethereum Foundation manually approves each block",
        "GitHub Copilot reviews the block",
        "Nothing—validators can print unlimited ETH",
      ],
      correctIndex: 0,
      explanation: "Proposing a block does not mean others accept it. Every node checks every signature and state transition independently.",
      topicTag: "Independent Verification",
    },
  ],
  "track-0/module-2/pow-vs-pos": [
    {
      id: "t0-m2-l4-q1",
      question: "What happens if an Ethereum PoS validator's home internet goes down for an hour?",
      options: [
        "All 32 ETH is immediately slashed and burned",
        "They receive a minor inactivity penalty (small missed rewards), NOT full slashing",
        "The entire Ethereum network halts",
        "Their MetaMask extension uninstalls itself",
      ],
      correctIndex: 1,
      explanation: "Slashing is reserved for active cheating (like signing two conflicting blocks). Simple downtime only causes a mild inactivity leak.",
      topicTag: "PoS & Slashing",
    },
    {
      id: "t0-m2-l4-q2",
      question: "Why did Ethereum switch from Proof of Work to Proof of Stake?",
      options: [
        "To increase block gas fees",
        "To cut energy consumption by ~99.95% and replace hardware arms races with slashable staked capital",
        "To remove smart contracts from Ethereum",
        "To make testnet ETH worth real money",
      ],
      correctIndex: 1,
      explanation: "The Merge replaced energy-heavy mining with staked ETH collateral, slashing energy use by ~99.95%.",
      topicTag: "PoW vs PoS",
    },
  ],

  // ── Module 3: Networks & Storage ───────────────────────────────────────────
  "track-0/module-3/mainnet-vs-testnet": [
    {
      id: "t0-m3-l1-q1",
      question: "Before asking an AI agent to deploy a contract, what network setup rule should always be in your prompt?",
      options: [
        "Deploy straight to Ethereum Mainnet to save time",
        "Default to a public testnet (like Sepolia or Base Sepolia) or local Anvil node, and read RPC/keys from .env.local",
        "Paste your mainnet private key directly into deploy.ts",
        "Skip chainId checks",
      ],
      correctIndex: 1,
      explanation: "Always test on local Anvil or a public testnet first, and keep private keys and RPC URLs in .env.local (never hardcoded).",
      topicTag: "Testnet Setup & Prompting",
    },
    {
      id: "t0-m3-l1-q2",
      question: "Why does Sepolia ETH cost $0 while Mainnet ETH costs thousands of dollars?",
      options: [
        "Sepolia uses a different Solidity compiler",
        "Mainnet ETH has scarce block space, real staked security, and EIP-1559 burns; Sepolia tokens are free from faucets",
        "MetaMask charges a subscription for Mainnet",
        "Sepolia only works on Mondays",
      ],
      correctIndex: 1,
      explanation: "Same code and UI, completely different economic stakes: testnets have unlimited free faucet supply and zero real-world stakes.",
      topicTag: "Mainnet vs Testnet",
    },
  ],
  "track-0/module-3/rpc-explained": [
    {
      id: "t0-m3-l2-q1",
      question: "You edited your Solidity contract, redeployed it, and now your frontend throws 'Internal JSON-RPC Error' or 'Cannot estimate gas'. What is the #1 culprit?",
      options: [
        "Your monitor refresh rate is too low",
        "Your frontend is still using the old ABI JSON or old contract address, or pointing at the wrong network",
        "Ethereum is down for maintenance",
        "You used TypeScript instead of Python",
      ],
      correctIndex: 1,
      explanation: "An outdated ABI or wrong contract address/chainId causes ethers/viem to encode invalid calldata or hit an empty address, failing eth_estimateGas.",
      topicTag: "RPC & ABI Debugging",
    },
    {
      id: "t0-m3-l2-q2",
      question: "In the ABI + RPC + EVM stack, which RPC call reads contract data for FREE without spending gas?",
      options: [
        "eth_sendTransaction",
        "eth_call",
        "eth_burnGas",
        "eth_deployContract",
      ],
      correctIndex: 1,
      explanation: "eth_call simulates a read locally on the RPC node without changing global state, so it costs zero gas.",
      topicTag: "RPC & ABI Setup",
    },
  ],
  "track-0/module-3/ethereum-vs-polygon": [
    {
      id: "t0-m3-l3-q1",
      question: "You are building a consumer app where users make 20 micro-actions a day. Which deployment target makes the most sense?",
      options: [
        "Ethereum L1 Mainnet",
        "An L2 Rollup (like Base/Arbitrum) or Polygon PoS where gas is fractions of a cent",
        "Bitcoin",
        "Storing everything in DNS TXT records",
      ],
      correctIndex: 1,
      explanation: "Consumer apps with frequent writes need sub-cent gas on L2s/Polygon, reserving Ethereum L1 for high-value settlement.",
      topicTag: "L1 vs L2 Selection",
    },
    {
      id: "t0-m3-l3-q2",
      question: "What is an important trade-off of most Optimistic Rollups (like Base or Arbitrum) today?",
      options: [
        "They cannot run Solidity",
        "They rely on a centralized sequencer for fast ordering and have a ~7-day fraud-proof window for native L1 withdrawals",
        "Every transaction costs $80+",
        "They do not support MetaMask",
      ],
      correctIndex: 1,
      explanation: "Most rollups currently use a single sequencer for low latency and enforce a 7-day challenge window on native L1 exits.",
      topicTag: "Rollup Trade-offs",
    },
  ],

  // ── Module 4: Wallets & Identity ───────────────────────────────────────────
  "track-0/module-4/why-web3-needs-wallets": [
    {
      id: "t0-m4-l1-q1",
      question: "Why does a testnet faucet ask for your 0x address instead of an email and password?",
      options: [
        "Faucets are too lazy to build a login form",
        "Blockchains have no user database; your identity is a cryptographic address derived locally from your keypair",
        "Emails cannot be hashed",
        "MetaMask owns all faucets",
      ],
      correctIndex: 1,
      explanation: "There is no central user table on-chain—your 0x address is a mathematical coordinate derived locally from your private key.",
      topicTag: "Web3 Identity",
    },
    {
      id: "t0-m4-l1-q2",
      question: "When you prompt an AI to build a 'Connect Wallet' button, what should you check?",
      options: [
        "It asks the user to paste their 12-word seed phrase into a form",
        "It requests only the public address (eth_requestAccounts) and never touches or asks for private keys",
        "It stores the user's private key in your backend database",
        "It skips network/chainId validation",
      ],
      correctIndex: 1,
      explanation: "A dApp should NEVER ask for a seed phrase or private key; it only requests the public address and asks the wallet to sign.",
      topicTag: "Wallet Security & Prompting",
    },
  ],
  "track-0/module-4/keys-and-addresses": [
    {
      id: "t0-m4-l2-q1",
      question: "If someone knows your public Ethereum address (0x71C...), can they derive your private key?",
      options: [
        "Yes, using Keccak-256 in reverse",
        "No—secp256k1 and Keccak-256 are one-way functions",
        "Yes, if they use an Alchemy RPC key",
        "Only on testnets",
      ],
      correctIndex: 1,
      explanation: "Private key -> Public key -> Address is strictly one-way math. Sharing your 0x address is safe.",
      topicTag: "Asymmetric Cryptography",
    },
    {
      id: "t0-m4-l2-q2",
      question: "What should you do if you accidentally commit a .env file with a real private key to a public GitHub repo?",
      options: [
        "Just delete the line in the next commit and keep using the wallet",
        "Immediately move all funds to a brand-new wallet—bots scrape GitHub commits in seconds",
        "Rename .env to .env.txt",
        "Restart MetaMask",
      ],
      correctIndex: 1,
      explanation: "Git history preserves old commits and bots monitor public repos continuously. Treat leaked keys as permanently compromised.",
      topicTag: "Key Hygiene",
    },
  ],
  "track-0/module-4/wallets-dont-store-coins": [
    {
      id: "t0-m4-l3-q1",
      question: "If you uninstall MetaMask from your browser, what happens to your ETH?",
      options: [
        "It is deleted forever from your hard drive",
        "Nothing—your balance lives on the blockchain ledger, and your seed phrase restores access anywhere",
        "MetaMask customer support holds it for 30 days",
        "It gets sent to the last contract you called",
      ],
      correctIndex: 1,
      explanation: "Wallets store keys, not coins. Your balance is recorded in the global blockchain state.",
      topicTag: "Wallet Mental Model",
    },
    {
      id: "t0-m4-l3-q2",
      question: "What does a hardware wallet (like Ledger or Trezor) actually keep offline?",
      options: [
        "Copies of every NFT image",
        "Your private signing keys, so transactions are signed inside the device without exposing the key to your PC",
        "A full copy of the Ethereum blockchain",
        "Your Alchemy API key",
      ],
      correctIndex: 1,
      explanation: "Hardware wallets isolate your private key so malware on your computer cannot read it during signing.",
      topicTag: "Hardware Wallets",
    },
  ],
  "track-0/module-4/what-metamask-does": [
    {
      id: "t0-m4-l4-q1",
      question: "When a transaction fails in MetaMask, is 'MetaMask down' the likely reason?",
      options: [
        "Yes, MetaMask runs all Ethereum validators",
        "Usually no—MetaMask is just a local key manager relaying signed hex to an RPC node; check the RPC, gas, nonce, or contract revert",
        "Yes, MetaMask stores everyone's ETH",
        "Only if you are on Chrome",
      ],
      correctIndex: 1,
      explanation: "MetaMask signs locally and relays to an RPC provider. Failures usually come from RPC issues, gas, nonces, or contract reverts.",
      topicTag: "MetaMask Architecture",
    },
    {
      id: "t0-m4-l4-q2",
      question: "Why do many consumer Web3 apps use embedded wallets (like Privy) instead of MetaMask-only onboarding?",
      options: [
        "Embedded wallets bypass cryptography completely",
        "They remove the 12-word seed phrase & browser-extension friction on mobile, boosting conversion",
        "MetaMask only works on Bitcoin",
        "Embedded wallets make Ethereum gas $0 automatically",
      ],
      correctIndex: 1,
      explanation: "Asking non-crypto users to install an extension and write down 12 words kills mobile conversion; embedded wallets smooth that UX.",
      topicTag: "Web3 Onboarding UX",
    },
  ],
  "track-0/module-4/seed-phrases-ux": [
    {
      id: "t0-m4-l5-q1",
      question: "How can one 12-word BIP-39 seed phrase restore your accounts on MetaMask, Phantom, and Ledger?",
      options: [
        "They all share a secret Google Firebase database",
        "Standardized HD derivation paths (BIP-39 / BIP-32) deterministically compute the exact same keys from those 12 words",
        "Each wallet emails your keys to the others",
        "The 12 words are just a username",
      ],
      correctIndex: 1,
      explanation: "BIP-39 + BIP-32 use deterministic math, so the same 12 words + derivation path always produce the exact same private keys.",
      topicTag: "Seed Phrases & BIP-39",
    },
    {
      id: "t0-m4-l5-q2",
      question: "What happens if you lose your 12-word seed phrase and your laptop breaks?",
      options: [
        "Click 'Forgot Password' in MetaMask",
        "Your funds are permanently inaccessible—there is no central server or support desk to reset it",
        "Infura can recover it with your email",
        "Ethereum validators vote to unlock it",
      ],
      correctIndex: 1,
      explanation: "Self-custody means no central recovery server exists. Back up seed phrases offline safely.",
      topicTag: "Self-Custody Risk",
    },
  ],
  "track-0/module-4/how-signing-actually-works": [
    {
      id: "t0-m4-l6-q1",
      question: "Does signing a login message (SIWE / personal_sign) cost gas?",
      options: [
        "Yes, it always costs 21,000 gas",
        "No—signing happens locally offline; only broadcasting a state-changing transaction costs gas",
        "Yes, 0.01 ETH per signature",
        "Only on Polygon",
      ],
      correctIndex: 1,
      explanation: "Signing is an offline mathematical operation. Gas is only paid when a signed transaction is broadcast and executed on-chain.",
      topicTag: "Signing vs Broadcasting",
    },
    {
      id: "t0-m4-l6-q2",
      question: "Why should you be cautious when a random site pops up an unreadable hex or EIP-712 Permit signature?",
      options: [
        "Gasless signatures can authorize token approvals (like ERC-20 Permit) that let an attacker drain tokens later",
        "Signatures slow down your CPU",
        "Signing automatically changes your RPC URL",
        "It costs $500 in gas immediately",
      ],
      correctIndex: 0,
      explanation: "Even though signing is gasless, a malicious EIP-712 Permit signature can grant token spending approval to a scammer.",
      topicTag: "Signature Phishing",
    },
  ],
  "track-0/module-4/transaction-anatomy": [
    {
      id: "t0-m4-l7-q1",
      question: "When calling a smart contract function, why shouldn't you hardcode `gasLimit: 21000`?",
      options: [
        "21,000 is only enough for a plain ETH transfer; contract calls run opcodes and will revert out-of-gas",
        "21,000 is too high and wastes ETH",
        "Polygon blocks 21,000 gas limits",
        "Solidity requires gasLimit to be 0",
      ],
      correctIndex: 0,
      explanation: "21,000 gas is the exact cost of a simple native transfer. Always let ethers/viem estimate gas for contract interactions.",
      topicTag: "Transaction Fields & Gas Limit",
    },
    {
      id: "t0-m4-l7-q2",
      question: "What is the purpose of the `chainId` field inside a signed transaction?",
      options: [
        "It speeds up JavaScript execution",
        "It prevents replay attacks across different networks (e.g. replaying a Sepolia tx on Mainnet)",
        "It sets the token price",
        "It encrypts the `data` field",
      ],
      correctIndex: 1,
      explanation: "EIP-155 binds the signature to a specific chainId so a transaction signed for one network cannot be replayed on another.",
      topicTag: "Transaction Anatomy",
    },
  ],

  // ── Module 5: Gas & Transactions ───────────────────────────────────────────
  "track-0/module-5/why-gas-exists": [
    {
      id: "t0-m5-l1-q1",
      question: "Why does a transaction trying to transfer USDC fail with 'Insufficient funds for gas' even when you have 500 USDC?",
      options: [
        "USDC is a broken token",
        "Gas is always paid in the network's native token (ETH on Ethereum, POL on Polygon), not ERC-20 tokens",
        "MetaMask requires 1,000 USDC minimum",
        "USDC transfers are free",
      ],
      correctIndex: 1,
      explanation: "EVM gas fees are paid in the native gas token (ETH, POL, etc.). Having USDC without native ETH for gas will fail.",
      topicTag: "Gas Payment Setup",
    },
    {
      id: "t0-m5-l1-q2",
      question: "What fundamental problem does gas solve on a shared global computer like the EVM?",
      options: [
        "It makes HTML render faster",
        "It meters computation to prevent infinite loops and DoS attacks from freezing every validator node",
        "It hides wallet addresses",
        "It replaces unit tests",
      ],
      correctIndex: 1,
      explanation: "Without gas metering, a single `while(true)` loop could stall every validator on the network for free.",
      topicTag: "Why Gas Exists",
    },
  ],
  "track-0/module-5/base-fee-priority-fee": [
    {
      id: "t0-m5-l2-q1",
      question: "Under EIP-1559, where does the `baseFee` portion of your gas fee go?",
      options: [
        "To MetaMask",
        "It is permanently burned (removed from ETH supply), while the `priorityFee` goes to the validator",
        "To Infura or Alchemy",
        "It is refunded to the sender 100% of the time",
      ],
      correctIndex: 1,
      explanation: "EIP-1559 burns the protocol-set baseFee and sends the optional priorityFee tip to the validator.",
      topicTag: "EIP-1559 Mechanics",
    },
    {
      id: "t0-m5-l2-q2",
      question: "If you set `maxFeePerGas` to 30 gwei, and the block's `baseFee + priorityFee` is 18 gwei, how much do you actually pay per gas?",
      options: [
        "30 gwei",
        "18 gwei (the unused difference is not charged)",
        "48 gwei",
        "0 gwei",
      ],
      correctIndex: 1,
      explanation: "maxFeePerGas is a ceiling. You only pay `baseFee + priorityFee` and keep the rest.",
      topicTag: "EIP-1559 Pricing",
    },
  ],
  "track-0/module-5/failed-transaction-gas": [
    {
      id: "t0-m5-l3-q1",
      question: "Why do you still pay gas when a transaction reverts on-chain (e.g., 'Sold Out')?",
      options: [
        "Validators keep it as a fine for bad code",
        "The EVM already executed opcodes up to the revert point—validators spent real computation",
        "Because Etherscan charges a viewing fee",
        "Because your ABI was written in JSON",
      ],
      correctIndex: 1,
      explanation: "State changes roll back on revert, but validators already burned CPU cycles executing up to the revert.",
      topicTag: "Failed Tx Gas",
    },
    {
      id: "t0-m5-l3-q2",
      question: "What is a simple best practice to avoid wasting gas on a reverted mint or contract call?",
      options: [
        "Set gasLimit to 10,000,000",
        "Run a free `eth_call` / read check or `estimateGas` simulation before broadcasting the write transaction",
        "Send the same transaction 5 times",
        "Disable MetaMask warnings",
      ],
      correctIndex: 1,
      explanation: "Checking contract state via free view calls (eth_call) and gas estimation catches most reverts before you spend real gas.",
      topicTag: "Debugging & Pre-Flight",
    },
  ],
  "track-0/module-5/polygon-cheaper": [
    {
      id: "t0-m5-l4-q1",
      question: "Why are Polygon PoS transactions 100x–1000x cheaper than Ethereum L1 even though both run the EVM?",
      options: [
        "Polygon does not use gas",
        "Polygon produces blocks faster (2s vs 12s) with higher gas supply per minute and lower demand, trading off validator count",
        "Ethereum adds a 10% tax",
        "Polygon runs on Python",
      ],
      correctIndex: 1,
      explanation: "More block space supply per minute + lower congestion + fewer validators (~100 vs ~900k+) makes Polygon far cheaper.",
      topicTag: "Multi-Chain Gas Economics",
    },
    {
      id: "t0-m5-l4-q2",
      question: "If a user has ETH on Ethereum Mainnet and wants to use a cheap Polygon app, what hidden cost do they still hit first?",
      options: [
        "Zero cost—Polygon teleports ETH for free",
        "Bridging from Ethereum L1 to Polygon requires an Ethereum L1 transaction, which still pays L1 gas",
        "MetaMask charges $50 to switch networks",
        "They must buy a Ledger first",
      ],
      correctIndex: 1,
      explanation: "Depositing into an L1 bridge contract executes on Ethereum L1, so initial bridging still costs L1 gas.",
      topicTag: "Bridging Reality",
    },
  ],
};

export const MODULE_QUIZZES: Record<string, QuizQuestion[]> = {
  "track-0/module-1": [
    {
      id: "t0-m1-mod-q1",
      question: "A client asks you to build an internal HR attendance tracker on Ethereum. What is the right engineering call?",
      options: [
        "Use PostgreSQL—there is one trusted organization, so blockchain adds cost and leaks data",
        "Deploy a Solidity contract on Mainnet immediately",
        "Use a blockchain because HR data needs 12-second latency",
        "Put employee names on-chain and encrypt them with Base64",
      ],
      correctIndex: 0,
      explanation: "Use a standard database when a single trusted entity controls the data.",
      topicTag: "Database vs Blockchain",
    },
    {
      id: "t0-m1-mod-q2",
      question: "What problem did Bitcoin's Nakamoto Consensus actually solve that centralized databases already solved easily?",
      options: [
        "Fast SQL joins",
        "Preventing double-spending among strangers without a central bank or trusted admin",
        "Storing large images cheaply",
        "Password reset emails",
      ],
      correctIndex: 1,
      explanation: "Central banks prevent double-spending with a central server; blockchain solves it without any central gatekeeper.",
      topicTag: "Double-Spend & Trust",
    },
    {
      id: "t0-m1-mod-q3",
      question: "When using Cursor or Claude Code on a Web3 prototype, which guardrails should you put in your prompt?",
      options: [
        "Keep private keys out of code, use an in-memory or local test setup first, and keep heavy/private text off-chain",
        "Store all user chat messages in Solidity storage arrays",
        "Skip tests and deploy directly to Mainnet",
        "Use one shared admin private key for all users",
      ],
      correctIndex: 0,
      explanation: "Good AI prompts enforce off-chain storage for heavy/private data, local testing first, and zero hardcoded secrets.",
      topicTag: "Prompting & Guardrails",
    },
  ],
  "track-0/module-2": [
    {
      id: "t0-m2-mod-q1",
      question: "Why can't you silently edit a transaction from 50 blocks ago?",
      options: [
        "Changing that transaction changes its Merkle Root and block hash, breaking every subsequent block's Previous Hash",
        "MetaMask locks old tabs",
        "Blocks are stored in read-only PDFs",
        "RPC nodes delete blocks every hour",
      ],
      correctIndex: 0,
      explanation: "The Previous Hash chain and Merkle Root make historical tampering immediately detectable by every node.",
      topicTag: "Block Structure",
    },
    {
      id: "t0-m2-mod-q2",
      question: "Your local Hardhat/Anvil test script fails with a nonce mismatch after restarting the node. What happened?",
      options: [
        "Your ETH was stolen",
        "Your wallet/provider cached an old nonce (e.g. 5) while the fresh local node expects nonce 0",
        "Proof of Stake slashed your local account",
        "Merkle trees ran out of memory",
      ],
      correctIndex: 1,
      explanation: "Restarting a local node resets account nonces to 0; reset MetaMask's activity data to clear the stale cache.",
      topicTag: "Nonce & Local Setup",
    },
    {
      id: "t0-m2-mod-q3",
      question: "How does Proof of Stake punish a validator who tries to sign two conflicting blocks?",
      options: [
        "It asks them nicely to stop",
        "Slashing—destroying a portion of their 32 ETH stake and ejecting them",
        "It increases their electricity bill",
        "It switches the network back to PoW",
      ],
      correctIndex: 1,
      explanation: "PoS uses direct financial slashing of staked collateral to deter equivocation.",
      topicTag: "PoS & Slashing",
    },
  ],
  "track-0/module-3": [
    {
      id: "t0-m3-mod-q1",
      question: "You recompiled your contract and added a new parameter, and now your React app fails before MetaMask opens. First thing to check?",
      options: [
        "Did you copy the updated ABI JSON and contract address to the frontend, and are you on the right chainId?",
        "Did you buy enough Mainnet ETH?",
        "Did you restart your Wi-Fi router?",
        "Did you switch from React to Angular?",
      ],
      correctIndex: 0,
      explanation: "Stale ABIs, mismatched contract addresses, and wrong chainIds cause most pre-MetaMask eth_estimateGas failures.",
      topicTag: "RPC & ABI Debugging",
    },
    {
      id: "t0-m3-mod-q2",
      question: "Where should your Alchemy/Infura RPC URL with an API key live in a Next.js or Node project?",
      options: [
        "Hardcoded in a public GitHub README",
        "In `.env.local` (listed in `.gitignore`), never committed to git",
        "Inside the Solidity smart contract",
        "In a URL query parameter shared with users",
      ],
      correctIndex: 1,
      explanation: "API keys and private keys belong in `.env.local` and must be gitignored.",
      topicTag: "Testnet Setup & Prompting",
    },
    {
      id: "t0-m3-mod-q3",
      question: "Which statement accurately compares Ethereum L1, Polygon PoS, and Base?",
      options: [
        "They all have identical gas costs",
        "Ethereum L1 maximizes security/decentralization; Base (Optimistic Rollup) and Polygon PoS offer much cheaper gas with L2/sidechain trade-offs",
        "Sepolia is more secure than Ethereum L1",
        "Polygon cannot run Solidity contracts",
      ],
      correctIndex: 1,
      explanation: "L1 gives maximum settlement security; L2s/sidechains trade some decentralization or bridge finality for cheap, fast UX.",
      topicTag: "L1 vs L2 Selection",
    },
  ],
  "track-0/module-4": [
    {
      id: "t0-m4-mod-q1",
      question: "A user asks: 'If I clear my browser data and lose MetaMask, is my crypto gone?' What is the accurate answer?",
      options: [
        "Yes, coins are stored inside Chrome's extension folder",
        "No—coins live on the blockchain ledger; importing your 12-word seed phrase restores your keys and access",
        "Only if you used Base instead of Ethereum",
        "Yes, unless you backed up your RPC URL",
      ],
      correctIndex: 1,
      explanation: "Wallets only hold keys. The balances live on-chain and are restored deterministically from the seed phrase.",
      topicTag: "Wallet Mental Model",
    },
    {
      id: "t0-m4-mod-q2",
      question: "What is the key security difference between signing a message (`personal_sign`) and broadcasting a transaction?",
      options: [
        "Signing is offline and costs zero gas, whereas broadcasting sends it to the mempool and executes on-chain",
        "Signing always costs 21,000 gas",
        "Broadcasting never requires a private key",
        "Signing automatically deploys a contract",
      ],
      correctIndex: 0,
      explanation: "Signing happens locally without gas; broadcasting submits the signed payload to nodes for execution.",
      topicTag: "Signing vs Broadcasting",
    },
    {
      id: "t0-m4-mod-q3",
      question: "When building a Web3 login or transaction flow with an AI agent, which security rule must you enforce?",
      options: [
        "Never ask users for seed phrases or private keys, never hardcode `gasLimit: 21000` for contract calls, and always check `chainId`",
        "Store the user's seed phrase in localStorage for convenience",
        "Skip EIP-712 domain details so popups look shorter",
        "Ignore transaction nonces",
      ],
      correctIndex: 0,
      explanation: "Never touch user secrets, let the library estimate gas for contract calls, and always validate chainId.",
      topicTag: "Wallet Security & Prompting",
    },
  ],
  "track-0/module-5": [
    {
      id: "t0-m5-mod-q1",
      question: "Your test wallet has 1,000 USDC on Sepolia, but 0 Sepolia ETH. Why does sending USDC fail?",
      options: [
        "Gas fees must be paid in the native chain token (ETH on Ethereum/Base, POL on Polygon), not USDC",
        "USDC cannot be transferred on testnets",
        "You need 2,000 USDC minimum",
        "EIP-1559 banned ERC-20 transfers",
      ],
      correctIndex: 0,
      explanation: "Native tokens pay for EVM gas. ERC-20 tokens cannot pay gas directly in standard EOAs.",
      topicTag: "Gas Payment Setup",
    },
    {
      id: "t0-m5-mod-q2",
      question: "Why does a reverted transaction still consume gas?",
      options: [
        "Validators still ran EVM opcodes up to the revert statement, consuming real computation",
        "MetaMask takes a 50% fee on errors",
        "Reverts burn your entire wallet balance",
        "Because `baseFee` only applies to failed transactions",
      ],
      correctIndex: 0,
      explanation: "State changes roll back, but validators still did the work up to the revert—so gas up to that point is charged.",
      topicTag: "Failed Tx Gas",
    },
    {
      id: "t0-m5-mod-q3",
      question: "Before sending a state-changing transaction from your dApp, how do you protect users from paying gas on an obvious revert?",
      options: [
        "Check state with a free `eth_call` / `estimateGas` simulation first and disable the button or warn the user if it would revert",
        "Double the `maxFeePerGas`",
        "Hardcode `gasLimit: 21000`",
        "Ask the user to re-enter their seed phrase",
      ],
      correctIndex: 0,
      explanation: "Simulating with eth_call / estimateGas catches require() failures for free before broadcasting.",
      topicTag: "Debugging & Pre-Flight",
    },
  ],
};

export function getLessonQuiz(
  trackSlug: string,
  moduleSlug: string,
  lessonSlug: string
): QuizQuestion[] {
  return LESSON_QUIZZES[`${trackSlug}/${moduleSlug}/${lessonSlug}`] || [];
}

export function getModuleQuiz(
  trackSlug: string,
  moduleSlug: string
): QuizQuestion[] {
  return MODULE_QUIZZES[`${trackSlug}/${moduleSlug}`] || [];
}
