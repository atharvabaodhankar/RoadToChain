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
      question: "A company asks you to build its staff attendance tracker on a public blockchain. What is the right call?",
      options: [
        "Use a normal database. One trusted company controls the data, so a blockchain only adds cost and makes it public",
        "Put it on a blockchain straight away, because it is newer",
        "Use a blockchain because it is always faster",
        "Publish every employee name so that anyone can check it",
      ],
      correctIndex: 0,
      explanation: "When one trusted organisation controls the data, use a normal database.",
      topicTag: "Database vs Blockchain",
    },
    {
      id: "t0-m1-mod-q2",
      question: "What did Bitcoin solve that a bank could already solve with its own database?",
      options: [
        "Searching records quickly",
        "Stopping double-spending among strangers, with no bank or admin in charge",
        "Storing large images cheaply",
        "Sending password reset emails",
      ],
      correctIndex: 1,
      explanation: "A bank stops double-spending with its own private records. Bitcoin does it without anyone in charge.",
      topicTag: "Double-Spend & Trust",
    },
    {
      id: "t0-m1-mod-q4",
      question: "You ask an AI tool to plan a blockchain app. What should you ask it to do first?",
      options: [
        "Put all of the data on the blockchain",
        "Agree that the idea needs a blockchain",
        "Check whether strangers really need to share data without trusting one company",
        "Choose a logo",
      ],
      correctIndex: 2,
      explanation: "AI tools tend to agree with you. Ask them to challenge whether you need a blockchain at all.",
      topicTag: "Prompting & Guardrails",
    },
  ],
  "track-0/module-2": [
    {
      id: "t0-m2-mod-q1",
      question: "Why can't you silently edit a transaction from 50 blocks ago?",
      options: [
        "It changes that block's hash, which breaks the link in every block after it",
        "Old blocks are stored in read-only PDFs",
        "Nodes delete old blocks every hour",
        "Only the bank can open old blocks",
      ],
      correctIndex: 0,
      explanation: "Each block stores the hash of the one before it, so every node can spot the change at once.",
      topicTag: "Block Structure",
    },
    {
      id: "t0-m2-mod-q4",
      question: "Atharva's last confirmed transaction had nonce 3. He then sends one with nonce 5. What happens?",
      options: [
        "It is processed straight away",
        "It waits until a transaction with nonce 4 goes through",
        "It is sent twice",
        "His account is closed",
      ],
      correctIndex: 1,
      explanation: "Nonces are processed strictly in order, so nonce 5 has to wait for nonce 4.",
      topicTag: "Nonces & Mempool",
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
      id: "t0-m3-mod-q4",
      question: "Your test app says your balance is 0, but the Sepolia explorer shows 0.5 ETH at your address. What should you check first?",
      options: [
        "Whether your app is connected to the right network, by checking the chain ID",
        "Whether you bought enough real ETH",
        "Whether your Wi-Fi router is new",
        "Whether someone stole your test ETH",
      ],
      correctIndex: 0,
      explanation: "You have a separate balance on every network. An app connected to mainnet will not show your Sepolia ETH.",
      topicTag: "Networks & Chain IDs",
    },
    {
      id: "t0-m3-mod-q2",
      question: "Your RPC URL has a secret key in it. Where should you keep it in your project?",
      options: [
        "In a public GitHub README",
        "In `.env.local`, with that file listed in `.gitignore`",
        "Inside a smart contract",
        "In a link that you share with users",
      ],
      correctIndex: 1,
      explanation: "Secrets belong in a file that is never uploaded with your code.",
      topicTag: "RPC Setup & Prompting",
    },
    {
      id: "t0-m3-mod-q3",
      question: "Which statement compares Ethereum, Base and Polygon PoS correctly?",
      options: [
        "They all cost the same to use",
        "Ethereum has the strongest security. Base is a cheaper rollup that relies on Ethereum. Polygon PoS is a cheaper sidechain with its own validators",
        "Sepolia is more secure than Ethereum",
        "Polygon cannot run Solidity contracts",
      ],
      correctIndex: 1,
      explanation: "All three run the same kind of contracts. What differs is the cost, and who keeps the network honest.",
      topicTag: "L1 vs L2 Selection",
    },
  ],
  "track-0/module-4": [
    {
      id: "t0-m4-mod-q1",
      question: "A friend asks: 'I removed MetaMask from my browser. Is my crypto gone?' What is the right answer?",
      options: [
        "Yes, the coins were stored in the browser",
        "No. The coins are on the blockchain, and your seed phrase restores your access",
        "Only if it was more than 1 ETH",
        "Yes, unless MetaMask kept a copy",
      ],
      correctIndex: 1,
      explanation: "A wallet only holds keys. The same seed phrase always recreates the same keys.",
      topicTag: "Wallet Mental Model",
    },
    {
      id: "t0-m4-mod-q2",
      question: "What is the difference between signing a message and sending a transaction?",
      options: [
        "Signing happens on your device and is free. Sending a transaction goes to the network and has a fee",
        "Signing always costs more",
        "Sending a transaction never needs a private key",
        "There is no difference",
      ],
      correctIndex: 0,
      explanation: "A signature is only a proof. The ledger changes when a signed transaction is sent to the network and put in a block.",
      topicTag: "Signing vs Broadcasting",
    },
    {
      id: "t0-m4-mod-q3",
      question: "An AI tool builds you a login page that asks users to type in their seed phrase. What should you do?",
      options: [
        "Keep it, because it makes login easier",
        "Ask only for the first six words",
        "Store the words in the browser",
        "Reject it. No app should ever ask for a seed phrase or a private key to log you in",
      ],
      correctIndex: 3,
      explanation: "Anyone who has those words controls the whole wallet. An app only needs the address and a signature.",
      topicTag: "Wallet Security & Prompting",
    },
  ],
  "track-0/module-5": [
    {
      id: "t0-m5-mod-q1",
      question: "Your wallet has 1,000 USDC but 0 ETH on Ethereum. Why does sending the USDC fail?",
      options: [
        "Gas is paid in ETH, not in USDC",
        "USDC can only be sent once",
        "You need at least 2,000 USDC",
        "Tokens cannot be moved between wallets",
      ],
      correctIndex: 0,
      explanation: "On Ethereum, gas is paid in ETH, the network's own coin, even when you are sending a token.",
      topicTag: "Gas Payment Setup",
    },
    {
      id: "t0-m5-mod-q2",
      question: "Why does a failed transaction still cost gas?",
      options: [
        "Validators ran the code up to the point where it failed, and that work has to be paid for",
        "MetaMask charges a fee for errors",
        "A failure empties your whole wallet",
        "Only failed transactions have a base fee",
      ],
      correctIndex: 0,
      explanation: "The changes are undone, but the work was still done.",
      topicTag: "Failed Tx Gas",
    },
    {
      id: "t0-m5-mod-q3",
      question: "How can an app stop users from paying for a transaction that is bound to fail?",
      options: [
        "Run a free simulation first, and warn the user if it would fail",
        "Double the fee",
        "Set the gas limit to 21,000 every time",
        "Ask the user for their seed phrase again",
      ],
      correctIndex: 0,
      explanation: "A simulation runs the code without changing the ledger, so it finds most failures for free.",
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
