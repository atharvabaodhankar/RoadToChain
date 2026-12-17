# Curriculum Plan: From Scratch, In Order

RoadToChain teaches blockchain from zero, for people who build with AI. This plan fixes the biggest problem in the current content: lessons use terms before the lesson that explains them.

## The rules

1. **Teach before use.** A lesson may only rely on ideas from earlier lessons.
2. **If a later idea must be named, signpost it.** Give it a few plain words and a link to the lesson that teaches it. Never explain it in full early.
3. **One new idea at a time.** Story or analogy first, then the real term, then the detail.
4. **Code is for reading, not memorising.** AI writes most code now. Learners need to understand it, direct it, and catch its mistakes.
5. **Moving a lesson never changes its URL.** Progress, notes, bookmarks, quiz results and links are all keyed by URL.

`npm run check:curriculum` enforces rules 1 and 2. It fails if a finished track uses a term too early without a link to its lesson.

## Track 0: new order

**New** marks a lesson that did not exist before. Every other lesson is existing content, moved or reworded.

| Module | Lessons, in order | What the learner can do afterwards |
| :--- | :--- | :--- |
| **M0.1 Why Blockchain Exists** | Trust problem → Centralized vs decentralized → **New: What is a node?** → What blockchain invented → Where not to use it | Explain what a blockchain is for, and when a database is better |
| **M0.2 How Blockchain Works** | What is a block → Transactions → Consensus → **New: What is ETH?** → PoW vs PoS | Follow a payment from "send" to a permanent record |
| **M0.3 Wallets & Identity** | Why wallets (introduces MetaMask) → Keys and addresses → Seed phrases → Wallets don't store coins → What MetaMask does → Signing → **New: Block explorers** | Use a wallet safely and look up any address |
| **M0.4 Smart Contracts & Gas** | **New: What is a smart contract?** → **New: Coins vs tokens** → Why gas exists → Base and priority fee → Failed transactions → Anatomy of a transaction | Explain what a contract does and what a transaction costs |
| **M0.5 Networks & Connections** | Mainnet vs testnet (and faucets) → Ethereum vs Polygon vs Base → Why Polygon is cheaper → RPC explained | Choose a network, get test ETH, and know how an app connects |

## Track 1: learn to read and check Solidity

The track stays, with a clearer goal: **direct AI, read what it wrote, and catch its mistakes.**

- **New opening lesson: How to read a smart contract.** One small contract, line by line.
- **New second lesson: Run and test a contract.** Remix in the browser first, then what Foundry is for.
- Target flow for every lesson: idea → short code to read → AI prompt → find the mistake in the AI's answer.

## Tracks 2 to 7: what changes

All eight tracks stay. Topics that appear twice get two different jobs.

| Track | Job | Structure change |
| :--- | :--- | :--- |
| **1 Solidity** | Read, direct and check contracts | Storage optimisation now follows the gas disaster it fixes |
| **2 Full-stack** | **Build it.** Feel each problem, then add the tool that fixes it | None |
| **3 System design** | **Decide.** When to use a cache, an indexer or a backend, and what it costs you | None |
| **4 Web3 UX** | Make it usable | Problems first, then embedded wallets, then smart accounts, then paymasters and bundlers |
| **5 ZK** | Prove without revealing | New: first proof, trusted setup, when to use ZK |
| **6 Security** | Survive attackers and bad days | New module on attacks and testing; new lessons on multisigs and incident response |
| **7 Real systems** | Put it all together | New module on audits and autopsies; new capstone |

## How to write a lesson

- **Reader:** a developer who has finished only the earlier lessons. English may not be their first language.
- **Shape:** a problem or story → the idea in plain words → the real term → a short example to read → what goes wrong → an AI prompt with things to check → a challenge → a quiz.
- **Voice:** one person explaining something to a friend, or sharing what they learned the hard way. Talk to "you". Be precise: say exactly what happens and why. Ask the question the reader is thinking, then answer it. Vary the sentences and let the story lead. If a line could sit in any tutorial, make it specific or cut it.
- **Keep** the stories, analogies, images, diagrams and interactive parts. Keep the first-person voice where it exists. Never invent personal stories, numbers or results for the author; use second person or the named characters (Tejas, Esha, Manas, Radhika, Sakshi).
- **Code:** short, correct, and explained line by line the first time a pattern appears. From Track 1 on, lessons with Solidity include a "find the mistake in the AI's version" moment.
- **Facts:** no unsourced statistics. Prices, limits and counts change, so say "roughly" or leave them out.
- **Links:** when a later idea must be named, use a few plain words and a link. About three per lesson at most.
- **Safety:** never ask a learner to reveal a private key or seed phrase. Practise on testnets.
- **Each lesson has** one `AIAgentPlaybook` with explicit `deployChecks`, one `LessonChallenge` with a unique `id`, and one `LessonQuiz`. The last lesson of a module holds the module check: `scope="module"` and `quizId="track-N/module-X"`, where `module-X` is the module's `slug` in `lib/curriculum.ts`.

## Track skills

Each track gets a `SKILL.md` that a learner can add to their own AI tool. It carries the track's goals, teaching order, common mistakes and a checklist for AI-written code. A skill is only as good as the curriculum behind it, so each one is written after its track is in order.

## Stages

| Stage | Work | Status |
| :--- | :--- | :--- |
| 1 | Separate lesson order from URLs; add the order checker | Done |
| 2 | Track 0: reorder, add 5 lessons, fix early jargon, skill | Done |
| 3 | Track 1: add the 2 opening lessons | Done |
| 4 | Tracks 1–7: new structure and 11 new lessons | Done |
| 5 | A skill for every track | Done |
| 6 | Images: after the content is final, write one file with a full prompt, file name, folder and lesson for every image, ready for Antigravity to generate | Later |
