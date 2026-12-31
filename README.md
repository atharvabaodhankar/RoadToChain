# RoadToChain — Curriculum Roadmap

> **Modern Web3 engineering education. We learn by breaking things, not reading definitions.**

---

## 🗺️ The Learning Roadmap

Take the tracks in order. Each one uses only ideas that earlier lessons have taught. Times are for reading the lessons:

| Track | Name | Estimated Time | Key Focus Areas |
| :--- | :--- | :--- | :--- |
| **00** | **Blockchain Foundations** | 5 Hours | Starts from zero: blocks, wallets, smart contracts, gas, and networks. |
| **01** | **Solidity & Smart Contracts** | 5 Hours | Read, direct and check the Solidity that AI writes: storage, access control, and common attacks. |
| **02** | **Full-Stack Web3** | 3 Hours | Connect an app to a contract, then fix what breaks: a backend, caching, and The Graph. |
| **03** | **Blockchain System Design** | 3 Hours | Decide what goes on-chain, how data moves, and who has to be trusted. |
| **04** | **Wallets & UX** | 4 Hours | Email logins, smart accounts (ERC-4337), and apps that pay their users' gas. |
| **05** | **Zero-Knowledge Proofs** | 3 Hours | Make a first proof, write Circom circuits, and know when ZK is the right tool. |
| **06** | **Security & Production** | 3 Hours | Signatures, front-running, price oracles, fuzz tests, key splitting, upgrades, and monitoring. |
| **07** | **Real-World Systems** | 3 Hours | Case studies, famous hacks, how to run an audit, and a design capstone. |

---

## 💻 Running Locally

### 1. Install Dependencies
```bash
npm install
```
*(Peer dependency conflicts are automatically bypassed using the local `.npmrc` configuration).*

### 2. Configure Environment Variables
Copy the template and fill in your keys (Firebase configuration and API endpoints):
```bash
cp .env.local.example .env.local
```

### 3. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the learning portal.

---

### 4. Check the Curriculum Order
Every idea must be taught before it is used. After editing a lesson or `lib/curriculum.ts`, run:
```bash
npm run check:curriculum
```
The rules are in [CURRICULUM_PLAN.md](CURRICULUM_PLAN.md).

---

## 🤝 Contributions Welcome!

RoadToChain is built for the community, by the community. Contributions of all sizes are welcome!

*   **Bug Fixes & Security**: Open a PR if you spot issues in the smart contract examples or simulator components.
*   **Typos & Explanations**: Notice a typo or a concept that could be explained more clearly? PRs for text updates are highly appreciated.
*   **Feature Ideas**: Have a suggestion for a new lesson, simulator, or learning track? Open an Issue to discuss it!

To contribute, fork the repository, make your changes on a new branch, and submit a Pull Request. Thank you for helping build the future of Web3 education!
