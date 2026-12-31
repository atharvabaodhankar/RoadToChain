# SEO plan for RoadToChain

Written 17 December 2026. Nobody can promise a ranking, and this plan doesn't.

**How the search checks were done.** I ran real web searches and noted which sites appeared. The tool is US-only and is not Google itself, so treat "who shows up" as a good hint, not as exact Google positions. Before working on a page, search its phrase in a private Google window and look at the first page yourself. I had no search volume data, so there are no volumes here.

## 1. Short version

1. **Deploy the new work first.** On the live site, new lessons return 404, titles are still the old ones, and `robots.txt` still blocks `/_next/`, which holds the CSS and JavaScript Google needs to see the page properly. All of this is already fixed in the repo.
2. **Don't chase "learn blockchain".** Coursera, Udemy, edX, Binance Academy and Simplilearn hold it.
3. **Go for exact problems.** Developer errors and "why did this happen?" questions often have no good page yet. That is where a small site has a real chance.
4. **Get a few honest links.** Google says it finds most new pages through links ([starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). Start with your own GitHub README, which doesn't link to the site today.

## 2. What each track can win first

| Track | Realistic first targets | Very hard for now |
|---|---|---|
| 0 Foundations | Narrow questions: "when should you not use blockchain", "why do failed transactions still cost gas" | "what is blockchain", "where is crypto stored" (Ledger, Trezor, Coinbase) |
| 1 Solidity | "solidity for loop out of gas voting", "struct change not saved" | "learn solidity", "onlyOwner" (RareSkills, Alchemy, Cyfrin) |
| 2 Full stack | "eth_getLogs returns empty array", "wagmi UI not updating after transaction", "cache IPFS with Redis" | "build a dApp" |
| 3 Architecture | "The Graph vs own indexer", "does a dApp need a backend", "on-chain vs off-chain data" | "system design" |
| 4 Accounts | "transaction sent on wrong network succeeds but does nothing" | "account abstraction", ERC-4337 reference searches (Alchemy, Pimlico, Biconomy docs) |
| 5 Zero knowledge | "groth16 verifyProof returns false after changing circuit" | "what is a zero-knowledge proof" |
| 6 Security | "viem fallback duplicate transaction" | "reentrancy attack", "smart contract security" |
| 7 Case studies | "blockchain counterfeit medicine copied QR code", "blockchain voting system project" | "blockchain use cases" |

## 3. The 18 lessons to push first

"Push" means: check that the lesson answers the question near the top, link to it from two or three related lessons, request indexing, and use it when you write posts (section 5). Paths start with `/learn/`.

**Group A: weak results today. Start here.**

| # | Lesson | Target search | Why |
|---|---|---|---|
| 1 | `track-2/module-2/eth-getlogs-limits` | eth_getLogs returns empty array / block range limit | Mostly provider reference docs. None I saw explained the silent empty result and how to split the range. |
| 2 | `track-4/module-1/why-network-switching-pain` | wagmi transaction wrong network succeeds but nothing happens | Only GitHub issues and forum threads appeared. |
| 3 | `track-5/module-2/witness-generation` | snarkjs verifyProof returns false after changing circuit | No page I saw answered it directly. |
| 4 | `track-1/module-4/how-i-broke-my-first-voting-system` | solidity loop out of gas | Many general posts, none with measured numbers from a voting contract. |
| 5 | `track-2/module-1/reading-and-writing-contracts` | wagmi UI not updating after transaction | GitHub issues and scattered docs, no clear answer. |
| 6 | `track-3/module-3/why-the-graph-exists` | The Graph vs own indexer | Mostly vendors and near-identical pages. A neutral comparison is missing. |
| 7 | `track-2/module-4/why-we-added-redis` | why is IPFS so slow / cache IPFS | Vendor posts cover parts, not the full stack. |
| 8 | `track-7/module-1/chaincure-counterfeit-problem` | blockchain counterfeit medicine, copied QR code | Research papers, no Solidity walkthrough. |
| 9 | `track-3/module-5/chainelect-autopsy` | blockchain voting system project | Student projects and papers, few honest reviews of what failed. |

**Group B: good answers exist, but there is room.**

| # | Lesson | Target search | Why |
|---|---|---|---|
| 10 | `track-3/module-4/why-backends-exist-in-web3` | does a dApp need a backend | ethereum.org dominates, with little on what a real backend does. |
| 11 | `track-3/module-1/onchain-boundaries` | on-chain vs off-chain data | Mixed quality. A clear way to decide stands out. |
| 12 | `track-1/module-1/storage-vs-memory` | solidity struct update not saving | My search returned only old forum threads. |
| 13 | `track-6/module-3/fallback-rpc-resilience` | viem fallback RPC | Docs show the setup, but not the duplicate payment risk. |
| 14 | `track-4/module-4/useroperations-anatomy` | AA21 / AA23 / AA24 error | Strong vendor docs, but plain explanations are few. |
| 15 | `track-5/module-2/circom-language-basics` | non quadratic constraints are not allowed | Few sites compete, but RareSkills is strong. |
| 16 | `track-1/module-4/how-i-designed-apis-for-web3` | is .env safe in React | Vite docs and dev.to answer it. Your angle is hiding a web3 key. |
| 17 | `track-0/module-5/failed-transaction-gas` | why do failed transactions still cost gas | Wallet help pages rank with short answers. Yours goes deeper. |
| 18 | `track-0/module-1/where-not-to-use-blockchain` | when should you not use blockchain | Judgement call: I didn't check this one. It is an honest page that others may want to link to. |

Use numbers 1 to 5 for the first month. Don't spread effort over all 136 lessons.

## 4. Seven gaps to fill

I searched the lesson files: none of these has its own lesson. Wallet help pages are very strong for the last three, so write those because learners need them, and expect little search traffic.

| Searched question | What to add | Competition |
|---|---|---|
| How do I verify a contract on Etherscan? | Track 1, Module 3: verify a Remix contract, with the common mismatch errors | Docs from Etherscan, Hardhat and Chainlink. An error-first guide has room. |
| How do I create my own ERC-20 token? | Track 1, Module 4: write, test and deploy one on Sepolia, then explain `approve` | Crowded (QuickNode, OKX, Medium). Important for the course anyway. |
| Hardhat or Foundry for a beginner? | Track 1, Module 1: choose one, then run the same test in both | Several dev.to posts. Reachable. |
| How long does it take to learn web3? Do I need JavaScript first? | A "Start here" page with prerequisites and a path per goal | Coursera and GeeksforGeeks. Be honest, no salary claims. |
| What is a token approval, and how do I revoke it? | Track 0, Module 4, after the signing lesson | MetaMask help is very strong. |
| My transaction is stuck. How do I speed it up or cancel it? | Track 0, Module 5, after the failed transaction lesson | MetaMask help is very strong. |
| I sent crypto on the wrong network. Is it gone? | Track 0, Module 3, or an FAQ entry. Warn about "recovery" scams. | MetaMask help is very strong. |

## 5. Honest ways to get links

Never buy or trade links, use fake accounts, or post the same text everywhere. Google lists buying links and excessive link exchanges as spam ([spam policies](https://developers.google.com/search/docs/essentials/spam-policies)). Many sites also mark links so that Google gives them little or no weight. They can still bring real readers.

**1. Your GitHub repo (do this today).** The homepage field and topics are already good. Put `https://roadtochain.tech` in the first lines of the README, link the best lessons, and choose a license, because there isn't one.
*Rule:* promotional links are fine in a README if they relate to the project, but advertising can't be its main purpose. Paid or automated stars are banned ([GitHub policy](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)).

**2. dev.to, Hashnode, Medium.** Write one useful post for each Group A lesson. Make it a shorter, rewritten version that solves the problem by itself, then link to the full lesson. Set the canonical link too, but treat it as a hint only: Google doesn't recommend relying on it for republished copies ([source](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting)). That is why a rewrite is safer than a full copy.

| Site | Self-promotion rule | Canonical link |
|---|---|---|
| dev.to | Posts can't be mainly for promotion or backlinks, and can't just point to the full post elsewhere ([terms](https://dev.to/terms)) | [How](https://dev.to/help/writing-editing-scheduling) |
| Hashnode | Don't use it "primarily for self-promotion without contributing". SEO abuse is banned. AI-written text is allowed, but you are responsible for it ([code of conduct](https://hashnode.com/code-of-conduct)) | [How](https://docs.hashnode.com/help-center/hashnode-editor/how-to-set-a-canonical-link) |
| Medium | You may promote your own work, but not post mainly to send traffic or rankings to another site ([rules](https://help.medium.com/hc/en-us/articles/213477928-Medium-Rules); I read these through search results, so check the page) | [How](https://help.medium.com/hc/en-us/articles/360033930293) |

**3. Ethereum Stack Exchange.** Answer questions about `eth_getLogs`, wagmi and circom, where you know the problem. Give the full answer there. Add a link only if it helps, and write "I wrote this lesson". Most answers should have no link.
*Rule:* you must say that the site is yours, and you shouldn't mention it too often. Read [the promotion page](https://ethereum.stackexchange.com/help/promotion) first: I couldn't open it, and took the rule from [a copy on a sister site](https://stackoverflowteams.com/help/promotion).

**4. Lists that accept courses.** Send one careful pull request to each, and follow its format.
- [free-programming-books](https://github.com/EbookFoundation/free-programming-books): its free courses list has Blockchain, Solidity and Web3 sections. Entries must be really free and in alphabetical order ([rules](https://github.com/EbookFoundation/free-programming-books/blob/main/docs/CONTRIBUTING.md)).
- [awesome-solidity](https://github.com/bkrem/awesome-solidity): tutorials don't need a star count. One suggestion per pull request. If an AI agent writes the pull request, it must end with a set line ([rules](https://github.com/bkrem/awesome-solidity/blob/gh-pages/CONTRIBUTING.md)).
- [awesome-web3](https://github.com/ahmet/awesome-web3): has a tutorial section. One link per pull request, in alphabetical order.

**5. College clubs.** Offer your own college's coding or blockchain club a free session based on one track. If it helps them, ask them to add the course to their resources page.
*Rule:* each club or college has its own, so ask the organiser. Don't send bulk emails.

**6. Hackathon write-ups.** For projects you really built, write what worked, what failed and the numbers you measured. Link the project page, the repo and the related lesson.
*Rule:* on Devfolio, declare reused code and any project you entered before ([code of conduct](https://devfolio.co/code-of-conduct)). I found no rule there about blog links, so check each event's rules.

## 6. Search Console checklist

**Setup (day 1, after deploying)**
- [ ] Add `roadtochain.tech` in [Search Console](https://search.google.com/search-console). Domain verification by DNS covers every version of the site. For the HTML tag method, set `GOOGLE_SITE_VERIFICATION` in your hosting settings: the layout already reads it.
- [ ] Open `https://roadtochain.tech/robots.txt` and check that `Disallow: /_next/` is gone.
- [ ] Open a new lesson, for example `/learn/track-0/module-4/block-explorers`, and check that it loads.
- [ ] Under Sitemaps, submit `https://roadtochain.tech/sitemap.xml`.
- [ ] Use URL Inspection on the home page, the curriculum page and lessons 1 to 5 above. Click "Test live URL", check the screenshot, then "Request indexing". Ask once: repeating it doesn't speed things up, and crawling can take from a few days to a few weeks ([source](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)).

**Reading the Pages report** ([Google's guide](https://support.google.com/webmasters/answer/7440203))

| Status | Meaning | What to do |
|---|---|---|
| Discovered, currently not indexed | Google knows the page but hasn't crawled it | Wait. Add links to it from other lessons. |
| Crawled, currently not indexed | Google read it and left it out for now | If it's a priority lesson, improve it and make it less like other pages. |
| Alternate page with proper canonical tag | A duplicate that points to the right page | Nothing |
| Page with redirect | Normal for old URLs and `www` | Nothing |
| Not found (404) | The page doesn't exist | Fix it if the URL should work, or add a redirect. |
| Blocked by robots.txt | You told Google not to crawl it | Fix it if it's a lesson. |

Google doesn't index every URL on every site. What matters is that your important pages are in.

**Week 1**
- [ ] The sitemap says "Success" and its page count matches the site.
- [ ] No lesson is blocked by `robots.txt` or marked `noindex`.
- [ ] Ignore clicks. It's too early.

**Week 4**
- [ ] How many of the 18 lessons are indexed? Inspect the missing ones.
- [ ] In Performance, sort queries by impressions. Are they the searches you aimed for?
- [ ] Look at how your titles appear in Google. It may use your page heading instead of the title tag ([source](https://developers.google.com/search/docs/appearance/title-link)), and it often builds the description from the page text ([source](https://developers.google.com/search/docs/appearance/snippet)).

**Week 12**
- [ ] Pages with impressions but few clicks: improve the title and description in `lib/seo/search-meta.ts`.
- [ ] Pages close to page one: add the missing answer, an example, and links from related lessons.
- [ ] Queries you didn't plan for: add a section, or a new lesson if none fits.
- [ ] Pages with no impressions: check they're indexed, then check that people really ask that question.
- [ ] Choose the next five lessons from this data instead of from this plan.

Some changes show up in hours and others take months, so change a page, then wait a few weeks before judging it ([source](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)).
