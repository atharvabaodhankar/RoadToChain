# Image prompts for RoadToChain

134 pictures. Everything is decided already: generate each one, save it under the exact name, and move on.

## Instructions for the image tool

1. Work from top to bottom, one picture per prompt. Use the prompt exactly as written. Each one is complete on its own.
2. Save each picture as a **PNG** at the path under **Save as**, from the project root. Create the folder if it doesn't exist. Don't change the name.
3. Size: **1600 x 900 pixels**, landscape (16:9), unless the prompt says otherwise. If your tool gives another size, keep the 16:9 shape and don't stretch or crop anything important.
4. Look at each picture before the next one. Make it again if:
   - a word is misspelled, or there is any text that isn't in the list
   - a colour code, a file name or a piece of these instructions appears in the picture
   - an arrow points the wrong way, or something in the scene is missing
   - it looks 3D, glowing, dark or photographic instead of flat and light
5. Don't edit the lessons, don't delete old pictures, and don't commit anything. A script puts the pictures into the lessons later.
6. If you stop, continue with the first picture whose file doesn't exist. `npm run images:check` lists what is still missing.

## The look they all share

Flat and light: an off-white background, dark navy lines, a little grey, and one accent colour for each track. Red only means danger, green only means success.

| Track | Pictures | Accent |
| :--- | :--- | :--- |
| 0 Blockchain Foundations | 28 | violet |
| 1 Solidity | 24 | blue |
| 2 Full Stack Web3 | 14 | teal |
| 3 System Design | 14 | green |
| 4 Web3 UX | 19 | amber |
| 5 Zero Knowledge | 12 | pink |
| 6 Security | 14 | orange |
| 7 Real-World Systems | 9 | cyan |

---

# Track 0: Blockchain Foundations

## T0-01 · The trust problem — why do we need banks?

- **Save as:** `public/images/track-0/cash-vs-copied-file.png`
- **Used in:** `content/track-0/module-1/trust-problem.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them.
Left scene, paper money: a friendly faceless person holds out an open, empty hand. An arrow points right from that hand to a second person, who now holds a single plain banknote. The first person's other hand is also empty. Label "Cash" above the scene and "Gone" under the empty hand.
Right scene, digital money: one person sits at a laptop. On the laptop screen is one file icon with a plain round coin drawn on it. Three arrows fan out from the laptop to three different people on the right, and each of the three receives an identical copy of the same file icon. The original file is still on the laptop screen. Label "Digital file" above the scene and "Copied" in red next to the three copies.
The file icons are the only violet things in the picture. The banknote is plain grey with no currency sign and no portrait.

Text in the picture, spelled exactly: "Cash", "Gone", "Digital file", "Copied". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-02 · Centralized vs decentralized systems

- **Save as:** `public/images/track-0/payment-news-spreads.png`
- **Used in:** `content/track-0/module-1/centralized-vs-decentralized.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three panels of equal size, read from left to right, with plenty of empty space between them, one simple grey arrow between panels 1 and 2 and another between panels 2 and 3.
Every panel shows exactly the same network: eight identical small computers placed in a loose ring, each joined by thin grey lines to two or three neighbours. There is no computer in the middle, and no computer is larger than the others.
Panel 1, labelled "One hears": only one computer, at the left edge of the ring, is filled violet, and a small envelope is arriving at it from outside. The other seven are grey.
Panel 2, labelled "Neighbours hear": the first computer and the computers directly joined to it are violet. The rest are grey.
Panel 3, labelled "Everyone has it": all eight computers are violet, and each has a small ledger page beside it.

Text in the picture, spelled exactly: "One hears", "Neighbours hear", "Everyone has it". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-03 · What is a node? The computers behind the chain

- **Save as:** `public/images/track-0/four-matching-notebooks.png`
- **Used in:** `content/track-0/module-1/what-is-a-node.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Four friendly faceless people sit in a row behind one long simple table, evenly spaced. In front of each person lies an open notebook, large and turned to face the viewer. Each notebook page shows four short horizontal bars in place of writing.
In the first, second and fourth notebooks the four bars are identical in length and position. These three notebooks have a violet outline.
In the third notebook, one of the four bars is clearly longer than in the others and is red, and the notebook has a grey outline. Its owner holds a pencil.
Under the first, second and fourth notebooks is the label "Same". Under the third notebook is the label "Different" in red.
There is nobody at the head of the table and no extra, larger notebook.

Text in the picture, spelled exactly: "Same" (used three times), "Different". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-04 · What blockchain actually invented

- **Save as:** `public/images/track-0/most-work-wins.png`
- **Used in:** `content/track-0/module-1/what-blockchain-invented.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A chain of pages that splits into two branches, read from left to right. Each page is a rounded square with three short bars on it and a small jigsaw piece in its corner, which stands for the puzzle that was solved to make it. Pages are joined by short thick lines.
Left: three navy-outlined pages in a single straight row, labelled "Shared history".
Middle: after the third page the row splits into two branches, one going slightly up and one going slightly down. This splitting point has the label "Two versions".
Right, upper branch: four more pages in a row, with a violet outline, clearly reaching further to the right than the lower branch. Label at its end: "Most work wins".
Right, lower branch: only one page, pale grey with a dashed outline. Label next to it: "Left behind".
Two small faceless people stand at the far right beside the end of the upper branch and point at it.

Text in the picture, spelled exactly: "Shared history", "Two versions", "Most work wins", "Left behind". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-05 · Where blockchain SHOULD NOT be used

- **Save as:** `public/images/track-0/database-or-blockchain-path.png`
- **Used in:** `content/track-0/module-1/where-not-to-use-blockchain.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A footpath seen from the side that runs from left to right and passes two signposts.
Far left: a small faceless person holding a light bulb, which stands for an app idea, starts walking along the path.
First signpost, about one third of the way: a board that says "Many writers?". From here a wide branch of the path turns downwards, marked "No".
Second signpost, about two thirds of the way: a board that says "No trusted boss?". From here another wide branch turns downwards, also marked "No".
Both downward branches join and lead to one large, friendly, solid building in the lower middle with a filing cabinet drawn on its front. Its label is "Normal database".
After the second signpost the path carries on to the right, marked "Yes" and much narrower, to one small violet building in the upper right with a short chain of three squares on its front. Its label is "Blockchain".
The large building and the wide branches are navy and grey. Only the small building and the last narrow part of the path are violet.

Text in the picture, spelled exactly: "Many writers?", "No trusted boss?", "No" (used twice), "Yes", "Normal database", "Blockchain". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-06 · What is a block — data structure deep dive

- **Save as:** `public/images/track-0/blocks-linked-by-hash.png`
- **Used in:** `content/track-0/module-2/what-is-a-block.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three large pages stand in a row from left to right with wide gaps between them. They are labelled "Block 1", "Block 2" and "Block 3" at the top.
Each page has two parts. At the top is one wide slot. Below it are four short horizontal bars that stand for transactions.
Hanging from the bottom right corner of each page, just outside the page like a wax seal, is a round badge with one simple shape in it, which stands for that block's fingerprint. Block 1's badge contains a star. Block 2's badge contains a triangle. Block 3's badge contains a square.
The top slot of each page holds a small copy of the badge of the page before it. Block 1's slot is empty with a dashed outline. Block 2's slot contains the star badge. Block 3's slot contains the triangle badge. No page contains its own badge in its own slot.
A violet arrow goes from the star badge hanging on the first page to the star in the second page's slot. A second violet arrow goes from the triangle badge hanging on the second page to the triangle in the third page's slot.
The label "Previous hash" points with a thin line to the second page's slot. The label "Its own hash" points with a thin line to the second page's hanging badge. The badges and arrows are violet, everything else is navy and grey.

Text in the picture, spelled exactly: "Block 1", "Block 2", "Block 3", "Previous hash", "Its own hash". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-07 · Transactions explained visually

- **Save as:** `public/images/track-0/mempool-postbox.png`
- **Used in:** `content/track-0/module-2/transactions-visually.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One scene read from left to right in three parts, joined by two simple arrows.
Left: a faceless person presses a stamp onto an envelope. Label under it: "Signed". An arrow points right to the middle part.
Middle: a large postbox with a glass front, labelled "Mempool". Inside it are two grey envelopes with one plain round coin attached to each. The coins show the fee. Label below these two envelopes: "Still waiting".
An arrow points from the postbox to the right part.
Right: a tray labelled "Next block" with room for exactly three envelopes. It is full. The three envelopes in it are violet and carry taller stacks of coins: four coins, three coins and three coins. Label above the tray: "Higher fee first".
In total there are five envelopes in the postbox and the tray together: two waiting and three chosen.

Text in the picture, spelled exactly: "Signed", "Mempool", "Next block", "Higher fee first", "Still waiting". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-08 · Consensus — how strangers agree

- **Save as:** `public/images/track-0/one-proposes-everyone-checks.png`
- **Used in:** `content/track-0/module-2/consensus-strangers-agree.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One scene read from left to right, which splits into two outcomes.
Left: a faceless person stands at a simple board and holds up one violet page with three short bars on it. Label above: "One proposes".
Middle: four other faceless people sit at separate desks. Each holds their own open notebook and a pencil and compares the page with the notebook. All four are the same size and none of them is in charge. Label above: "Everyone checks".
Right, upper outcome: an arrow with a green tick leads to a row of three joined navy pages, with the violet page being added as the fourth. Label: "Added".
Right, lower outcome: an arrow with a red cross leads to a waste bin with a crumpled page in it. Label: "Thrown away".

Text in the picture, spelled exactly: "One proposes", "Everyone checks", "Added", "Thrown away". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-09 · What is ETH? Ethereum's own money

- **Save as:** `public/images/track-0/eth-arcade-token.png`
- **Used in:** `content/track-0/module-2/what-is-eth.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One wide, simple games arcade seen from the front as a cutaway building, with a plain sign on the roof that says "Ethereum".
Inside the building on the left: a faceless visitor puts a violet round token into an arcade machine. An arrow shows the token going into the machine. Label under it: "Pay fees".
Inside the building on the right: a faceless worker with a tool belt, standing next to a second machine, receives a violet token in an open hand. An arrow shows the token going to the worker. Label under it: "Earn rewards".
In the middle of the building, between the two, one large violet token stands on its own with the label "ETH" beneath it.
All tokens are plain violet discs with a small dot in the centre, without any letters, symbols or logos on them. The building, the machines and the people are navy and grey. There is no owner's office and no manager.

Text in the picture, spelled exactly: "Ethereum", "ETH", "Pay fees", "Earn rewards". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-10 · PoW vs PoS — why Ethereum switched

- **Save as:** `public/images/track-0/wasted-power-or-lost-deposit.png`
- **Used in:** `content/track-0/module-2/pow-vs-pos.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two halves side by side with a thin grey vertical line between them. Both halves show what happens to somebody who cheats.
Left half, title "Proof of Work": a faceless person stands beside a tall rack of computers with fans. A thick cable runs from the rack to a wall socket, and several small grey lightning bolts leave the cable and fade away into the air. The computers are still standing and undamaged. Label under the lightning bolts: "Power wasted".
Right half, title "Proof of Stake": a faceless person stands beside one ordinary small computer. Next to it is a large transparent box closed with a padlock, with a pile of plain round violet coins inside. Several of the coins fall out through a gap at the bottom of the box, marked with a red downward arrow. Label under the falling coins: "Deposit lost".
The coins are plain discs without symbols. The violet coins are the only accent colour.

Text in the picture, spelled exactly: "Proof of Work", "Proof of Stake", "Power wasted", "Deposit lost". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-11 · Why Web3 needs wallets — identity without a server

- **Save as:** `public/images/track-0/library-card-or-own-stamp.png`
- **Used in:** `content/track-0/module-4/why-web3-needs-wallets.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them.
Left scene, title "Library card": a faceless librarian sits behind a counter with a drawer of records behind them. The librarian hands a card across the counter to a visitor. An arrow points from the librarian to the visitor. Label under the visitor: "Given to you".
Right scene, title "Your own stamp": the same visitor sits alone at a table at home, with a small house outline around them, and carves a pattern into a rubber stamp. The stamp is violet. Next to it on the table is a small open box with a lock, ready to hold the stamp. There is no counter, no second person and no drawer of records. Label under the table: "Made by you".

Text in the picture, spelled exactly: "Library card", "Given to you", "Your own stamp", "Made by you". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-12 · Private keys, public keys, addresses

- **Save as:** `public/images/track-0/ring-wax-gate.png`
- **Used in:** `content/track-0/module-4/keys-and-addresses.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three large objects in a row from left to right, joined by two thick navy arrows that both point right.
Left: a signet ring with a simple star pattern on its flat top. The ring is violet and sits inside a small case with a padlock. Label under it: "Private key".
First arrow, pointing right from the ring to the wax.
Middle: a round blob of sealing wax with the same star pattern pressed into it, on a folded letter. Label under it: "Public key".
Second arrow, pointing right from the wax to the gate.
Right: a simple castle gate with a small name plate on it. The name plate shows three short bars in place of writing. Label under it: "Address".
Below the three objects, one long thin dashed arrow runs the other way, from the gate back to the ring, and it is crossed out with one red cross in the middle. Label under the red cross: "No way back".

Text in the picture, spelled exactly: "Private key", "Public key", "Address", "No way back". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-13 · Seed phrases — brilliant security, terrible UX

- **Save as:** `public/images/track-0/same-words-same-keys.png`
- **Used in:** `content/track-0/module-4/seed-phrases-ux.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three objects in a row from left to right.
Left: a broken laptop in grey, with a crack across its screen and a small red cross beside it. On its screen are three faded keys. The first key has a round head, the second a square head and the third a triangular head. Label under it: "Old laptop".
Middle: a sheet of paper, the largest object in the picture, with a violet outline. On it are twelve short bars in two columns of six, each with a small dot in front, to show a written list. Do not draw real words or numbers on the paper. Label under it: "12 words".
A thick violet arrow points right from the paper to the next object.
Right: a new laptop with a clean screen. On its screen are the same three keys in the same order, a round head, a square head and a triangular head, now in solid navy. Label under it: "New laptop". Label above the three keys: "Same keys".
There is no arrow from the broken laptop to anything.

Text in the picture, spelled exactly: "Old laptop", "12 words", "New laptop", "Same keys". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-14 · Wallets don't store coins — the biggest mental hurdle

- **Save as:** `public/images/track-0/glass-mailbox.png`
- **Used in:** `content/track-0/module-4/wallets-dont-store-coins.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A wall of six identical glass mailboxes, three across and two down, fills the left and middle of the picture. Each mailbox has a slot at the top, a small lock on its door and a few letters clearly visible inside through the glass. The mailbox in the middle of the lower row has a thick navy outline and contains four letters.
Left of the wall: a faceless passer-by looks at the mailboxes with a hand above the eyes. Label near this person: "Anyone can look".
Under the mailbox with the thick outline is the label "Your address".
Right of the wall, with clear space between them: a second faceless person holds one large violet key, pointed towards the mailbox with the thick outline. A thin dashed line joins the key to that mailbox's lock. Label under the key: "Your key".
This person has no letters, no coins and no bag. The violet key is the only accent colour.

Text in the picture, spelled exactly: "Anyone can look", "Your address", "Your key". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-15 · What MetaMask actually does — and doesn't do

- **Save as:** `public/images/track-0/wallet-asks-then-stamps.png`
- **Used in:** `content/track-0/module-4/what-metamask-does.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One flow from left to right with three stations joined by two arrows.
Left: a browser window with a blank form on it. Label under it: "Website". An arrow carrying a plain sheet of paper points right to the middle.
Middle, the largest object: a closed strongbox with a thick wall, cut away so that the inside is visible. Inside the strongbox is a violet rubber stamp. Label on the strongbox: "Wallet". Label beside the stamp, inside the box: "Key stays inside". In front of the strongbox stands a faceless person who reads the sheet of paper and gives a thumbs up. Label near this person: "You approve".
An arrow carrying the same sheet, now with a violet stamp mark on it, points right to the last station.
Right: a computer with a small ledger page beside it that shows four short bars. Label under it: "Node".
The stamp itself never appears outside the strongbox. There are no coins in or near the strongbox.

Text in the picture, spelled exactly: "Website", "You approve", "Wallet", "Key stays inside", "Node". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-16 · How signing actually works — cryptographic verification

- **Save as:** `public/images/track-0/sign-at-home-then-send.png`
- **Used in:** `content/track-0/module-4/how-signing-actually-works.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One picture split by a dashed vertical line in the middle.
Left of the line: the outline of a large laptop, with a faceless person inside it pressing a violet seal onto a letter. There is no cable and no signal leaving the laptop. Label above: "Sign". Label below: "Free".
From the sealed letter an arrow crosses the dashed line to the right. Label above the arrow: "Broadcast".
Right of the line: a group of five small equal computers joined by thin lines. From them another arrow leads to a square page joined to a short chain of two other pages. The same letter with its violet seal now lies on this page. Label under this page: "In a block". Beside it lies a small stack of plain round coins with the label "Costs gas".
The violet seal on the letter is the only accent colour.

Text in the picture, spelled exactly: "Sign", "Free", "Broadcast", "In a block", "Costs gas". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-17 · Block explorers — see the blockchain yourself

- **Save as:** `public/images/track-0/parcel-tracking-and-explorer.png`
- **Used in:** `content/track-0/module-4/block-explorers.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two rows, one above the other, with the same layout, both read from left to right.
Upper row in navy and grey: on the left, a cardboard parcel with a small paper tag. Label under it: "Tracking number". An arrow points right to a web browser window that shows a simple route of three dots joined by a line. Label under the window: "Parcel website".
Lower row, the important one: on the left, a sealed envelope with the same kind of small paper tag, and the tag is violet. Label under it: "Transaction hash". An arrow points right to a web browser window with a violet outline. Label under the window: "Block explorer". Inside the window are a green tick, the word "Success" and below them four short horizontal bars.
The two rows line up exactly, so that parcel matches envelope and window matches window.

Text in the picture, spelled exactly: "Tracking number", "Parcel website", "Transaction hash", "Block explorer", "Success". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-18 · What is a smart contract?

- **Save as:** `public/images/track-0/vending-machine-rules.png`
- **Used in:** `content/track-0/module-5/what-is-a-smart-contract.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A large vending machine stands in the centre of the picture. Its front is glass.
Left of the machine: a faceless person puts one plain round coin into the slot. An arrow points from the coin into the machine. Label under the person: "Money in".
Inside the machine, behind the glass, is a clearly visible checklist with a violet outline: three short bars with a tick in front of each. Label above the checklist: "Rules inside". Below the checklist is a small pile of coins that the machine is holding.
Right of the machine: a drink bottle comes out of a tray, and an arrow points from the machine to the bottle. Label under it: "Result out".
At the far right stands an empty shop counter in pale grey with a dashed outline and nobody behind it. Label under it: "No shopkeeper".
The machine has no brand name and no writing on it apart from the labels.

Text in the picture, spelled exactly: "Money in", "Rules inside", "Result out", "No shopkeeper". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-19 · Coins vs tokens — ETH, USDC and NFTs

- **Save as:** `public/images/track-0/city-money-park-tickets.png`
- **Used in:** `content/track-0/module-5/coins-vs-tokens.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A simple map-like picture. A large rounded outline of a city fills the frame. Label at the top left, inside the outline: "Ethereum".
Left part, the city: a town hall building with a large open ledger book in front of it. Next to the book is a plain round navy coin. Label under the coin: "ETH".
Right part, inside the same city outline: an amusement park surrounded by its own low fence, with a ticket booth at the entrance. The fence and the booth are violet. Label above the booth: "A contract". In front of the booth is the park's own, smaller open ledger book.
Inside the fence, upper area: three identical ride tickets in a row. Label under them: "Same tickets: tokens".
Inside the fence, lower area: one ticket that looks different, with a small picture of a seat on it. Label under it: "Unique ticket: NFT".
The two ledger books are clearly separate. There are no currency signs and no coin logos.

Text in the picture, spelled exactly: "Ethereum", "ETH", "A contract", "Same tickets: tokens", "Unique ticket: NFT". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-20 · Why gas exists and how it's calculated

- **Save as:** `public/images/track-0/endless-loop-with-fuel.png`
- **Used in:** `content/track-0/module-5/why-gas-exists.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them. Each scene shows a round racetrack seen from above with one small cart on it and three other carts waiting in a queue at the entrance at the bottom.
Left scene, title "Without gas": the single cart goes round and round, shown by a circular arrow that has no beginning and no end. The circular arrow is red. The three waiting carts stand still. Label in the middle of the track: "Never stops".
Right scene, title "With gas": the cart has a fuel gauge above it whose needle points to empty, and the gauge is violet. The cart has gone part of the way round, shown by a navy arrow that ends where the cart stands at the side of the track. The first waiting cart is already driving onto the track. Label in the middle of the track: "Runs out, stops".

Text in the picture, spelled exactly: "Without gas", "Never stops", "With gas", "Runs out, stops". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-21 · Base fee + priority fee — EIP-1559 explained

- **Save as:** `public/images/track-0/where-your-max-fee-goes.png`
- **Used in:** `content/track-0/module-5/base-fee-priority-fee.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One long horizontal bar runs across the upper middle of the picture. It stands for the price limit for one unit of gas. A thin bracket above the whole bar has the label "Max fee 30".
The bar is divided into three parts from left to right, with widths in the proportion 15 to 2 to 13.
First part, half of the bar: solid violet. Label inside, in white: "Base fee 15". Below it, an arrow points down to a small open fire drawn in navy outline, with a few coins turning to ash. Label under the fire: "Burned".
Second part, a thin slice: solid navy. Label just below it: "Tip 2". An arrow points down from the slice to a faceless person who holds out a hand and receives a coin, standing next to a small computer.
Third part, a little less than half of the bar: empty with a dashed outline. Label inside: "Not spent 13". Below it, a curved arrow leads down into a simple closed purse.
Nothing else is in the picture.

Text in the picture, spelled exactly: "Max fee 30", "Base fee 15", "Tip 2", "Not spent 13", "Burned". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-22 · Why you pay gas even when the transaction fails

- **Save as:** `public/images/track-0/taxi-to-closed-restaurant.png`
- **Used in:** `content/track-0/module-5/failed-transaction-gas.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A road seen from the side that runs from left to right across the whole picture.
From the left end to a point about 60 percent of the way along, the road is a thick solid violet line, which shows the part that was driven. Label under this part: "Gas used, paid".
At the end of the violet part, a small plain taxi has stopped in front of a restaurant with a large sign on the door that says "Closed", and a red cross on the door. The passenger, a faceless person, stands outside and gives two plain coins to the taxi driver, who holds out a hand.
From the restaurant to the right end the road is only a thin dashed grey line with nothing on it. Label under this part: "Not charged".
At the far right end of the dashed road stands a small post with the label "Gas limit".

Text in the picture, spelled exactly: "Gas used, paid", "Closed", "Not charged", "Gas limit". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-23 · Anatomy of a transaction

- **Save as:** `public/images/track-0/sealed-letter-order-42.png`
- **Used in:** `content/track-0/module-4/transaction-anatomy.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Left and centre: one large open letter, the main object, taking up about two thirds of the picture. On it are four rows, each a simple box with short text. From top to bottom the rows say "Order 42", "To Tejas", "0.1 ETH" and "Gas limit". At the bottom of the letter is a large round wax seal in violet with a simple star pattern. Label beside the seal: "Signature". Thin violet lines run from the seal up the side of the letter and touch all four rows, to show that the seal covers every row.
Right, smaller, with clear space between: a copy of the same letter with four rows of plain bars in place of text. The third bar is scribbled over in red, and the wax seal is cracked in two pieces. A faceless messenger holds this copy out to a guard at a castle gate, and the guard holds up a flat hand. A red cross is above the copy. Label under it: "Refused".

Text in the picture, spelled exactly: "Order 42", "To Tejas", "0.1 ETH", "Gas limit", "Signature", "Refused". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-24 · Mainnet vs testnet — NOT the same thing

- **Save as:** `public/images/track-0/two-poker-tables.png`
- **Used in:** `content/track-0/module-3/mainnet-vs-testnet.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two round card tables side by side, seen from slightly above, drawn exactly the same way: same size, same four playing cards lying face down in the middle, two faceless players and one dealer at each.
Left table, title "Mainnet": in front of the players are stacks of solid violet coins, and one player guards a stack with both arms. Label under the table: "Real money".
Right table, title "Testnet": in front of the players are stacks of light grey plastic chips with a dashed edge. Next to the table, a simple water tap on a wall drips grey chips into a bowl. One player happily throws a whole stack into the middle. Label under the table: "Free practice money".
Between the two tables, a short double-ended line joins the two sets of cards. Label on the line: "Same rules".
Coins and chips are plain discs without symbols.

Text in the picture, spelled exactly: "Mainnet", "Testnet", "Same rules", "Real money", "Free practice money". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-25 · Ethereum vs Polygon vs Base — when to deploy where

- **Save as:** `public/images/track-0/cars-and-shared-bus.png`
- **Used in:** `content/track-0/module-3/ethereum-vs-polygon.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One wide motorway that runs from left to right and leads through a single toll gate near the right side. It has two lanes, one above the other.
Upper lane, label at its left end: "Ethereum". Five small separate cars are in a line, with one faceless person in each. Above every car is one plain round coin, so there are five coins. Label above the coins: "One toll each".
Lower lane, label at its left end: "Rollup". One long bus with a violet body and many faceless passengers visible through its windows, at least ten. Above the whole bus is only one plain round coin. Label above this coin: "One shared toll".
Both lanes go through the same toll gate and carry on along the same road to the right edge. The gate is a simple navy arch. The bus is the only violet thing.

Text in the picture, spelled exactly: "Ethereum", "One toll each", "Rollup", "One shared toll". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-26 · Why Polygon is cheaper than Ethereum

- **Save as:** `public/images/track-0/small-island-open-land.png`
- **Used in:** `content/track-0/module-5/polygon-cheaper.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them.
Left scene, title "Ethereum": a small island packed tightly with tall plain buildings, with water around it. A long queue of eight faceless people waits at a bridge to get onto it. A large violet price tag with a tall stack of coins on it hangs on one building. Label near the queue: "Little room". Around the edge of the island stand many small guards, about twelve. Label near these guards: "Many validators".
Right scene, title "Polygon": wide open land with three small houses and many empty plots marked by dashed squares. Only two faceless people walk towards it. A small violet price tag with a single coin on it hangs on one house. Label on the land: "Plenty of room". Around the edge stand only three small guards. Label near these guards: "Fewer validators".
The two price tags are the only violet things. Everything else is navy and grey. The coins are plain discs without symbols.

Text in the picture, spelled exactly: "Ethereum", "Polygon", "Little room", "Plenty of room", "Many validators", "Fewer validators". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T0-27 · RPC explained — your app's phone line to the blockchain

- **Save as:** `public/images/track-0/one-phone-line-and-backup.png`
- **Used in:** `content/track-0/module-3/rpc-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Left: a smartphone with a simple app screen on it. Label under it: "Your app".
Right: a group of seven equal computers joined to each other by thin grey lines, each with a small ledger page beside it. All of them are working. Label under the group: "Nodes".
Between them are two telephone cables that go from left to right.
Upper cable: a navy cable from the phone to one computer at the top of the group. It is visibly cut in the middle, with a red cross at the cut. Label above it: "Line down".
Lower cable: a violet, unbroken cable from the phone to a different computer at the bottom of the group. A small speech bubble with a question mark travels along it to the right, and another with three dots travels back to the left. Label below it: "Backup line".
The computer at the end of the cut cable is still joined to its neighbours and is not damaged.

Text in the picture, spelled exactly: "Your app", "Line down", "Backup line", "Nodes". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## SITE-05 · Track 0 project card

- **Save as:** `public/images/simulator-chain-of-blocks.png`
- **Used in:** the project card on the Track 0 page

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, violet, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: a very simple picture that still works when it is small. In the middle, three large square blocks stand in a row from left to right and are joined by two thick chain links. Each block has a small fingerprint symbol at the top and two plain grey lines below it. The first two blocks are white with navy outlines. The third block is violet, the only violet thing in the picture. A hand with a pointing finger comes from the lower right and is placing the third block at the end of the chain.
There is a lot of empty space above and below. No charts, no dashboard, no numbers and no letters.

No text in the picture at all.

Size: 1200 x 1200 px, 1:1, PNG.
```

---

# Track 1: Solidity

## T1-01 · How to read a smart contract

- **Save as:** `public/images/track-1/four-questions-at-the-door.png`
- **Used in:** `content/track-1/module-1/how-to-read-a-smart-contract.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A simple cutaway building seen from the front, read from left to right. It stands for one function of a contract.
Outside on the left: a short queue of three different faceless people. Label above them: "Who can call?".
The first person holds out a slip of paper towards the door. Label under the slip: "What goes in?".
At the open doorway stands a guard with a raised flat hand and a clipboard. The guard is the only blue thing in the picture. Label above the guard: "What stops them?".
Inside the building, to the right of the guard: a single large board on the wall with a dial on it, and a curved arrow shows that the dial is being turned. Label under the board: "What changes?".
A straight arrow runs along the floor from the queue, past the guard, to the board.

Text in the picture, spelled exactly: "Who can call?", "What goes in?", "What stops them?", "What changes?". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-02 · Run and test a contract — Remix, then Foundry

- **Save as:** `public/images/track-1/refusal-is-a-passed-test.png`
- **Used in:** `content/track-1/module-1/run-and-test-a-contract.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two rows, one above the other, with the same layout, both read from left to right. A thin grey horizontal line separates them.
Upper row: on the left a faceless person with a key on a belt walks to the right. Label under the person: "Owner". In the middle is an open door, with an arrow through it. Label above the door: "Let in". On the right is a clipboard with a large green tick and the label "Test passed".
Lower row, the important one: on the left a faceless person with a question mark on their shirt walks to the right. Label under the person: "Stranger". In the middle is a closed door with a thick blue frame and a padlock, and the arrow bounces back off it to the left. Label above the door: "Refused". On the right is the same clipboard with the same large green tick and the label "Test passed".
The two clipboards are identical. The blue door frame is the only accent colour.

Text in the picture, spelled exactly: "Owner", "Let in", "Stranger", "Refused", "Test passed" (used twice). No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-03 · Variables and State

- **Save as:** `public/images/track-1/carved-stone-and-whiteboard.png`
- **Used in:** `content/track-1/module-1/variables-and-state.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them.
Left scene, title "State variable": a faceless person carves a large number into a solid block of stone with a hammer and chisel. The carved number is "7" and it is blue. A stack of five plain coins lies beside the stone to show that carving is expensive. Two other faceless people stand beside the stone and read it, because anyone can see it. Label under the stone: "Stays".
Right scene, title "Local variable": a whiteboard on a simple stand with the same number "7" handwritten on it in navy, half wiped away. A faceless person is wiping it with a cloth. Label under the whiteboard: "Wiped".
There are no coins next to the whiteboard and no other numbers in the picture.

Text in the picture, spelled exactly: "State variable", "Stays", "Local variable", "Wiped", "7" (used twice). No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-04 · Storage vs Memory

- **Save as:** `public/images/track-1/wall-photocopy-sealed-letter.png`
- **Used in:** `content/track-1/module-1/storage-vs-memory.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three scenes of equal width, read from left to right, with plenty of space between them.
Left, title "storage": a stone wall made of nine square boxes, three by three, with nothing written on them. One box has a blue outline, and a hand with a chisel works directly on it. Label under the wall: "Saved".
Middle, title "memory": a sheet of paper that is clearly a copy of that one box. A hand with a pencil draws on the sheet, and the lower half of the sheet is already going through a paper shredder and coming out as strips. Label under the shredder: "Lost at the end".
A thin dashed arrow goes from the blue box on the wall to the sheet of paper, to show where the copy came from. There is no arrow back.
Right, title "calldata": a letter behind a sealed glass cover. A faceless person reads it with hands behind their back and no pencil. Label under it: "Read only".
The blue box on the wall is the only accent colour.

Text in the picture, spelled exactly: "storage", "Saved", "memory", "Lost at the end", "calldata", "Read only". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-05 · Arrays and Mappings

- **Save as:** `public/images/track-1/checklist-and-lockers.png`
- **Used in:** `content/track-1/module-1/arrays-and-mappings.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them.
Left scene, title "Array": a tall clipboard with a list of ten rows, each row a small circle and a short bar. A faceless person runs a finger down the list from the top. Small curved arrows hop from each row to the next, from the first row down to the eighth row, which has a tick. Label under the clipboard: "Check every entry".
Right scene, title "Mapping": a wall of lockers, five across and four down. A faceless person walks along one single straight blue arrow to one locker, which is open, has a blue outline and has a tick inside. All other lockers are closed and untouched. Label under the lockers: "Go straight there".
The blue arrow and the blue locker are the only accent colour. There are no names and no numbers.

Text in the picture, spelled exactly: "Array", "Check every entry", "Mapping", "Go straight there". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-06 · Structs and Data Modeling

- **Save as:** `public/images/track-1/shoes-and-coat-packing.png`
- **Used in:** `content/track-1/module-1/structs-and-data-modeling.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two groups of open suitcases seen from above, side by side, with a wide gap between them. All suitcases have exactly the same size. There are two kinds of things to pack: a pair of shoes, which fills exactly half of a suitcase, and a folded coat, which fills a whole suitcase.
Left group, title "3 slots": three suitcases stacked one below the other. The first holds one pair of shoes in its left half and its right half is empty, with a dashed outline. The second is completely filled by the coat. The third holds one pair of shoes in its left half and its right half is empty, with a dashed outline. Label with two thin lines that point to the two empty halves: "Wasted space".
Right group, title "2 slots": two suitcases, one below the other. The first holds both pairs of shoes side by side and is completely full. It has a thick blue outline. The second is completely filled by the coat. Label next to the first suitcase: "Small ones together".
Both groups contain the same two pairs of shoes and the same one coat.

Text in the picture, spelled exactly: "3 slots", "Wasted space", "2 slots", "Small ones together". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-07 · Events Explained

- **Save as:** `public/images/track-1/vault-and-megaphone.png`
- **Used in:** `content/track-1/module-1/events-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One small building stands in the centre of the picture. Label on its front: "Contract".
Left side, connected to the building: a vault with a thick round door. Two arrows join the building and the vault, one in each direction, to show that the contract can put things in and read them again. A stack of five plain coins is beside the vault. Label under the vault: "Storage".
Right side: a large blue megaphone sticks out of the building's roof and points to the right. Sound waves travel to the right to a laptop that shows a simple web page, with a faceless person in front of it. One single coin lies below the megaphone. Label under the megaphone: "Event". Label under the laptop: "Only apps hear it".
There is no arrow from the laptop or the megaphone back to the building. The megaphone and its sound waves are the only blue things.

Text in the picture, spelled exactly: "Contract", "Storage", "Event", "Only apps hear it". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-08 · What onlyOwner Actually Does

- **Save as:** `public/images/track-1/keycard-scanner-compares.png`
- **Used in:** `content/track-1/module-2/what-onlyowner-actually-does.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two rows, one above the other, with the same layout, both read from left to right. They show the same card scanner used by two different people.
In each row, from left to right: first a faceless person who holds out a card, then a wide scanner panel that shows two cards next to each other, then a door.
The left card in each scanner panel is labelled "msg.sender" and is the card of the person who is there now. The right card in each panel is labelled "owner" and is the registered card. The registered card always shows a circle.
Upper row: the person's card shows a circle, so both cards in the panel show a circle. A green tick is above the panel. The door on the right is open. Label under the door: "Match".
Lower row: the person's card shows a triangle, so the panel shows a triangle on the left and a circle on the right. A red cross is above the panel. The door on the right is closed. Label under the door: "Reverts".
The registered card with the circle is blue in both rows. Everything else is navy and grey.

Text in the picture, spelled exactly: "msg.sender" (used twice), "owner" (used twice), "Match", "Reverts". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-09 · Modifiers Explained

- **Save as:** `public/images/track-1/modifier-turnstile.png`
- **Used in:** `content/track-1/module-2/modifiers-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One path that runs from left to right across the picture.
Left: a faceless person holds a card to a card reader on a post. Label above the card reader: "1. Check".
Centre, the main object: a metro station turnstile with three arms, drawn large in blue. A curved arrow shows that it turns. Label above the turnstile: "2. Gate turns".
Right: behind the turnstile is an open room with a workbench, where a person is working. Label above the room: "3. Function runs".
A straight navy arrow runs from the card reader, through the turnstile, into the room.
Below the card reader, a second arrow in red turns back to the left and leads out of the picture, with a second faceless person walking away along it. Label under this arrow: "Reverts".
The person who walks away never reaches the turnstile.

Text in the picture, spelled exactly: "1. Check", "2. Gate turns", "3. Function runs", "Reverts". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-10 · Role-Based Access Control

- **Save as:** `public/images/track-1/badges-for-one-door.png`
- **Used in:** `content/track-1/module-2/role-based-access-control.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A simple office scene read from left to right.
Left: a faceless person behind a desk with a tray of badges hands out two badges. Label under the desk: "Admin".
Two arrows go from the desk to two other faceless people in the middle, one above the other.
The upper person in the middle wears a badge with a circle on it. Label under this person: "Minter". An arrow leads from this person to an open door on the right with the same circle on it. Label on the door: "Mint".
The lower person in the middle wears a badge with a square on it. Label under this person: "Pauser". An arrow leads from this person to an open door on the right with the same square on it. Label on the door: "Pause".
A short dashed arrow from the upper person towards the lower door ends at a small red cross, to show that the circle badge does not open the square door.
The two badges are blue. Everything else is navy and grey.

Text in the picture, spelled exactly: "Admin", "Minter", "Pauser", "Mint", "Pause". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-11 · Why People Trust Smart Contracts

- **Save as:** `public/images/track-1/glass-machine-three-checks.png`
- **Used in:** `content/track-1/module-2/why-people-trust-smart-contracts.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three scenes of equal width, read from left to right, with plenty of space between them. All three show the same simple machine with a glass front and a few gears visible inside.
Left: the machine's door is welded shut along its edge with a thick seam. A bent screwdriver lies on the floor in front of it. Label under the machine: "Can't be edited".
Middle: a faceless person holds a large blue magnifying glass against the glass front and looks at the gears inside. Label under the machine: "Can be read".
Right: a group of five smaller machines that are exactly the same as the first one. Four of them show a green tick on top. One shows a red cross, and the four others point at it with small arrows. Label under the group: "Checked by many".
The machines have no text and no brand on them. The magnifying glass is the only blue thing.

Text in the picture, spelled exactly: "Can't be edited", "Can be read", "Checked by many". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-12 · What deployment actually means — validator execution

- **Save as:** `public/images/track-1/letter-with-no-address.png`
- **Used in:** `content/track-1/module-3/what-deployment-actually-means.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One flow from left to right with three stations joined by two arrows.
Left: a large envelope. On its front, where the address should be, is an empty dashed rectangle. A folded page with a pattern of small squares is sliding into the envelope. Label above the envelope: "No recipient". Label next to the folded page: "Compiled code".
An arrow points right.
Middle: a faceless worker at a table has opened the envelope and pulls a single lever. Label under the table: "Constructor runs once".
An arrow points right.
Right: a tall bookshelf with several grey books. One new book with a blue cover is placed on a shelf, and a small blue tag hangs from it. Label next to the tag: "New address". The book is closed and still. There is no machine, no plug and no screen near the shelf.

Text in the picture, spelled exactly: "No recipient", "Compiled code", "Constructor runs once", "New address". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-13 · ABI as translator — mapping frontend to bytecode payloads

- **Save as:** `public/images/track-1/abi-phrasebook.png`
- **Used in:** `content/track-1/module-3/abi-as-translator.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One flow from left to right with four parts joined by arrows.
Left: a browser window with a speech bubble coming out of it. The speech bubble contains the word "transfer".
An arrow points right to a large open phrasebook, the main object, with a blue cover. Label under the book: "ABI".
An arrow points right to a long horizontal strip of paper tape that is divided into three clearly separate segments. The first segment is short. The second and third segments are longer and have the same length. Below the segments, from left to right, are the labels "Which button", "To whom" and "How much". The segments are filled with rows of small plain dots, without letters or digits.
An arrow points right from the tape to a simple machine with a column of four round buttons. The second button is pressed in and has a blue outline. Label under the machine: "Contract".

Text in the picture, spelled exactly: "transfer", "ABI", "Which button", "To whom", "How much", "Contract". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-14 · How the EVM executes code — the virtual stack machine

- **Save as:** `public/images/track-1/cook-plates-basement.png`
- **Used in:** `content/track-1/module-3/how-evm-executes-code.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A cutaway of a very small two-floor building.
Upper floor, a kitchen: a faceless cook stands in the middle. On the left of the cook is a counter with a pile of six plates, and the cook holds the top plate. The pile has a blue outline. Label above the pile: "Stack". One tiny coin lies beside the pile, with the label "Cheap".
On the right of the cook, still in the kitchen, is a worktop with a few scattered ingredients and a cleaning cloth. Label above the worktop: "Memory".
Lower floor, a basement: a long row of square storage boxes on shelves. Label under the boxes: "Storage".
A long staircase leads from the kitchen down to the basement. Beside the staircase is a tall stack of eight plain coins, with the label "Expensive trip".
The cook appears only once, in the kitchen.

Text in the picture, spelled exactly: "Stack", "Memory", "Storage", "Cheap", "Expensive trip". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-15 · Contract Lifecycle

- **Save as:** `public/images/track-1/rocket-launch-stages.png`
- **Used in:** `content/track-1/module-3/contract-lifecycle.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A rocket's journey from left to right on one line, with five stages at equal distances and a label under each stage.
Stage 1, label "Write": a faceless person draws a rocket on paper at a desk.
Stage 2, label "Test": the rocket stands on the ground inside scaffolding while a faceless person checks it with a spanner.
Stage 3, label "Deploy": the rocket lifts off from the launch pad. It is blue and is the main object.
Stage 4, label "Live": the rocket flies in space and sends out small signal waves.
Stage 5, label "Retired": the same rocket, now grey, still floats in space. It has not disappeared. A newer small rocket flies past it.
Between stage 2 and stage 3 is a thick vertical navy line from top to bottom. Left of the line, one small curved arrow goes back from stage 2 to stage 1, to show that changes are still easy. Right of the line no arrow goes back. Label at the top of the line: "No way back".

Text in the picture, spelled exactly: "Write", "Test", "Deploy", "Live", "Retired", "No way back". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-16 · Building First Voting System

- **Save as:** `public/images/track-1/three-voting-rules.png`
- **Used in:** `content/track-1/module-4/building-first-voting-system.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Three panels of equal size, read from left to right. Each panel shows one rule of a vote.
Panel 1: a faceless person with a blue organiser's armband adds a new row to a list on a board. A second person without an armband also reaches for the board and is stopped by a small red cross. Label under the panel: "Organiser adds names".
Panel 2: a faceless voter stands in front of a board with three filled rows and points at the second row, which has a green tick. Below the third row is an empty fourth row with a dashed outline and a small red cross. Label under the panel: "Only real candidates".
Panel 3: a faceless voter drops a ballot paper into a ballot box, with a green tick above. Behind them the same voter comes back with a second paper and is stopped by a small red cross. Label under the panel: "One vote each".
The rows on the boards are plain bars without writing.

Text in the picture, spelled exactly: "Organiser adds names", "Only real candidates", "One vote each". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-17 · How I broke my first voting system — a gas disaster

- **Save as:** `public/images/track-1/too-big-for-one-transaction.png`
- **Used in:** `content/track-1/module-4/how-i-broke-my-first-voting-system.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes, one above the other, with a thin grey horizontal line between them. Both scenes show the same wall on the right side with the same opening in it. The opening has exactly the same size in both scenes and a thick blue frame. Label above the opening in both scenes: "Limit per transaction".
Upper scene: a faceless person pushes a trolley with one small box from the left towards the opening. The box is clearly smaller than the opening, and an arrow passes through the opening to the far side. Label under the trolley: "A little data". Label on the far side of the wall, with a green tick: "Fits".
Lower scene: the same person pushes a trolley with a huge, unsteady pile of boxes, papers and picture frames, much taller and wider than the opening. The pile is stuck in front of the wall. Label under the trolley: "Too much". Label beside the pile, with a red cross: "Never fits".

Text in the picture, spelled exactly: "Limit per transaction" (used twice), "A little data", "Fits", "Too much", "Never fits". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-18 · Optimizing Smart Contract Storage

- **Save as:** `public/images/track-1/keep-only-what-rules-need.png`
- **Used in:** `content/track-1/module-4/optimizing-smart-contract-storage.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two shelves of the same size side by side, with a thick arrow from the left shelf to the right shelf.
Left shelf, title "Before": four rows, one above the other, all the same width and all full. The first row and the second row are both filled by one long name plate that runs over both rows. Label on it: "Name". The third row is filled by a box. Label on it: "Votes". The fourth row is filled by another box. Label on it: "Total".
Right shelf, title "After": four rows of the same width, but only the first row is used. It has a blue outline and is completely full. Almost the whole row is taken up by a box with the label "Votes". At its right end, in the same row, is one very narrow box with a tick in it. The other three rows are empty, with dashed outlines.
There is nothing else in the picture.

Text in the picture, spelled exactly: "Before", "After", "Name", "Votes" (used twice), "Total". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-19 · Blockchain is NOT your database — hybrid design rules

- **Save as:** `public/images/track-1/file-outside-fingerprint-inside.png`
- **Used in:** `content/track-1/module-4/blockchain-is-not-your-database.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One picture read from left to right, which splits into two paths.
Left: a large document with a small photo on it. Label under it: "The file".
Upper path: a wide arrow goes from the document to a big, roomy warehouse on the right with many files on its shelves, and the whole document is placed on a shelf there. Label under the warehouse: "Off-chain".
Lower path: a thin arrow goes from the document to a small round fingerprint mark, the main object, in blue. Label under it: "Fingerprint". From there another thin arrow goes to a small, heavy safe on the right with thick walls. Inside the safe, which is cut away, is only the small blue fingerprint mark and nothing else. Label under the safe: "On-chain".
The size difference is obvious: the warehouse is large, the safe is small, the document is large and the fingerprint is tiny.

Text in the picture, spelled exactly: "The file", "Off-chain", "Fingerprint", "On-chain". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-20 · How I designed APIs for Web3 — the ownership model

- **Save as:** `public/images/track-1/who-holds-which-key.png`
- **Used in:** `content/track-1/module-4/how-i-designed-apis-for-web3.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A picture with one starting point on the left and two separate routes to the right.
Left: a browser window with a faceless person in front of it. Label under it: "Web page".
Upper route: an arrow with a picture file goes from the web page to a small guardhouse in the middle. A guard stands in front of it, and a blue key hangs inside, visible through the window. Label under the guardhouse: "Backend". Label beside the key: "Secret key". A second arrow goes from the guardhouse to a cabinet with picture files on the right. Label under the cabinet: "File storage".
Lower route: an arrow with a ballot paper goes from the web page to a simple closed wallet in the middle. Label under the wallet: "Your wallet". From there an arrow goes directly to a chain of three joined squares on the right. Label under the chain: "Blockchain".
The two routes never touch. There is no arrow from the guardhouse to the wallet and none from the guardhouse to the chain. The blue key is the only accent colour.

Text in the picture, spelled exactly: "Web page", "Backend", "Secret key", "File storage", "Your wallet", "Blockchain". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-21 · Reentrancy Explained

- **Save as:** `public/images/track-1/atm-writes-too-late.png`
- **Used in:** `content/track-1/module-5/reentrancy-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A large cash machine stands in the left half of the picture. On its screen is the text "Balance 100".
To the right of the cash machine are two steps that form a closed loop, joined by two thick curved red arrows.
Upper step: a hand takes a plain banknote out of the cash slot. Label: "1. Cash out".
Lower step: the same hand, still holding the banknote, presses the button again. Label: "2. Press again".
One red arrow goes from the upper step to the lower step, and the other goes from the lower step back up to the upper step.
At the far right, outside the loop and not touched by any arrow: an open notebook with a pencil and an empty page. It has a blue outline. Label under it: "3. Update balance". A dashed grey line with a gap in it separates the notebook from the loop, to show that this step is never reached. Label on the dashed line: "Not reached yet".
There are no currency signs.

Text in the picture, spelled exactly: "Balance 100", "1. Cash out", "2. Press again", "3. Update balance", "Not reached yet". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-22 · Replay Attacks Explained

- **Save as:** `public/images/track-1/photocopied-cheque.png`
- **Used in:** `content/track-1/module-5/replay-attacks-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

One flow from left to right.
Left: a single cheque with a wavy signature line at the bottom. The signature line is blue. Label under it: "Signed once".
An arrow points right to a simple photocopier with three cheques coming out of it. All three look exactly the same as the first one, with the same blue signature line. Label under the photocopier: "Copies".
An arrow points right to a bank counter with a faceless clerk. The three cheques lie on the counter in a row, and next to each lies one plain banknote that has been paid out. Label above the counter: "Paid every time".
On the clerk's desk is an open, empty notebook with a red outline. Label next to it: "No used list".
There are no amounts, no currency signs and no readable writing on the cheques.

Text in the picture, spelled exactly: "Signed once", "Copies", "Paid every time", "No used list". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-23 · Common Beginner Security Mistakes

- **Save as:** `public/images/track-1/who-is-really-at-the-door.png`
- **Used in:** `content/track-1/module-5/common-beginner-security-mistakes.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

A chain of three figures in a row, read from left to right, joined by two thick navy arrows that both point right.
Left: a faceless person taps a button on a phone. Label under the person: "Tejas".
Middle: a large gift box that wears a mask, with a red outline. Label under it: "Trap contract".
Right: a vault with a guard in front of its door. Label under it: "Vault".
Above the row, two dashed lines start at the guard and go back to the left. The upper line is red and goes over the gift box all the way back to the person on the left. Label on this line: "tx.origin". The lower line is blue and goes only as far as the gift box directly in front of the guard. Label on this line: "msg.sender".
Below the row, a red arrow with plain coins on it leads from the vault down and to the left, to a small figure with a mask. Label under this figure: "Attacker".

Text in the picture, spelled exactly: "Tejas", "Trap contract", "Vault", "tx.origin", "msg.sender", "Attacker". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T1-24 · Production Reality of Smart Contracts

- **Save as:** `public/images/track-1/who-holds-the-switch.png`
- **Used in:** `content/track-1/module-5/production-reality-smart-contracts.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, blue, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Two scenes side by side with a thin grey vertical line between them. The right scene is about twice as wide as the left one. Each scene has the same large control lever on a stand.
Left scene: the lever has one single keyhole. One faceless person stands next to it and holds one key. A second figure with a mask reaches for the key from behind. The masked figure is red. Label under the scene: "One key".
Right scene: the same lever has five keyholes in a row. Five faceless people stand around it. Three of them have put a blue key into a keyhole, and the other two stand with their hands down. Label under the people: "3 of 5 keys". To the right of the lever is a large wall clock. Label under the clock: "Public waiting time". Further right is a ringing alarm bell with small sound lines. Label under the bell: "Alarm".
The three blue keys are the only accent colour.

Text in the picture, spelled exactly: "One key", "3 of 5 keys", "Public waiting time", "Alarm". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

---

# Track 2: Full Stack Web3

## T2-01 · My first thought: I only need the blockchain

- **Save as:** `public/images/track-2/wallet-doing-three-jobs.png`
- **Used in:** `content/track-2/module-1/my-first-thought-i-only-need-blockchain.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: One straight horizontal line of four things, evenly spaced, joined by three plain arrows that all point right. Far left: a browser window with two simple ballot cards in it. Second: the largest shape in the picture, a friendly folded wallet shape with two arms, drawn as a busy worker, outlined in the accent colour. The wallet is doing three jobs at once, shown with three small icons without words around it: a key held in one hand, an envelope held in the other hand, and a name badge pinned on its front. Third: one computer tower with a small antenna. Far right: a sheet of paper with a small padlock on it, standing on a chain link. The wallet must be a plain generic wallet, not an animal and not any company's logo. Below the line, leave the page empty.

Text in the picture, spelled exactly: "Your page", "MetaMask", "Node", "Contract". No other text. Each label stands directly under the thing it names, in the order given above.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-02 · Connecting MetaMask to React — the real way

- **Save as:** `public/images/track-2/two-checks-before-voting.png`
- **Used in:** `content/track-2/module-1/connecting-metamask-to-react.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A path runs from left to right through two open gates to a big button. Far left: a simple faceless person starts walking along the path. First gate: a doorway with a plug-and-socket icon above it. Second gate: a doorway with a small globe icon above it. Far right, at the end of the path: a large rounded button in the accent colour with a ballot slip icon. From the first gate, a short side path bends down to a small grey button. From the second gate, another short side path bends down to another small grey button. From each grey button, a thin curved arrow leads back up to the gate above it, showing that the person tries the same gate again. Nothing in the picture is red, because neither side path is an error.

Text in the picture, spelled exactly: "Connected?", "Right network?", "Vote", "Connect wallet", "Switch network". No other text. Placement: "Connected?" is above the first gate and "Right network?" above the second gate. "Vote" is on the large button. "Connect wallet" is on the grey button under the first gate and "Switch network" on the grey button under the second gate.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-03 · Reading and writing to contracts from React

- **Save as:** `public/images/track-2/sent-is-not-done.png`
- **Used in:** `content/track-2/module-1/reading-and-writing-contracts.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two horizontal lanes, one above the other, separated by a thin grey line. Top lane, short: a person on the left, one arrow to a glass ballot box in the middle of the lane, and one arrow straight back to the person. It shows someone simply looking at the box. Bottom lane, long, with three stations from left to right joined by arrows. Station 1: a thumb presses a button on a phone to approve. Station 2: a ballot slip travels inside a small delivery van that is still driving, and next to it stands a glass ballot box that is still EMPTY. Station 3, highlighted in the accent colour: the same glass ballot box, now with the ballot slip lying inside it and a tick mark on the box. The important difference is that the slip is outside the box at station 2 and inside the box at station 3.

Text in the picture, spelled exactly: "Read", "Write", "Approve", "Sent", "In a block". No other text. Placement: "Read" is at the start of the top lane and "Write" at the start of the bottom lane. "Approve", "Sent" and "In a block" are under stations 1, 2 and 3.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-04 · Why fetching from blockchain hurt — the getAllVoters() disaster

- **Save as:** `public/images/track-2/one-refused-read-blank-page.png`
- **Used in:** `content/track-2/module-2/why-fetching-from-blockchain-hurt.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Left: a small laptop. From it, a very long queue of many identical small question slips, each with only a question mark, streams to the right. The queue is so long that it bends once. Middle: a service window in a simple computer tower. One tired clerk stands behind the window. The clerk returns a tall neat stack of grey answer sheets, and holds up one single slip with a red cross on it. Right: a waste bin into which the entire stack of grey answer sheets is falling, together with the one red slip. Far right: a phone with a completely empty white screen. A thin arrow goes from the clerk to the bin and another thin arrow from the bin to the phone. The queue of slips is in the accent colour. Red is used only for the one refused slip.

Text in the picture, spelled exactly: "1,001 questions", "Node", "One refused", "Blank page". No other text. Each label stands directly under the thing it names, in the order given above.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-05 · The hidden limits of eth_getLogs

- **Save as:** `public/images/track-2/short-search-or-whole-chain.png`
- **Used in:** `content/track-2/module-2/eth-getlogs-limits.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A newspaper archive. Along the back wall runs one very long shelf across the full width of the picture, filled with many identical small grey blocks standing side by side like bound newspapers. Two visitors stand in front of two counters. Left counter: a short bracket above the shelf covers only about five blocks, in the accent colour. The archivist hands the visitor a small neat bundle, with a green tick beside it. Right counter: the visitor asks for everything, shown by a huge thin bracket above the shelf that covers the whole shelf from end to end. The archivist behind this counter holds up a flat hand, meaning no, with a red cross beside it, and no bundle is handed over. Both visitors and both archivists are simple and faceless.

Text in the picture, spelled exactly: "A few blocks", "Every block", "Allowed", "Refused". No other text. Placement: "A few blocks" is at the short bracket and "Every block" at the long bracket. "Allowed" is at the left counter and "Refused" at the right counter.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-06 · Event-driven data loading — the correct pattern

- **Save as:** `public/images/track-2/catch-up-then-listen.png`
- **Used in:** `content/track-2/module-2/event-driven-data-loading.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: In the centre, the largest object: an open notebook with a tidy list of short grey lines on it, outlined in the accent colour. On the left: a shelf with a row of small identical cards that have a megaphone icon on them. One thick arrow goes from the whole shelf to the notebook. On the right: an old-fashioned radio with a small antenna and two curved sound lines. One new card with the same megaphone icon comes out of the radio, and a thin arrow carries it to the bottom line of the notebook, where one fresh line is drawn in the accent colour. Both arrows point to the notebook. A faceless person sits beside the radio with headphones on, relaxed, not calling anyone.

Text in the picture, spelled exactly: "Catch up once", "Then listen", "Old events", "New event", "Your tally". No other text. Placement: "Catch up once" is above the left arrow and "Then listen" above the right arrow. "Old events" is under the shelf, "New event" at the card from the radio, "Your tally" under the notebook.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-08 · The day I realized the frontend is not enough

- **Save as:** `public/images/track-2/key-in-browser-or-on-server.png`
- **Used in:** `content/track-2/module-3/the-day-i-realized-frontend-is-not-enough.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split by a thin vertical grey line. Left half: one web page sheet at the top with a red key taped onto it. Three arrows go down from the sheet to three separate laptops owned by three faceless visitors. Every laptop screen shows a copy of the same page with the same red key on it. One visitor points at the key. Right half: a hotel reception desk with a faceless receptionist behind it. On the wall behind the receptionist, out of reach, hangs one single key on a hook, in the accent colour. Two faceless visitors stand in front of the desk and hand over a blank request slip. No key is on the visitors' side.

Text in the picture, spelled exactly: "In the browser", "On your server", "Everyone gets it", "It stays here". No other text. Placement: "In the browser" is the heading of the left half, "On your server" the heading of the right half. "Everyone gets it" is under the three laptops. "It stays here" is next to the key on the hook.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-09 · Building the Express proxy layer for IPFS uploads

- **Save as:** `public/images/track-2/upload-desk-three-checks.png`
- **Used in:** `content/track-2/module-3/building-the-express-proxy-layer.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Far left: a laptop with a photo on its screen. An arrow carries the photo to the right. In the middle: one long reception desk inside a rounded frame, with three small turnstiles standing in a row, one after the other. Above turnstile 1 is a name-badge icon, above turnstile 2 a stopwatch icon, above turnstile 3 a small picture-frame icon with a ruler. The photo passes through all three from left to right. At the first turnstile, one unwanted grey box is turned away downwards with a short red arrow. After the third turnstile, still inside the frame, hangs a key in the accent colour. From there one arrow leaves the frame, carrying the photo and the key icon, and reaches a group of three storage boxes on the far right, linked to each other by thin lines. The key is never shown on the laptop side.

Text in the picture, spelled exactly: "Who are you?", "Too often?", "Small image?", "Your server", "File storage". No other text. Placement: The three questions are under turnstiles 1, 2 and 3 in this order. "Your server" is on the frame. "File storage" is under the boxes on the far right. The laptop has no label.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-10 · Why we added Redis — IPFS was too slow

- **Save as:** `public/images/track-2/long-trip-or-sticky-note.png`
- **Used in:** `content/track-2/module-4/why-we-added-redis.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two horizontal lanes, one above the other. Top lane: a faceless person at a desk on the left sends a messenger on a long winding dotted trip to the right, past three separate library buildings, asking at each one. The last library on the far right hands over a book. A long arrow returns to the desk. A clock with a large filled slice is above the trip. Bottom lane: the same desk on the left, and a second faceless person sitting at it. On the desk, right next to the phone, is one sticky note in the accent colour with three short grey lines on it. A very short arrow goes from the note to the person. A clock with only a tiny filled slice is above it. The right side of the bottom lane stays empty on purpose, to show that no trip is needed.

Text in the picture, spelled exactly: "First visitor", "Everyone after", "Long search", "Saved copy". No other text. Placement: "First visitor" is at the start of the top lane and "Everyone after" at the start of the bottom lane. "Long search" is at the dotted trip and "Saved copy" at the sticky note.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-11 · Setting up Redis caching in Next.js

- **Save as:** `public/images/track-2/shortcut-closed-long-road.png`
- **Used in:** `content/track-2/module-4/how-to-set-up-redis-with-nextjs.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A simple map seen from above, with a start on the left and a finish on the right. Left: a small car at the start. Right: a flag on a document, the finish. Two roads join the start and the finish. The first road is short and straight and passes a small drawer cabinet in the middle. This road is closed: a red and white barrier stands across it, right before the cabinet. The second road is long and curves down and around, and passes a group of three linked storage boxes at the bottom. The car is driving on this long road, and the whole long road is drawn in the accent colour with small arrowheads that lead all the way to the finish. The finish has a green tick.

Text in the picture, spelled exactly: "Shortcut: Redis", "Long road: IPFS", "Closed", "Still arrives". No other text. Placement: "Shortcut: Redis" is at the straight road, "Long road: IPFS" at the curved road, "Closed" on the barrier, "Still arrives" at the finish.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-12 · Cache invalidation in Web3 — when does truth change?

- **Save as:** `public/images/track-2/two-kinds-of-sticky-note.png`
- **Used in:** `content/track-2/module-4/cache-invalidation-in-web3.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two equal halves by a thin vertical grey line. Left half: a sticky note with a simple photo icon and a fingerprint icon on it, neatly pinned to a wall. It looks calm and permanent. Right half: a sticky note with a ballot box icon on it. Above this note a new ballot slip is just arriving, in the accent colour, with a short arrow that points down at the note. A hand is peeling the note off the wall, and a waste bin stands directly below it. Beside it is a small stopwatch. The right half is the important one.

Text in the picture, spelled exactly: "Never changes", "Can change anytime", "Keep it", "New vote arrives", "Throw it away". No other text. Placement: "Never changes" is the heading of the left half and "Can change anytime" the heading of the right half. "Keep it" is under the pinned note. "New vote arrives" is beside the arriving ballot slip. "Throw it away" is at the bin.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-13 · Why blockchain needs indexers — the sort/filter problem

- **Save as:** `public/images/track-2/wall-of-lockers-and-notebook.png`
- **Used in:** `content/track-2/module-5/why-blockchain-needs-indexers.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Left two thirds: a huge wall of identical grey lockers in a regular grid, at least six columns and four rows. The lockers have no numbers and no writing. Exactly one locker is open, and a few ballot slips can be seen inside. All others are closed. In front of the wall, a faceless person stands lost, with a question mark above them. Right third: another faceless person sits at a small table beside the wall with a large open notebook, outlined in the accent colour. On the notebook page is a ranked list made of three horizontal bars, the longest at the top and the shortest at the bottom. A thin dotted arrow goes from the open locker to the notebook: the change is being written down. A visitor with a phone stands at the table, and one short arrow goes from the notebook to the phone.

Text in the picture, spelled exactly: "Contract", "Open every locker?", "Indexer", "Top 10". No other text. Placement: "Contract" is above the wall of lockers. "Open every locker?" is beside the person with the question mark. "Indexer" is above the table. "Top 10" is at the top of the notebook page.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-14 · How The Graph works internally

- **Save as:** `public/images/track-2/event-becomes-a-row.png`
- **Used in:** `content/track-2/module-5/how-the-graph-works.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right, four stations on one line. Station 1: a square block with a small megaphone on it. A card with a ballot slip icon comes out of it. Station 2, the largest and the most important one, outlined in the accent colour: a faceless clerk at a desk receives the card and looks at a small instruction sheet that stands on the desk. Station 3: a table with three rows and two columns. The first column has three simple head-and-shoulders icons, the second column has three horizontal bars of different lengths. The middle bar has just grown by one small piece, with a small plus sign beside it. Station 4: a phone that shows the same three bars, sorted from longest to shortest. One arrow points right from station 1 to station 2, and one from station 2 to station 3. Between station 3 and station 4 are two thin arrows: one points left for the question, one points right for the answer.

Text in the picture, spelled exactly: "Event", "Your handler", "One row changes", "Your app asks". No other text. Placement: The labels stand under stations 1 to 4 in this order.

Size: 1600 x 900 px, 16:9, PNG.
```

## T2-15 · Writing and deploying your first subgraph

- **Save as:** `public/images/track-2/start-at-your-block.png`
- **Used in:** `content/track-2/module-5/writing-your-first-subgraph.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, teal, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: One long straight road made of many small square blocks runs from the far left to the far right. About three quarters of the way to the right, a small flag in the accent colour is planted on one block, and on the same block stands a sheet of paper with a padlock, the contract. All blocks to the left of the flag are empty and pale grey. The blocks to the right of the flag have a small megaphone icon on them. Two faceless walkers with notebooks: the first walker is at the far left end of the road, tired, at the very beginning, with a long grey dotted line ahead through all the empty blocks. The second walker stands right at the flag, fresh, and walks to the right, with an arrow in the accent colour along the blocks with megaphones.

Text in the picture, spelled exactly: "Block 0", "Nothing here yet", "Your contract", "Start here". No other text. Placement: "Block 0" is under the first walker at the far left. "Nothing here yet" is over the empty grey blocks. "Your contract" is above the contract sheet. "Start here" is under the flag.

Size: 1600 x 900 px, 16:9, PNG.
```

---

# Track 3: System Design

## T3-01 · Actor modeling — who does what

- **Save as:** `public/images/track-3/stolen-key-damage-by-role.png`
- **Used in:** `content/track-3/module-1/actor-modeling.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Five faceless figures stand in one row from left to right, with equal space between them. Figure 1 holds a small factory, figure 2 a delivery van, figure 3 a pharmacy cross sign, figure 4 a clipboard with a badge, figure 5 a medicine box and a phone. Below figures 1 to 4 lies one key each. Around each of these keys is a flat circle that shows how much damage the key can do if it is stolen. The circles under figure 2 and figure 3 are small and grey. The circle under figure 1 is large and grey. The circle under figure 4 is the largest by far and is outlined in the accent colour. Below figure 5 there is no key and no circle, only an empty place. The pharmacy cross is navy, not red and not green.

Text in the picture, spelled exactly: "Manufacturer", "Distributor", "Pharmacy", "Regulator", "Patient", "No key". No other text. Placement: The five role names stand above figures 1 to 5 in this order. "No key" is in the empty place under figure 5.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-02 · Blockchain is NOT your database — hybrid design rules

- **Save as:** `public/images/track-3/check-it-or-believe-it.png`
- **Used in:** `content/track-3/module-1/blockchain-is-not-your-database.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split by one bold dashed vertical line in the middle, drawn in the accent colour. Left side: a large open ledger book that stands on a stone base. On its page is one stamped fingerprint. In front of it, a faceless person holds a document with the same fingerprint on it and compares the two. A short double-headed line joins the two fingerprints, with a tick mark on it. Right side: an ordinary filing cabinet with one open drawer. A folder with a blank name tag sticks out of it. A second faceless person looks at the folder and shrugs with empty hands, because there is nothing to compare it with. No arrow crosses the dashed line. For success, this picture uses a tick mark in dark navy, not the colour green.

Text in the picture, spelled exactly: "You can check", "You must believe", "Fingerprint", "Filename". No other text. Placement: "You can check" is the heading of the left side and "You must believe" the heading of the right side. "Fingerprint" is under the ledger. "Filename" is under the open drawer.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-03 · What goes on-chain vs off-chain

- **Save as:** `public/images/track-3/small-proof-on-chain.png`
- **Used in:** `content/track-3/module-1/onchain-boundaries.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: In the centre stands a faceless person at a sorting table. Left of the table: a small, solid stone tablet standing on a chain link, outlined in the accent colour. Three small cards move to it from the table along a short arrow that points left. The three cards have these icons: a fingerprint, a head-and-shoulders figure with a key, and a clock. Right of the table: a large ordinary drawer cabinet. Three other cards move to it along an arrow that points right. These three cards have these icons: a text label, a ruler for size, and a profile picture. The cabinet is clearly much bigger than the tablet.

Text in the picture, spelled exactly: "On-chain", "Database", "Hash", "Owner", "Time", "Filename". No other text. Placement: "On-chain" is under the tablet and "Database" under the cabinet. "Hash", "Owner" and "Time" are beside the fingerprint card, the key card and the clock card. "Filename" is beside the text label card. The other two cards on the right have no words.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-04 · How data moves through hybrid systems

- **Save as:** `public/images/track-3/permanent-step-comes-late.png`
- **Used in:** `content/track-3/module-2/how-data-moves-through-systems.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Six stations on one horizontal line, read from left to right, joined by five arrows that all point right. Station 1: a laptop with a photo. Station 2: a computer tower, with a small copy of the photo fixed above it by a push pin. Station 3: a hand signing with a pen. Station 4, the largest and the only one in the accent colour: a square block with a closed padlock, sitting on a chain link. Station 5: a faceless clerk with a notebook. Station 6: a phone that shows a feed with the photo at the top. Under stations 1 to 3 runs one long thin curved arrow back to the left, to show that these steps can be repeated. No arrow leads back from station 4.

Text in the picture, spelled exactly: "Browser", "Server", "Wallet", "Blockchain", "Indexer", "Feed". No other text. Placement: The labels stand above stations 1 to 6 in this order.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-05 · Event-driven architecture in Web3

- **Save as:** `public/images/track-3/announce-once-many-listeners.png`
- **Used in:** `content/track-3/module-2/event-driven-architecture.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A train station platform. Left: an announcer booth with a large megaphone in the accent colour. On the booth is a sheet of paper with a padlock, which stands for a contract. Middle: one long notice board on posts with a row of five identical small cards pinned to it in order, each card with a heart icon. A short arrow leads from the megaphone to the last card, which has just been added. Right: two separate faceless listeners, standing apart from each other. The first listener moves beads on a counting frame. The second listener has just woken up on a bench with a small bell beside it, and a bookmark ribbon is pinned to the third card on the board, where this listener will continue. Two thin arrows go from the notice board, one to each listener. No arrow goes from a listener back to the booth.

Text in the picture, spelled exactly: "Contract", "Events stay here", "Like count", "Alerts". No other text. Placement: "Contract" is under the booth. "Events stay here" is above the notice board. "Like count" is under the first listener and "Alerts" under the second listener.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-06 · How Uniswap actually works — AMM system design

- **Save as:** `public/images/track-3/arbitrage-fixes-the-price.png`
- **Used in:** `content/track-3/module-2/how-uniswap-actually-works.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Left: a large round pot with two piles of coins in it, side by side. The coins in the left pile have a small plain triangle on them, the coins in the right pile have a small plain circle. A price tag hangs on the pot. Right: a market stall with an awning and its own price tag. The stall's price tag hangs higher than the pot's tag, to show a higher price. In the middle, between the two, a faceless trader walks from the pot to the stall and carries a few triangle coins. An upper arrow, in the accent colour, goes from the pot past the trader to the stall, following the triangle coins. A lower thin grey arrow goes from the stall back to the pot and carries circle coins. No real coin logos.

Text in the picture, spelled exactly: "Pool", "1,653 USDC", "Outside market", "1,980 USDC", "Buy here", "Sell here". No other text. Placement: "Pool" is under the pot and "1,653 USDC" on its price tag. "Outside market" is under the stall and "1,980 USDC" on its price tag. "Buy here" is at the pot end of the upper arrow and "Sell here" at the stall end.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-07 · Why direct RPC queries die at scale

- **Save as:** `public/images/track-3/downloading-everything-to-show-ten.png`
- **Used in:** `content/track-3/module-3/why-direct-rpc-dies.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two lanes, one above the other. Top lane: a huge truck, loaded with a gigantic heap of identical grey post cards, drives to the right along a thick road. On the right, a small phone shows only three visible cards, and a red warning triangle stands beside the phone, because the truck is far bigger than the phone. Bottom lane: on the left, a tidy drawer cabinet with one drawer open. A small bicycle courier carries one thin packet with a few cards to the right along a thin road in the accent colour. On the right, the same small phone with the same three visible cards, and a tick mark beside it. For success, this picture uses a tick mark in dark navy, not the colour green.

Text in the picture, spelled exactly: "Every post ever", "One page", "Same screen". No other text. Placement: "Every post ever" is above the truck. "One page" is above the bicycle courier. "Same screen" stands between the two phones on the right.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-08 · Why Redis exists in Web3 systems

- **Save as:** `public/images/track-3/miss-storm.png`
- **Used in:** `content/track-3/module-3/why-redis-exists.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two halves by a thin vertical grey line. Both halves show the same shop window on their right side, with one faceless clerk, and a group of six identical faceless people coming from the left. Left half: all six people rush to the window at the same moment, with arrows that all hit the window together. The window frame is cracked and outlined in red. Right half: only one person walks to the window, with one arrow in the accent colour. The other five sit calmly on a long bench and wait. In front of the bench is an empty pin board, and a thin dotted arrow goes from the one person to this board, where the answer will be pinned for everyone.

Text in the picture, spelled exactly: "Everyone asks", "One asks", "The rest wait", "The source". No other text. Placement: "Everyone asks" is the heading of the left half and "One asks" the heading of the right half. "The rest wait" is under the bench. "The source" appears twice, once under each shop window.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-09 · Why The Graph exists — indexing deep dive

- **Save as:** `public/images/track-3/indexer-is-always-behind.png`
- **Used in:** `content/track-3/module-3/why-the-graph-exists.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: One long horizontal chain of identical square blocks runs across the picture, from left to right. At the far right end of the chain is the newest block, with a small flag on it. About two thirds along the chain stands a faceless clerk with a notebook, outlined in the accent colour, writing down the block in front of them. Between the clerk and the newest block are five blocks that the clerk has not reached yet. These five blocks are drawn with dashed outlines, and a wide bracket stands above them. Below the clerk, an arrow points down to a phone that shows a completely normal, tidy feed with three cards. Nothing on the phone looks broken, and there is no warning sign on it.

Text in the picture, spelled exactly: "Newest block", "Indexer is here", "Not read yet", "Looks normal". No other text. Placement: "Newest block" is at the flag. "Indexer is here" is above the clerk. "Not read yet" is on the bracket. "Looks normal" is beside the phone.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-10 · Why backends exist in Web3 — API gateway design

- **Save as:** `public/images/track-3/receptionist-cannot-open-vault.png`
- **Used in:** `content/track-3/module-4/why-backends-exist-in-web3.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The entrance hall of a small bank, read from left to right. Left: two faceless visitors stand in a line, and the one in front holds a small key. Middle: a reception desk with a faceless receptionist, who hands a leaflet to the first visitor with one hand and shows an empty open palm with the other. Right: a large round vault door, set in a thick wall, outlined in the accent colour. The vault door has its own lock with its own keyhole. A thin dotted arrow runs from the first visitor's key, over the desk, directly to the keyhole of the vault. No arrow goes from the receptionist to the vault.

Text in the picture, spelled exactly: "Your server", "The contract", "Helps you", "Has no key", "Own lock". No other text. Placement: "Your server" is on the desk and "The contract" above the vault door. "Helps you" is beside the leaflet, "Has no key" beside the receptionist's open palm, "Own lock" beside the keyhole.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-11 · Rate limiting and abuse prevention

- **Save as:** `public/images/track-3/many-requests-one-moment.png`
- **Used in:** `content/track-3/module-4/rate-limiting-and-abuse.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two halves by a thin vertical grey line. Left half: a counter with a faceless clerk. A closed notebook with an unused pen lies behind the clerk's back. Five identical copies of the same faceless person, all wearing the same cap, stand side by side at the counter at the same moment. The clerk hands a coin with a red outline to every one of the five. Right half: the same counter, but the notebook lies open between the clerk and the people, and a pen is writing one line in the accent colour. The same five copies now stand in single file behind a turnstile. Only the first one is past the turnstile and receives one coin. The others are stopped behind it.

Text in the picture, spelled exactly: "Pay, then write", "Write, then pay", "Paid five times", "Paid once". No other text. Placement: "Pay, then write" is the heading of the left half and "Write, then pay" the heading of the right half. "Paid five times" is under the coins on the left. "Paid once" is under the single coin on the right.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-12 · ChainElect autopsy — gas limits and storage bottlenecks

- **Save as:** `public/images/track-3/only-small-facts-fit.png`
- **Used in:** `content/track-3/module-5/chainelect-autopsy.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two halves by a thin vertical grey line. Both halves show the same open box of exactly the same size in the lower centre, with thick stiff walls that cannot stretch. Left half: a faceless person tries to push a big pile into the box: photos, long text sheets, a stack of name cards. The pile is much larger than the box. The lid can't close, and several sheets fall out on the sides. A red cross is above the box. Right half: the same person calmly drops three tiny cards into the same box. The three cards have only these icons: a tick in a square, a ballot slip, and a counter wheel. The three cards are in the accent colour. The lid closes easily, and a tick mark is above the box. Next to the box on the right half stands an ordinary filing cabinet that holds the photos and text sheets. For success, this picture uses a tick mark in dark navy, not the colour green.

Text in the picture, spelled exactly: "Too much data", "Only what matters", "Same size limit", "Somewhere else". No other text. Placement: "Too much data" is the heading of the left half and "Only what matters" the heading of the right half. "Same size limit" is in the middle at the bottom, between the two boxes. "Somewhere else" is on the filing cabinet.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-13 · Socio3 autopsy — what V2 fixed, and what it got wrong

- **Save as:** `public/images/track-3/one-long-line-or-too-many-parts.png`
- **Used in:** `content/track-3/module-5/socio3-autopsy.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two halves by a thin vertical grey line. Neither half looks perfect. Left half: one phone on the left and one square block with a padlock on the right, joined by one single thin line. A very long crowd of small grey post cards is squeezed onto this one line, far too many for it, and the line sags under the weight. A small hourglass stands beside the phone. Right half: the same phone, surrounded by seven boxes of similar size, placed without a clear order: a block with a padlock, a notebook, a drawer cabinet, a computer tower, a pin board, a badge, and a fuel pump. Many thin grey arrows join the boxes, and several of them cross each other, like a tangle. Four of the boxes, the block, the notebook, the drawer cabinet and the pin board, each hold a copy of exactly the same small post card, drawn in the accent colour, so that the eye finds the same card four times. A faceless person stands in front of this half and scratches their head.

Text in the picture, spelled exactly: "V1", "V2", "One overloaded line", "Too many parts", "Which copy is right?". No other text. Placement: "V1" is the heading of the left half and "V2" the heading of the right half. "One overloaded line" is under the sagging line. "Too many parts" is under the seven boxes. "Which copy is right?" is beside the person on the right. The seven boxes have no labels.

Size: 1600 x 900 px, 16:9, PNG.
```

## T3-14 · ChainCure autopsy — role permissions and trust boundaries

- **Save as:** `public/images/track-3/quick-pause-slow-destroy.png`
- **Used in:** `content/track-3/module-5/chaincure-autopsy.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, green, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two lanes, one above the other. In each lane, the same medicine box is on the right. Top lane: one faceless person on the left holds one key. A short straight arrow goes to a large round pause button in the middle. A second short arrow goes to the medicine box, which has a simple pause sign of two bars on it and a small clock beside it. Bottom lane: three faceless people stand on the left, each with their own key. Two of them hold their key up, in the accent colour. The third person's key is down and grey. The arrows from the two raised keys meet at one big heavy stamp in the middle that has two keyholes. One arrow goes from the stamp to the medicine box, which has a red cross stamped on it.

Text in the picture, spelled exactly: "One key", "Pause 24 hours", "Two of three", "Condemn for good". No other text. Placement: "One key" is at the single person and "Pause 24 hours" at the pause button. "Two of three" is at the group of three people and "Condemn for good" at the stamp.

Size: 1600 x 900 px, 16:9, PNG.
```

---

# Track 4: Web3 UX

## T4-01 · Why MetaMask confused everyone

- **Save as:** `public/images/track-4/works-on-your-laptop-only.png`
- **Used in:** `content/track-4/module-1/why-metamask-confusion.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Left: an open laptop. Its browser window shows one large rounded button. In the top bar of the browser, a small puzzle piece sits firmly in a matching slot, in the accent colour. A short arrow goes from the puzzle piece to the button. A green tick is above the laptop. A faceless developer sits behind it, relaxed. Right: a phone, held by another faceless person. The phone's browser shows the same button, but grey. In the top bar there is an empty slot in the shape of the same puzzle piece, drawn with a dashed grey outline. No arrow reaches the button. The person's finger taps the button, and nothing happens. A question mark is above this person.

Text in the picture, spelled exactly: "Your laptop", "Their phone", "Wallet extension", "Nothing there", "Connect". No other text. Placement: "Connect" is written on both buttons, so it appears twice. "Your laptop" is under the laptop and "Their phone" under the phone. "Wallet extension" points to the puzzle piece, and "Nothing there" to the empty slot.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-02 · Why seed phrases fail real users

- **Save as:** `public/images/track-4/vault-door-empty-box.png`
- **Used in:** `content/track-4/module-1/why-seed-phrases-fail.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Left: a small faceless visitor with a phone in one hand stands and looks up. Centre: an enormous, heavy, round bank vault door, almost as tall as the picture, in navy outlines, with thick bolts and a big wheel. Pinned on the vault door is a sheet of paper with twelve short grey strokes in two columns, outlined in the accent colour. The strokes are only lines, not words. Right, behind the vault door, where the wall is cut open so that we can see inside: one tiny open cardboard box on the floor. The box is completely empty. There is a lot of empty floor around it. The contrast between the giant door and the tiny empty box is the point of the picture.

Text in the picture, spelled exactly: "Day one", "Save 12 words", "Nothing inside yet". No other text. Placement: "Day one" is above the visitor. "Save 12 words" is above the sheet on the door. "Nothing inside yet" is above the empty box.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-03 · Why Web3 mobile onboarding sucks

- **Save as:** `public/images/track-4/approval-has-nowhere-to-land.png`
- **Used in:** `content/track-4/module-1/why-web3-mobile-onboarding-sucks.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two phones stand side by side with a wide gap between them. Left phone: it shows a web page with a loading circle, and the whole phone is drawn in pale grey with a small moon above it, to show that the page is paused. Right phone: it shows a wallet icon and a large tick button that a finger has just pressed. Between the phones are two arrows. The upper arrow goes from the left phone to the right phone, solid, in navy. The lower arrow starts at the right phone, carries a small envelope with a tick on it, in the accent colour, and goes to the left. In the middle of the gap the lower arrow is broken, with a red cross at the break. The envelope falls down at the broken place and never reaches the left phone.

Text in the picture, spelled exactly: "Your page", "Wallet app", "Please approve", "Approved", "Page is asleep". No other text. Placement: "Your page" is under the left phone and "Wallet app" under the right phone. "Please approve" is above the upper arrow. "Approved" is at the envelope on the lower arrow. "Page is asleep" is above the left phone, beside the moon.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-04 · Why network switching screws up UX

- **Save as:** `public/images/track-4/same-address-empty-lot.png`
- **Used in:** `content/track-4/module-1/why-network-switching-pain.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two small streets side by side, separated by a wide empty gap. Left street: a row of three simple houses. The middle one is a small open shop with an awning, in the accent colour, with a sheet of paper and a padlock in its window. Right street: the same row, with houses on the left and right side, but in the middle there is only an empty lot with a little grass. In front of the shop on the left and in front of the empty lot on the right stands exactly the same kind of mailbox, with the same address on it. On the right street, a faceless person has put a letter into the mailbox in front of the empty lot and walks away satisfied, holding a receipt. The left street has no people.

Text in the picture, spelled exactly: "Arbitrum", "Optimism", "0xAbc", "Your contract", "No code here", "Confirmed". No other text. Placement: "Arbitrum" is under the left street and "Optimism" under the right street. "0xAbc" is written on both mailboxes, so it appears twice. "Your contract" is above the shop. "No code here" is above the empty lot. "Confirmed" is on the receipt in the person's hand.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-05 · Why Privy exists

- **Save as:** `public/images/track-4/heavy-safe-or-room-safe.png`
- **Used in:** `content/track-4/module-2/why-privy-exists.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two halves by a thin vertical grey line. Left half: a faceless traveller walks to the right through an airport hall and drags a big, heavy steel safe behind them on a rope, leaning forward with the effort. Right half: a simple hotel room with a bed and an open cupboard. Inside the cupboard is a small safe with a keypad, outlined in the accent colour. The same traveller stands in front of it, relaxed, with only a light bag, and presses one key on the keypad.

Text in the picture, spelled exactly: "Bring your own", "Already in the room", "MetaMask", "Embedded wallet". No other text. Placement: "Bring your own" is the heading of the left half and "Already in the room" the heading of the right half. "MetaMask" is under the heavy safe and "Embedded wallet" under the small safe. Don't draw any logo.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-06 · What Privy actually does

- **Save as:** `public/images/track-4/two-shares-one-sealed-room.png`
- **Used in:** `content/track-4/module-1/what-privy-does.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Left: two separate small square tiles, one above the other, with clear distance between them. Each tile is covered with random dots, so that no part of a key can be recognised on it. Beside the upper tile is a small closed padlock, beside the lower tile a login badge with a head-and-shoulders icon. One arrow goes from each tile to the right. Centre: a thick-walled room without windows, drawn as a solid box with a small slot on its left wall and a small slot on its right wall. The wall is cut open in one place so that we see inside: there, one complete key in the accent colour, drawn with a dashed outline to show that it exists only for a moment. Right: one arrow leaves the right slot and carries a sheet of paper with a signature squiggle to a laptop on the far right. No key and no tile is on the right side of the room.

Text in the picture, spelled exactly: "Enclave share", "Auth share", "Sealed computer", "Only a signature", "Your app". No other text. Placement: "Enclave share" is beside the upper tile and "Auth share" beside the lower tile. "Sealed computer" is above the room. "Only a signature" is above the arrow on the right. "Your app" is under the laptop.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-07 · EOA creation mechanics

- **Save as:** `public/images/track-4/address-is-calculated.png`
- **Used in:** `content/track-4/module-2/eoa-creation-flow.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. In the left two thirds, inside one rounded frame, four things stand in a row, joined by three arrows that point right. First: two dice. Second: a solid key with a small closed padlock above it. Third: the same key shape drawn only as a thin outline, with a small open eye above it, because this one may be seen by everyone. Fourth: a mailbox in the accent colour. Above the frame, a Wi-Fi symbol is crossed out with a navy line. In the right third, clearly separated from the frame by a wide empty space and with NO arrow between them: a chain of three blank square blocks. A small magnifying glass hovers over one block and shows nothing inside.

Text in the picture, spelled exactly: "Random number", "Private key", "Public key", "Address", "Knows nothing yet". No other text. Placement: The first four labels stand under the four things in the frame, in this order. "Knows nothing yet" is under the chain of blocks on the right.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-08 · Social login OAuth integration

- **Save as:** `public/images/track-4/name-tag-or-signed-pass.png`
- **Used in:** `content/track-4/module-2/social-login-integration.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: An entrance with a security desk on the right side of the picture. Behind the desk stands a faceless guard with a magnifying glass. From the left, two visitors come towards the desk, one above the other in two lanes. Upper lane: a faceless visitor with a hood wears a handwritten paper name tag and points at it. A red barrier is closed in front of this visitor. Lower lane: another faceless visitor hands over a pass with a round wax seal on it, in the accent colour. The guard looks at the seal through the magnifying glass. The barrier in this lane is open, and a green tick is above it.

Text in the picture, spelled exactly: "Only a name", "Signed token", "Refused", "Accepted", "Your server". No other text. Placement: "Only a name" is above the upper visitor. "Signed token" is at the pass with the seal. "Refused" is at the closed barrier and "Accepted" at the open barrier. "Your server" is on the desk.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-09 · Why EOAs are limiting

- **Save as:** `public/images/track-4/three-limits-of-one-key.png`
- **Used in:** `content/track-4/module-3/why-eoas-are-limiting.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Three equal panels side by side, separated by wide empty space, with no frames. Panel 1: a small car with a fuel gauge above it, and the needle points to empty. A faceless friend stands next to the car and offers a coin, but the fuel cap of the car has a small padlock on it, so the friend can't pay. Panel 2: a narrow one-person turnstile. One envelope is passing through, and a second envelope has to wait behind it. A thin dotted line joins the two envelopes, to show that they belong together. Panel 3: a key and a small house that are one single piece: the key's handle grows directly out of the house wall, so they can't be separated. The joint between the key and the house is in the accent colour.

Text in the picture, spelled exactly: "Sender pays", "One call each time", "Key is the account". No other text. Placement: The labels stand under panels 1, 2 and 3 in this order.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-10 · Smart Accounts & Socio3 V2

- **Save as:** `public/images/track-4/new-card-same-room.png`
- **Used in:** `content/track-4/module-3/smart-accounts-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Left: an old key card in grey with a red diagonal line through it. Below it, a new key card in the accent colour. Middle: a hotel desk with a rule book lying open on it, and a faceless clerk behind it. Right, the largest object: a hotel room with its door open. Inside are a suitcase, a stack of plain coins and a framed picture on the wall. An arrow in the accent colour goes from the new card, past the desk, to the lock of the open door. A thin grey dotted arrow goes from the old crossed-out card towards the door and stops at the desk, with a small red cross at its end.

Text in the picture, spelled exactly: "Old key", "New key", "Your rules", "Same account". No other text. Placement: "Old key" is at the crossed-out card and "New key" at the new card. "Your rules" is on the rule book. "Same account" is above the hotel room.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-11 · ERC-4337 explained

- **Save as:** `public/images/track-4/four-roles-one-delivery.png`
- **Used in:** `content/track-4/module-3/erc-4337-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A delivery story, read from left to right, with four places on one line. Place 1, far left: a faceless person signs an order form with a pen. Arrow to the right. Place 2: a courier with a delivery bike who holds the form. Arrow to the right. Place 3, the largest, outlined in the accent colour: a front desk with a faceless clerk, who looks at the signature on the form through a magnifying glass. Arrow to the right. Place 4, far right: a safe-like box with two small arms that puts a letter into a mailbox. Above the front desk stands a faceless sponsor with a coin jar. One short arrow with a coin goes down from the jar to the desk. A second thin curved arrow with a coin goes back from the desk to the courier, so that the courier is paid back.

Text in the picture, spelled exactly: "Signed form", "Bundler", "EntryPoint", "Smart account", "Paymaster". No other text. Placement: "Signed form" is under place 1, "Bundler" under the courier, "EntryPoint" under the front desk, "Smart account" under place 4, "Paymaster" above the sponsor with the jar.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-12 · UserOperations field anatomy

- **Save as:** `public/images/track-4/order-form-four-questions.png`
- **Used in:** `content/track-4/module-4/useroperations-anatomy.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: One large sheet of paper, an order form, stands upright in the centre and fills most of the height of the picture. It has four sections, one below the other, divided by thin grey lines. Each section has one icon on the left. Section 1: a head-and-shoulders icon next to an envelope. Section 2: a small house with a plus sign. Section 3: a fuel gauge. Section 4: a coin. At the bottom of the sheet, separated by a thicker line, is the signature area with a handwritten squiggle and a round seal, both in the accent colour. On the right side of the sheet, a tall bracket in the accent colour runs from the top of section 1 to the bottom of section 4, and a thin line joins it to the seal. It shows that the signature covers all four sections. The left and right margins of the picture stay empty.

Text in the picture, spelled exactly: "Who and what?", "New account?", "How much gas?", "Who pays?", "Signature covers all". No other text. Placement: The four questions stand beside the icons of sections 1 to 4 in this order. "Signature covers all" is beside the seal.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-13 · How bundlers work

- **Save as:** `public/images/track-4/trip-arrived-parcel-refused.png`
- **Used in:** `content/track-4/module-4/how-bundlers-work.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Left and centre: one large delivery van that has arrived and is parked. A green tick is above the van. Behind it, on the left, a short road with a dotted line shows the trip that it made. Right: a row of three front doors side by side, each with one parcel. At door 1 and door 2, a faceless person takes the parcel in, and a small green tick is above each door. Door 3 is closed, and the parcel, drawn in the accent colour, lies outside on the doormat with a red cross above it. One arrow goes from the van to the three doors and splits into three.

Text in the picture, spelled exactly: "One transaction", "It arrived", "Accepted", "This one failed". No other text. Placement: "One transaction" is on the side of the van. "It arrived" is beside the green tick above the van. "Accepted" stands once, above doors 1 and 2. "This one failed" is above door 3.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-14 · What Pimlico actually does

- **Save as:** `public/images/track-4/your-key-their-fuel.png`
- **Used in:** `content/track-4/module-4/what-pimlico-does.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A petrol station, read from left to right. Left: a shop window with one fuel card taped to the inside of the glass, facing the street, so that everybody who walks past can read it. The card is in the accent colour and has a small key icon on it. A faceless stranger in front of the window copies the card onto a notepad. Middle: a fuel pump. A hose goes from the pump to a big truck that belongs to the stranger, and the stranger holds a copy of the same card with the same key icon against the pump. Right: a faceless shop owner at a desk receives a very long paper bill that rolls out of a small printer, falls over the edge of the desk and reaches the floor. The bill has only grey lines and a red outline. An arrow goes from the pump to the bill.

Text in the picture, spelled exactly: "Your key", "Public website", "Their transactions", "Your bill". No other text. Placement: "Your key" is beside the fuel card in the window. "Public website" is above the shop window. "Their transactions" is on the stranger's truck. "Your bill" is above the long paper bill. Don't draw any company logo.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-15 · Gas sponsorship mechanics

- **Save as:** `public/images/track-4/vague-voucher-exact-voucher.png`
- **Used in:** `content/track-4/module-4/gas-sponsorship-mechanics.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: The picture is split into two halves by a thin vertical grey line. Left half: a lunch voucher with a round seal. It has only two filled lines: a head-and-shoulders icon and a calendar icon. Below them is a large empty area with a dashed red outline. From this empty area, three red arrows fan out to three different things: a heart, a pile of coins and a shopping bag, because the voucher can be used for anything. Right half: a voucher of the same size with the same round seal, outlined in the accent colour. It has four filled lines and no empty area: a head-and-shoulders icon, a calendar icon, a heart icon and a ticket-stub icon with one hole punched in it. From it, one single arrow goes to one heart with a green tick.

Text in the picture, spelled exactly: "Too vague", "Exact", "This person", "Today only", "This action", "Used once". No other text. Placement: "Too vague" is the heading of the left half and "Exact" the heading of the right half. The left voucher has the lines "This person" and "Today only". The right voucher has the lines "This person", "Today only", "This action" and "Used once". So "This person" and "Today only" appear twice.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-16 · Progressive onboarding in dApps

- **Save as:** `public/images/track-4/wall-first-or-sign-in-last.png`
- **Used in:** `content/track-4/module-5/progressive-onboarding.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Two horizontal lanes, one above the other. Top lane: a faceless visitor on the left stands directly in front of a high solid brick wall with one small closed door. Behind the wall, the top of an app screen can just be seen. The visitor turns around and walks away, with a small grey arrow pointing left. Bottom lane: the same visitor walks freely from left to right along an open path with four stops. Stop 1: a feed with three photo cards. Stop 2: a sheet of paper and a pencil. Stop 3: a small low gate in the accent colour, standing open, with an envelope icon on it. Stop 4: the finished post with a green tick. There is no wall anywhere in the bottom lane.

Text in the picture, spelled exactly: "Wallet wall", "Browse", "Draft", "Sign in", "Posted". No other text. Placement: "Wallet wall" is on the brick wall in the top lane. "Browse", "Draft", "Sign in" and "Posted" are under stops 1 to 4 in the bottom lane.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-17 · Invisible wallets and term hiding

- **Save as:** `public/images/track-4/like-in-front-of-curtain.png`
- **Used in:** `content/track-4/module-5/invisible-wallets.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: A simple theatre stage seen from the side, read from left to right. Left, in front of the curtain: a faceless person in a seat looks at one large phone that stands on the stage. The phone shows one big heart button in the accent colour and nothing else. Centre: a tall stage curtain, seen from the side as a vertical wavy line. A small door in the curtain stands slightly open. Right, behind the curtain: three things stand in a row: a key, a safe-like box, and a fuel pump. They are drawn in navy and soft grey, quiet and tidy. A thin dotted arrow runs from the heart button through the curtain to the key, and another thin arrow from the key to the safe-like box. A thin arrow goes from the fuel pump to the safe-like box.

Text in the picture, spelled exactly: "What people see", "What really runs", "Like", "Door stays open". No other text. Placement: "What people see" is the heading on the left. "What really runs" is the heading on the right. "Like" is under the heart on the phone. "Door stays open" is beside the small door in the curtain.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-18 · Session keys — clickless interaction

- **Save as:** `public/images/track-4/main-key-and-session-key.png`
- **Used in:** `content/track-4/module-5/session-keys-ux.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Right side: one tall cabinet with four doors, one below the other. The doors have these icons from top to bottom: a heart, a pile of coins, a framed picture, a gear. Left side, upper half: a large, heavy key in navy. From it, four thin grey lines lead to all four doors. Left side, lower half: a small, light key in the accent colour, with a small clock hanging from it on a string. From it, one single thick line in the accent colour leads only to the top door, the one with the heart, and this door is slightly open. A dashed line from the small key towards the door with the coins ends at a small red cross before it reaches the door.

Text in the picture, spelled exactly: "Main key", "Opens everything", "Session key", "Likes only", "One hour". No other text. Placement: "Main key" and "Opens everything" are at the large key. "Session key" and "Likes only" are at the small key. "One hour" is beside the small clock.

Size: 1600 x 900 px, 16:9, PNG.
```

## T4-19 · Consumer Web3 realities

- **Save as:** `public/images/track-4/one-person-many-cups.png`
- **Used in:** `content/track-4/module-5/consumer-web3-realities.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, amber, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: Read from left to right. Left: one single faceless person in a hooded jacket holds many thin strings, like a puppet player. The strings lead to the middle. Middle: a queue of eight identical small puppets, all with the same simple mask and each with one small paper cup. Every cup is filled only to the same low mark, so that each puppet alone looks harmless. Right: one big water tank on legs with a tap. The first puppet fills its cup at the tap. The water in the tank has sunk almost to the bottom. On the pipe between the tank and the tap is a large round valve wheel in the accent colour, which can close the whole tank.

Text in the picture, spelled exactly: "One person", "Each takes little", "Your gas money", "Total limit". No other text. Placement: "One person" is under the person with the strings. "Each takes little" is under the queue of puppets. "Your gas money" is on the tank. "Total limit" is at the valve wheel.

Size: 1600 x 900 px, 16:9, PNG.
```

---

# Track 5: Zero Knowledge

## T5-01 · What zero-knowledge actually means

- **Save as:** `public/images/track-5/zk-cave-two-paths.png`
- **Used in:** `content/track-5/module-1/what-zk-means.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: a map of a cave seen from directly above, like a simple floor plan. The cave is a ring-shaped tunnel drawn as a wide pale grey path with navy edges, filling the middle and right of the picture. There is one single opening, on the left side of the ring. Just inside the opening the tunnel splits in two: the upper half of the ring is labelled "Path A" and the lower half is labelled "Path B". The two halves meet again at the far right of the ring, and exactly there a closed door with a keyhole blocks the tunnel. The door is pink and is labelled "Locked door".
Inside the upper tunnel stands one small faceless figure, labelled "Esha". A pink arrow starts at this figure, goes right along the upper tunnel, passes through the door at the far right, comes back left along the lower tunnel and ends at the cave opening. The door and this arrow are the only pink things in the picture.
Outside the cave, on the far left, stands a second faceless figure, labelled "Manas", facing the opening, with a speech bubble that says "Come out of B!". Manas is outside the rock and cannot see into the tunnels. Do not show any password, key or secret anywhere in the picture.

Text in the picture, spelled exactly: "Path A", "Path B", "Locked door", "Esha", "Manas", "Come out of B!". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-02 · Why privacy matters in on-chain identity

- **Save as:** `public/images/track-5/guessable-hash-vs-salt.png`
- **Used in:** `content/track-5/module-1/identity-privacy-problem.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other, separated by a thin grey line. Each row reads from left to right: a stack of paper cards, a small grinder machine, a fingerprint that comes out of the machine, and on the far right a second fingerprint pinned to a public notice board. In both rows one arrow goes from the stack to the machine and one arrow goes from the machine to the first fingerprint.
Top row, the attack works. The tall stack of paper cards is labelled "Every possible guess". The fingerprint from the machine and the fingerprint on the notice board are exactly the same, with an equals sign between them. Beside them, in red, is an open padlock and the label "Match found".
Bottom row, the attack is stopped. The same stack and the same machine, without a label on the stack. The fingerprint from the machine and the fingerprint on the notice board are clearly different, with a not-equal sign between them and the label "No match" beside them. Below the notice board, away from the attacker, is a closed box with a padlock and one large pink dice drawn on its front, labelled "Secret salt". No arrow goes from this box to the attacker's cards or machine. The dice is the only pink thing in the picture.
Do not write any names, marks or numbers on the cards.

Text in the picture, spelled exactly: "Every possible guess", "Match found", "Secret salt", "No match". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-03 · Your first ZK proof, from start to finish

- **Save as:** `public/images/track-5/first-proof-what-leaves.png`
- **Used in:** `content/track-5/module-1/your-first-zk-proof.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: on the left half, a large open laptop drawn as a big rounded frame, labelled "Your computer". Inside the laptop frame lies a sheet of paper with "3 × 11" written on it and a closed padlock on its corner. The sheet stays completely inside the laptop. No arrow starts from the sheet and crosses the frame.
Out of the right edge of the laptop come two separate small objects, carried by one thick arrow that points right: a sealed pink envelope labelled "Proof", and a plain white card showing "33". The envelope is closed and nothing can be seen inside it. The envelope is the only pink object.
On the right, a friendly faceless figure labelled "Manas" stands at a small desk, holding a magnifying glass over the envelope and the card. Above the desk is a green tick with "OK!" beside it.
The numbers 3 and 11 must appear only inside the laptop, never near Manas.

Text in the picture, spelled exactly: "Your computer", "3 × 11", "Proof", "33", "Manas", "OK!". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-04 · Circom language basics

- **Save as:** `public/images/track-5/circuit-board-two-multiplications.png`
- **Used in:** `content/track-5/module-2/circom-language-basics.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: a simple circuit board seen from above, drawn as one large rounded rectangle with a pale grey fill. Wires are thick navy lines, chips are white rounded squares.
On the left edge, three wires enter the board, one below the other, labelled "a", "b" and "c".
Wires a and b both run into the first chip, in the middle-left, which shows a large multiplication sign ×. One wire leaves this chip to the right. This middle wire is pink, the only pink thing in the picture, and is labelled "ab".
The pink wire ab and the wire c both run into a second chip, in the middle-right, which also shows a large multiplication sign ×. One wire leaves the second chip, reaches the right edge of the board and is labelled "out".
At the ends of wires a and b sits a small closed padlock icon, meaning private. At the ends of wires c and out sits a small open eye icon, meaning public. The middle wire ab has no icon.
Each chip has exactly two wires going in and one wire coming out.

Text in the picture, spelled exactly: "a", "b", "c", "ab", "out". No other text. The multiplication sign × also appears once on each of the two chips.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-05 · Breaking under-constrained ZK circuits

- **Save as:** `public/images/track-5/field-clock-wrap-around.png`
- **Used in:** `content/track-5/module-1/under-constrained-circuits.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: one very large round clock face without hands, in the centre of the picture, drawn as a navy ring with small evenly spaced tick marks and no numbers except the ones named here. At the very top of the ring is a tick labelled "0". A little way clockwise from the top, on the right side, is a tick labelled "5". Exactly one tick to the left of the top, so the last tick before the circle closes, is a tick marked with a red dot and labelled "p − 1".
A short curved arrow starts at 0 and goes one tick anticlockwise to the red dot. The label "One step back" sits beside this arrow.
From 0, going clockwise past 5 and stopping soon after it, a thick pink band is drawn along the ring. It covers only a short part of the circle. It is labelled "Range check". The red dot at p − 1 is clearly outside the pink band, on the other side of 0, and has a small red cross beside it.
The rest of the ring is empty. Nothing else is in the picture.

Text in the picture, spelled exactly: "0", "5", "p − 1", "One step back", "Range check". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-06 · Poseidon hashing vs SHA-256 in ZK circuits

- **Save as:** `public/images/track-5/why-sha256-is-heavy-in-a-circuit.png`
- **Used in:** `content/track-5/module-2/poseidon-vs-sha256.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other, showing what happens to one number inside a circuit.
Top row, labelled "SHA-256" on the far left. One white square tile labelled "One number" enters from the left. It splits into a very wide fan of many thin navy wires, like a cable pulled apart into its strands. Every thin wire runs into its own tiny grey checking box, so the middle and right of the row are crowded with a tall grid of tiny boxes. The label "Every bit checked" sits under the grid.
Bottom row, labelled "Poseidon" on the far left. The same white square tile enters from the left, without a label, but stays one single thick wire. It passes through only three large rounded boxes in a line, then comes out on the right. The wire and the three boxes are pink, the only pink in the picture. The label "Just add and multiply" sits under the three boxes. There is a lot of empty space around this row.
The contrast must be obvious at a glance: the top row is crowded, the bottom row is almost empty. Do not write any constraint counts.

Text in the picture, spelled exactly: "SHA-256", "One number", "Every bit checked", "Poseidon", "Just add and multiply". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-07 · The trusted setup, and what could go wrong

- **Save as:** `public/images/track-5/ceremony-one-honest-person.png`
- **Used in:** `content/track-5/module-2/trusted-setup-explained.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: a relay of three friendly faceless figures standing in a line from left to right, with a thin navy arrow from the first to the second and from the second to the third, as if passing something on. Under each figure is a name label.
The first figure, "Radhika", secretly holds a grey jigsaw piece behind their back. The second figure, "Manas", also holds a grey jigsaw piece behind their back. The third figure, "Esha", is feeding a pink jigsaw piece into a paper shredder, and thin pink strips come out of the bottom. The pink piece and strips are the only pink in the picture.
Over the shredder is the label "One piece destroyed".
On the far right, after a wider gap, is a jigsaw picture of a key, made of exactly three pieces. Two grey pieces are in place. The third place is an empty hole with a dashed outline. Beside it is a green tick and the label "Cannot be rebuilt".

Text in the picture, spelled exactly: "Radhika", "Manas", "Esha", "One piece destroyed", "Cannot be rebuilt". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-08 · Witness generation and proof creation

- **Save as:** `public/images/track-5/browser-proving-what-travels.png`
- **Used in:** `content/track-5/module-2/witness-generation.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: three places in a row from left to right, with clear space between them.
Left: a simple server cabinet labelled "Your server".
Middle: a large browser window, the biggest shape in the picture, labelled "Sakshi's browser". Inside it, at the bottom, is a sheet of paper with a closed padlock on it, labelled "Her marks". Inside it, at the top right, is a small pink machine that is making a sealed envelope.
Right: a document with a small gear on it, labelled "Contract", with a green tick beside it.
Arrow 1 goes from the server to the browser window, pointing right, and carries two small plain file icons. It is labelled "Two public files".
Arrow 2 goes from the pink machine out of the right side of the browser window to the contract, pointing right, and carries one sealed pink envelope labelled "Proof".
There is no arrow from the browser back to the server, and no arrow from the locked sheet to anywhere outside the browser window. The envelope and the machine are the only pink things.

Text in the picture, spelled exactly: "Your server", "Sakshi's browser", "Contract", "Her marks", "Two public files", "Proof". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-09 · Verifier.sol — auto-generated on-chain verifier

- **Save as:** `public/images/track-5/verifier-three-questions.png`
- **Used in:** `content/track-5/module-2/verifier-sol-export.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: a straight path from left to right that passes through three gates, one after another, like ticket barriers at a station. Each gate has a sign above it.
Gate 1 has the sign "Hash published?". Gate 2 has the sign "Our minimum?". Gate 3 has the sign "Proof valid?".
Gates 1 and 2 are pink, because these are the two checks the developer must write. Gate 3 is plain navy and white. Nothing else is pink.
Three sealed envelopes travel along the path in three separate lanes.
Top lane: an envelope labelled "Invented record" is stopped in front of gate 1 by a lowered red barrier with a red cross.
Middle lane: an envelope labelled "Minimum of 0" has passed gate 1 and is stopped in front of gate 2 by a lowered red barrier with a red cross.
Bottom lane: a plain envelope without a label has passed all three gates and has a green tick at the far right.
All envelopes are closed. Nothing inside them can be seen.

Text in the picture, spelled exactly: "Hash published?", "Our minimum?", "Proof valid?", "Invented record", "Minimum of 0". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-10 · Designing a ZK credential circuit

- **Save as:** `public/images/track-5/copied-proof-two-dead-ends.png`
- **Used in:** `content/track-5/module-3/zk-credential-circuits.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: on the far left, one sealed envelope with a wax seal and a pink address tag tied to it. The tag reads "For Esha". This tag is the only pink thing in the picture, here and where it appears again.
In the middle stands one faceless figure wearing a flat cap, labelled "Copier". An arrow points from the envelope to this figure. From the figure, the path splits into two arrows, one going to the upper right and one going to the lower right.
Upper branch, labelled "Sent unchanged": the same envelope with the same pink tag arrives at a guard standing at a counter. The guard looks from the tag to the figure's face. A red cross and the label "Wrong sender" are beside the guard.
Lower branch, labelled "Tag changed": the same envelope arrives at the same kind of counter with a blank grey tag instead of the pink one. The wax seal on the envelope is visibly cracked in two. A red cross and the label "Proof breaks" are beside it.
The envelopes stay closed. Nothing inside them can be seen.

Text in the picture, spelled exactly: "For Esha", "Copier", "Sent unchanged", "Wrong sender", "Tag changed", "Proof breaks". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-11 · Soulbound credential NFT — ERC-721 + ERC-5192

- **Save as:** `public/images/track-5/soulbound-one-gate.png`
- **Used in:** `content/track-5/module-3/soulbound-erc5192-credentials.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: in the middle stands one tall gate, like a border checkpoint, drawn in pink and labelled "_update". It is the only pink thing in the picture. Three separate lanes run from left to right through this one gate. There is no way around it.
Top lane, labelled "Mint" on the left: a round badge with a ribbon passes through the gate and arrives on the right inside an open wallet. A green tick is beside it.
Middle lane, labelled "Burn" on the left: a badge passes through the gate and arrives on the right at a waste bin. A green tick is beside it.
Bottom lane, labelled "Transfer" on the left: a badge is stopped at the gate by a lowered red barrier with a red cross. On the right side of this lane is a second wallet, drawn in grey, and it is empty.
All three badges look the same.

Text in the picture, spelled exactly: "_update", "Mint", "Burn", "Transfer". No other text. Keep the underscore at the start of "_update".

Size: 1600 x 900 px, 16:9, PNG.
```

## T5-12 · When to use ZK, and when not to

- **Save as:** `public/images/track-5/three-requests-three-tools.png`
- **Used in:** `content/track-5/module-3/when-to-use-zk.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, pink, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: three equal columns side by side, separated by thin grey vertical lines. Each column has a small situation at the top, an arrow pointing down, and a tool at the bottom.
Left column: at the top, a faceless figure holds a folded paper against their chest while a public notice board with several onlookers waits for an answer. Label under it: "Hide it, prove it". The arrow points down to a sealed pink envelope with a tick on it, labelled "ZK proof". This envelope is the only pink thing in the picture.
Middle column: at the top, a shopkeeper stands beside an open filing cabinet full of cards. Label under it: "Already has it". The arrow points down to a plain calendar page with a tick, labelled "Normal check".
Right column: at the top, one figure hands a letter to one other figure, while two grey figures stand behind them. Label under it: "For one reader". The arrow points down to a closed padlock with a key beside it, labelled "Encryption".

Text in the picture, spelled exactly: "Hide it, prove it", "ZK proof", "Already has it", "Normal check", "For one reader", "Encryption". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

---

# Track 6: Security

## T6-01 · Replay attacks — signing the same message twice

- **Save as:** `public/images/track-6/four-replays-four-guards.png`
- **Used in:** `content/track-6/module-1/replay-attacks-nonces.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: on the far left, one paper note with a handwritten signature scribble at the bottom, labelled "One signature". Behind it are faint grey outlines of identical photocopies.
Four arrows fan out from the note to the right, one above the other. On each arrow travels a photocopy of the same note. Each arrow is stopped halfway by its own orange shield, and the shields are the only orange things in the picture. Behind each shield, on the far right, is the target the copy was trying to reach.
Row 1: shield labelled "Nonce". Target: a vault that already has a tick on it, so it has been used once.
Row 2: shield labelled "Deadline". Target: the same vault with a calendar page beside it.
Row 3: shield labelled "Chain ID". Target: a vault standing on a separate small island.
Row 4: shield labelled "Contract address". Target: two identical vaults side by side.
A small red cross sits where each arrow meets its shield. No arrow reaches a vault.

Text in the picture, spelled exactly: "One signature", "Nonce", "Deadline", "Chain ID", "Contract address". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-02 · EIP-712 typed structured data & domain separators

- **Save as:** `public/images/track-6/eip712-letterhead-and-letter.png`
- **Used in:** `content/track-6/module-1/eip712-typed-signatures.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two objects side by side with a wide gap between them.
Left, smaller: a phone screen showing a wallet request that is only a block of random scribble lines, with a question mark above it. It is labelled "Blind signing", with a small red warning triangle beside the label.
Right, larger: one big sheet of official letter paper. The top strip of the sheet is a letterhead with an orange background, the only orange in the picture. The letterhead strip shows two lines of navy text: "App and version" and "Chain and contract".
Below the letterhead is the body of the letter, on white, with three short plain grey lines and then one line that reads "Nonce and deadline".
At the bottom of the sheet is one handwritten signature scribble. A thin bracket along the right side of the sheet runs from the top of the letterhead to the bottom of the body, showing that the one signature covers both parts. The bracket is labelled "Signed together".

Text in the picture, spelled exactly: "Blind signing", "App and version", "Chain and contract", "Nonce and deadline", "Signed together". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-03 · ecrecover pitfalls & signature malleability

- **Save as:** `public/images/track-6/signature-twin-paid-twice.png`
- **Used in:** `content/track-6/module-1/ecrecover-malleability.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: on the left, two paper tickets, one above the other, facing each other across a dashed horizontal line like a reflection in water. The upper ticket is labelled "Signature". The lower ticket is orange, the only orange object in the picture, and is labelled "Its twin". The two tickets have visibly different barcode patterns, but both carry the same small envelope symbol, because they approve the same message.
From the pair of tickets, two thick arrows go right to two separate ticket counters, one at the upper right and one at the lower right. Both tickets arrive at each counter.
Upper right counter: a clerk looks at the barcodes. The label on the counter is "Tracks the bytes". Two stacks of coins leave the counter, with a red cross and the label "Paid twice".
Lower right counter: a clerk looks at the envelope symbol instead of the barcodes. The label on the counter is "Tracks the digest". One stack of coins leaves the counter, with a green tick and the label "Paid once".

Text in the picture, spelled exactly: "Signature", "Its twin", "Tracks the bytes", "Paid twice", "Tracks the digest", "Paid once". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-04 · Front-running and MEV

- **Save as:** `public/images/track-6/sandwich-attack-with-and-without-minimum.png`
- **Used in:** `content/track-6/module-4/front-running-and-mev.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other. Each row shows transactions as large rounded cards in the order they run, from left to right, joined by thin arrows.
Top row, with the label "No minimum" on the far left. Card 1 shows a simple robot face and the label "Bot buys". Card 2 shows a faceless person and the label "Esha buys". Card 3 shows the same robot face and the label "Bot sells". The cards sit tightly together, so that the person's card is clearly squeezed between the two robot cards, like the filling of a sandwich. After card 3, the robot holds a larger stack of coins, with a red warning triangle above it.
Bottom row, with the label "Minimum set" on the far left. Card 1 again shows the robot face, with no label. Card 2 shows the person holding up an orange shield and a hand sign that means halt. This card is labelled "Trade reverts". The shield is the only orange thing in the picture. The third place is an empty dashed outline with nothing in it.

Text in the picture, spelled exactly: "No minimum", "Bot buys", "Esha buys", "Bot sells", "Minimum set", "Trade reverts". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-05 · Oracles and price manipulation

- **Save as:** `public/images/track-6/price-chalkboard-vs-price-feed.png`
- **Used in:** `content/track-6/module-4/oracle-manipulation.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two shops side by side, separated by a wide gap. Each shop is a simple counter with a faceless shopkeeper behind it who lends money.
Left shop: outside stands a chalkboard on legs, labelled "One pool". A faceless figure in a flat cap is changing the number on the board: it shows "2,000" crossed out and "32,000" below it, in red. The shopkeeper looks at the chalkboard and pushes a very large pile of coins across the counter. A red warning triangle is above the pile.
Right shop: several separate small market stalls in the background each send a thin line into one orange signboard labelled "Price feed". The signboard is the only orange thing in the picture. The shopkeeper holds a magnifying glass over a small clock on the signboard, labelled "Check the age", and has one small, normal pile of coins on the counter with a green tick above it. The figure in the flat cap stands in front of only one of the market stalls and cannot reach the signboard.

Text in the picture, spelled exactly: "One pool", "2,000", "32,000", "Price feed", "Check the age". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-06 · Fuzz and invariant testing

- **Save as:** `public/images/track-6/test-fuzz-invariant-compared.png`
- **Used in:** `content/track-6/module-4/fuzz-and-invariant-testing.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: three equal panels from left to right, separated by thin grey lines. Each panel has a title at the top.
Panel 1, title "Your test". A single round button is pressed by one careful finger. One white ball with "300" on it rolls out, with a small green tick.
Panel 2, title "Fuzz test". A large funnel pours many blank white balls onto the same kind of button. Among them, one ball stands out in red with "100" on it and a red cross beside it. The other balls have nothing written on them.
Panel 3, title "Invariant test". A small child figure, faceless and friendly, has laid three cards in a row, joined by arrows from left to right. The first two cards are the same and show a coin going into a jar. The third card shows a coin leaving the jar. The three cards have orange outlines, the only orange in the picture. Under the cards is a balance scale that has tipped over to one side, with a red cross. Under the scale is the label "Order matters".

Text in the picture, spelled exactly: "Your test", "Fuzz test", "Invariant test", "300", "100", "Order matters". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-07 · AES-256-GCM — symmetric encryption in-browser

- **Save as:** `public/images/track-6/iv-reuse-patterns-cancel.png`
- **Used in:** `content/track-6/module-1/aes-browser-crypto.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other, separated by a thin grey line.
Top row, the mistake. On the left is the label "Same IV twice". Next to it are two locked sheets of paper, side by side. Both are covered with exactly the same pattern of diagonal stripes and dots. A plus sign is between them and an arrow points right. On the right is one sheet on which the pattern has vanished and two pages of handwriting lines are visible on top of each other, mixed together, with a red open padlock beside it and the label "Papers show through".
Bottom row, done correctly. On the left is the label "New IV every time". Next to it are two locked sheets of paper, side by side, each covered with a clearly different pattern: one with small triangles, the other with wavy lines. The second pattern is orange, the only orange in the picture. A plus sign is between them and an arrow points right. On the right is one sheet completely covered with a messy random pattern and nothing readable, with a green closed padlock beside it and the label "Only noise".
Do not write readable words on any sheet.

Text in the picture, spelled exactly: "Same IV twice", "Papers show through", "New IV every time", "Only noise". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-08 · Shamir Secret Sharing — distributed trust

- **Save as:** `public/images/track-6/shamir-one-point-two-points.png`
- **Used in:** `content/track-6/module-1/shamir-secret-sharing.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two sheets of graph paper side by side, each with a pale grey grid, one vertical axis on its left edge and one horizontal axis at the bottom. There are no numbers on the axes except the one named below.
Left sheet, title above it "One share". There is a single navy dot in the middle of the sheet, labelled "Esha". Seven thin grey straight lines pass through this dot at different angles, and they cross the vertical axis at seven different heights, spread from the bottom to the top. A large question mark sits beside the axis.
Right sheet, title above it "Two shares". There are two navy dots: "Esha" in exactly the same position as on the left sheet, and "Tejas" further right and lower. Exactly one straight line passes through both dots, sloping down from left to right. The line is orange and continues left until it touches the vertical axis. At that point there is an orange dot labelled "Secret: 7". The line and this dot are the only orange things in the picture.
All lines must be perfectly straight and pass exactly through their dots.

Text in the picture, spelled exactly: "One share", "Two shares", "Esha", "Tejas", "Secret: 7". No other text. "Esha" appears twice, once on each sheet.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-09 · Rate limiting — protecting on-chain and off-chain resources

- **Save as:** `public/images/track-6/token-bucket-limits-theft.png`
- **Used in:** `content/track-6/module-2/rate-limiting-contracts.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: in the centre stands one large open bucket, seen from the side, with a transparent front so the water level is visible. The bucket is full to a clear line near its top, labelled "Full at 10 ETH". The water inside is orange, the only orange in the picture.
Above the bucket on the left is a tap that lets single drops fall slowly into it, labelled "Slow refill". On the left side of the bucket, at the height of the line, is a small spout from which a little extra water runs away to the ground, labelled "Extra runs away".
On the right, a faceless figure in a flat cap holds one jug beside the bucket. An arrow goes from the bucket to the jug, labelled "Thief gets 10 ETH".
Behind and far to the right stands a big closed vault door with a padlock, labelled "490 ETH still there". No pipe, arrow or tap connects the vault to the thief.

Text in the picture, spelled exactly: "Slow refill", "Full at 10 ETH", "Extra runs away", "Thief gets 10 ETH", "490 ETH still there". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-10 · ProxyShield — WAF + API gateway architecture

- **Save as:** `public/images/track-6/cors-is-not-a-lock.png`
- **Used in:** `content/track-6/module-2/proxyshield-waf.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: three horizontal lanes, one above the other. At the right end of every lane is the same simple server cabinet.
Top lane: on the left is a browser window labelled "Other website". A thin arrow goes right from it to the server, and a second arrow comes back left from the server towards the browser window. The returning arrow is stopped at the edge of the browser window by a small barrier that belongs to the window itself, labelled "Browser hides reply".
Middle lane: on the left is a small black terminal window with a prompt sign, labelled "Script". One thick red arrow goes straight to the server with nothing in its way, and arrives. The label "No login check" is under the arrow, and a red open padlock is on the server.
Bottom lane: on the left is the same black terminal window, without a label. Its arrow is stopped just before the server by a tall orange gate with a keyhole, labelled "Login check". The gate is the only orange thing in the picture. A green closed padlock is on the server.

Text in the picture, spelled exactly: "Other website", "Browser hides reply", "Script", "No login check", "Login check". No other text. The terminal window shows only a prompt sign such as >_ and no words.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-11 · Multisigs and timelocks — no single point of failure

- **Save as:** `public/images/track-6/multisig-then-timelock.png`
- **Used in:** `content/track-6/module-3/multisigs-and-timelocks.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: one path from left to right with four stations, joined by thick navy arrows.
Station 1, far left: five faceless figures in a group, each holding their own separate key. Three of them hold their key up high, two do not.
Station 2: a vault door with five keyholes, three of which are filled with keys. Label: "3 of 5 agree". Below this station, a figure in a flat cap holding a single key stands in front of a red barrier. Label: "One stolen key".
Station 3, the largest, in the centre-right: a big hourglass in orange, the only orange thing in the picture, with the label "2-day wait". Beside the hourglass are two small bystanders looking at it, because everyone can see the announced change. Below the hourglass, an arrow branches off downwards to a waste bin, labelled "Cancel".
Station 4, far right: a document with a small gear on it, labelled "Change happens". The arrow reaches it only from the hourglass.
There is no arrow that goes around station 2 or station 3.

Text in the picture, spelled exactly: "3 of 5 agree", "One stolen key", "2-day wait", "Cancel", "Change happens". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-12 · Smart contract upgrade patterns

- **Save as:** `public/images/track-6/proxy-kitchen-swaps-recipe-book.png`
- **Used in:** `content/track-6/module-3/contract-upgrades-uups.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: on the left, three small faceless figures labelled "Users". One thick arrow points right from them to a kitchen in the centre.
Centre, the largest shape: a kitchen drawn as a cut-open room with a blank house plate on the outside wall. The room is labelled "Proxy". Inside are shelves full of jars and a small safe, labelled "Data and money". In the middle of the room is an empty book stand.
Right of the kitchen: two closed recipe books. The upper book is grey, is labelled "Old code", and a thin dashed arrow points from the book stand away to it, so it is being put aside. The lower book is orange, the only orange thing in the picture, is labelled "New code", and a thick arrow points from it into the kitchen to the book stand.
The shelves, the jars, the safe, the house plate and the users' arrow are not changed by the swap. No jars or coins are drawn near the books, because the books hold only instructions.

Text in the picture, spelled exactly: "Users", "Proxy", "Data and money", "Old code", "New code". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-13 · Fallback RPC architecture

- **Save as:** `public/images/track-6/retry-same-signed-transaction.png`
- **Used in:** `content/track-6/module-3/fallback-rpc-resilience.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other, separated by a thin grey line. Each row runs from left to right: a payment slip, two small telephone exchanges one above the other, and then a short chain of three square blocks.
Top row, the mistake, labelled "Signed twice" on the left. There are two different payment slips. The first has "Nonce 14" on it and goes through the upper exchange. The second has "Nonce 15" on it and goes through the lower exchange. Both slips end up inside the chain of blocks, in two different blocks. On the far right are two stacks of coins, a red cross and the label "Paid twice".
Bottom row, the safe way, labelled "Signed once" on the left. There is one orange payment slip without text. Two arrows leave it, and two identical orange copies of the same slip go through the upper and the lower exchange. The slips are the only orange things in the picture. Only one copy ends up inside a block. The other copy stops gently at the edge of the chain, with no red cross. On the far right is one stack of coins, a green tick and the label "Paid once".

Text in the picture, spelled exactly: "Signed twice", "Nonce 14", "Nonce 15", "Paid twice", "Signed once", "Paid once". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T6-14 · Monitoring and incident response

- **Save as:** `public/images/track-6/alarm-guardian-owner.png`
- **Used in:** `content/track-6/module-3/monitoring-and-incident-response.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, orange, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: a story in four steps from left to right, joined by thick navy arrows. Above the first three steps is one small moon, above the last step is one small sun.
Step 1: two containers side by side for comparison. The first is a vault with a low pile of coins, labelled "Vault holds". The second is a taller dashed outline of a pile of coins, labelled "Vault owes". The pile in the vault is clearly lower than the dashed outline.
Step 2: a ringing alarm bell with a phone beside it, in red. No label.
Step 3: one faceless figure in night clothes presses one large round button, labelled "Guardian pauses". The button is orange, the only orange thing in the picture. Beside the button, the vault door is shut with two bars across it like a pause sign. A figure in a flat cap stands outside the shut door with empty hands.
Step 4: three faceless figures in daylight each turn their own key at the same vault door, and the door begins to open. Label: "Owners restart later".

Text in the picture, spelled exactly: "Vault holds", "Vault owes", "Guardian pauses", "Owners restart later". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

---

# Track 7: Real-World Systems

## T7-01 · Problem -> solution mapping framework

- **Save as:** `public/images/track-7/swapped-steel-report-caught.png`
- **Used in:** `content/track-7/module-1/problem-solution-mapping.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: on the left, a sheet of paper from a lab with a small picture of a steel beam and a red cross stamp, labelled "Lab report: failed". A thin arrow goes right and up from it to a fingerprint symbol carved into the last block of a short chain of three square blocks at the top centre. The fingerprint block is cyan, the only cyan thing in the picture, and is labelled "Hash on-chain". Only the fingerprint is on the block, not the report.
In the lower centre, a faceless figure wearing a hard hat puts a different sheet into a project folder. This sheet has the same steel beam picture but a tick stamp instead of the cross, and is labelled "Swapped: passed".
On the right, a faceless inspector holds a magnifying glass and compares two fingerprints side by side: the one from the chain and the one made from the swapped sheet. The two fingerprints look clearly different. A thin arrow comes from the chain and another thin arrow comes from the folder to this comparison. Beside it is a red warning triangle and the label "No match".

Text in the picture, spelled exactly: "Lab report: failed", "Hash on-chain", "Swapped: passed", "No match". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-02 · ChainCure — pharmaceutical problem deep dive

- **Save as:** `public/images/track-7/copied-qr-vs-scratch-code.png`
- **Used in:** `content/track-7/module-1/chaincure-counterfeit-problem.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other, separated by a thin grey line. Both rows use simple medicine boxes with a pill symbol.
Top row, labelled "One public QR code" on the left. One medicine box is on the left, and an arrow points right to five identical boxes in a line. Every box, including the first, has the same square code on it, and every box has a navy tick above it. A red warning triangle is at the end of the row with the label "Copies pass too".
Bottom row, labelled "Hidden scratch code" on the left. One medicine box has a cyan scratch-off strip that is half rubbed away by a coin. The strip is the only cyan thing in the picture. An arrow points right to two phones that scan the same strip one after the other. The first phone shows a green tick and is labelled "First scan works". The second phone shows a red cross and is labelled "Next scan refused".
Do not write any code, number or serial on the boxes or the phones.

Text in the picture, spelled exactly: "One public QR code", "Copies pass too", "Hidden scratch code", "First scan works", "Next scan refused". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-03 · Zero-trust architecture from first principles

- **Save as:** `public/images/track-7/castle-wall-vs-airport-desks.png`
- **Used in:** `content/track-7/module-2/zerotrust-systems-first.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two parts. The left third shows a castle, the right two thirds show an airport corridor. A thin grey vertical line separates them.
Left: a simple castle with one high wall and one open gate, labelled "One wall". A figure in a flat cap has already passed the gate. Inside the wall, thin red arrows lead from this figure freely to three open treasure chests.
Right: a long straight corridor from left to right with four checking desks, one after another. Each desk has a faceless officer and a barrier. The desks are labelled, in this order, "Browser", "Backend", "Files", "Contract". The same figure in a flat cap has slipped past the first three desks, whose barriers are raised. At the fourth desk, the barrier is down and the officer holds up a hand. The fourth desk is cyan, the only cyan thing in the picture. Behind it stands one closed treasure chest with a green tick.

Text in the picture, spelled exactly: "One wall", "Browser", "Backend", "Files", "Contract". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-04 · Audit trails — immutable history on-chain

- **Save as:** `public/images/track-7/erase-a-row-or-add-a-line.png`
- **Used in:** `content/track-7/module-2/immutable-audit-trails.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two halves side by side, separated by a thin grey vertical line.
Left half, title "Company table". A table with five plain rows. One hand holds an eraser and has rubbed out the middle row, leaving an empty gap with eraser crumbs. Beside the gap is a red question mark. The label beside the empty row is "Row erased".
Right half, title "On-chain record". A bound logbook lies open with a list of entries written one below another, each entry joined to the one above by a small chain link. The third entry is labelled "Rejected", with a small red cross, and is still fully visible. Below it, at the end of the list, a hand with a pen is adding a new entry, labelled "Correction". The new entry is cyan, the only cyan thing in the picture, and a thin curved line connects it back to the entry it corrects. There is no eraser on this side.
All other rows and entries are plain grey lines without words.

Text in the picture, spelled exactly: "Company table", "Row erased", "On-chain record", "Rejected", "Correction". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-05 · The DAO hack — a full autopsy

- **Save as:** `public/images/track-7/one-locked-door-two-doors.png`
- **Used in:** `content/track-7/module-4/the-dao-hack.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two rooms side by side, seen from the front, each with a faceless cashier at a desk and one open account book on the desk. A wide gap separates the rooms.
Left room, title "Pays first". The cashier hands a stack of coins to a figure in a flat cap, while the pen still lies unused beside the book. The open book has the label "Book says 10". The room has two doors behind the figure. The first door is shut with a padlock and labelled "split". The second door stands wide open and is labelled "transfer". A red arrow goes from the book out through the open door to a second figure in a flat cap, who is waiting to come in for another stack of coins.
Right room, title "Writes first". The cashier has already written in the book with the pen, and only then hands over one stack of coins. The book is cyan, the only cyan thing in the picture, with the label "Book says 0". The same figure in a flat cap turns away with only that one stack of coins. Nobody else is waiting. A green tick is above the desk. There are no doors in this room.

Text in the picture, spelled exactly: "Pays first", "Book says 10", "split", "transfer", "Writes first", "Book says 0". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-06 · Proxy storage collisions & delegatecall audits

- **Save as:** `public/images/track-7/v2-opens-the-wrong-drawer.png`
- **Used in:** `content/track-7/module-1/storage-collision-proxies.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: in the centre stands a cabinet with exactly two large drawers, one above the other. The upper drawer is labelled "Drawer 0" and the lower drawer "Drawer 1". There is only one cabinet, and both sides of the picture use it. The upper drawer is slightly open and shows one name tag inside it.
Left of the cabinet is an instruction sheet. Its upper line reads "V1: owner" and a straight navy arrow goes from this line to the upper drawer, with a green tick. Its lower line is a plain grey line, and a straight navy arrow goes from it to the lower drawer, with a green tick.
Right of the cabinet is a second instruction sheet. Its upper line reads "V2: paused, owner" and an arrow goes from this line to the same upper drawer. This arrow is red, with a red cross, because the drawer still holds the old content. Its lower line is a plain grey line, and a straight navy arrow goes from it to the lower drawer, with a green tick.
The upper drawer's front is cyan, the only cyan thing in the picture.
Under the cabinet is the label "Old data stays put".

Text in the picture, spelled exactly: "Drawer 0", "Drawer 1", "V1: owner", "V2: paused, owner", "Old data stays put". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-08 · How to run an audit, from scope to report

- **Save as:** `public/images/track-7/withdraw-before-refund-deadline.png`
- **Used in:** `content/track-7/module-4/how-to-run-an-audit.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: one long horizontal timeline from left to right, drawn as a thick navy line with four points on it. The first three points each have a small scene above them with the same glass money jar.
Point 1, far left, labelled "Guests pay": three faceless guests drop coins into the jar, and the jar is full.
Point 2, labelled "Organiser withdraws": one faceless figure with a clipboard walks away calmly with all the coins, and the jar is empty. The figure looks ordinary, not like a thief.
Point 3, labelled "Refund fails": one guest holds out a ticket at the empty jar, with a red cross beside it.
Point 4, further right, labelled "Refund deadline": a flag stands on the timeline.
After the flag, at the far right, is a dashed cyan outline of the same figure with the clipboard, labelled "Withdraw here instead". This outline is the only cyan thing in the picture.
The part of the timeline between point 1 and the flag has a thin grey bracket under it, without a label, to show the time in which refunds were promised.

Text in the picture, spelled exactly: "Guests pay", "Organiser withdraws", "Refund fails", "Refund deadline", "Withdraw here instead". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-09 · Failed blockchain projects — what went wrong

- **Save as:** `public/images/track-7/nine-keys-one-break-in.png`
- **Used in:** `content/track-7/module-3/failed-blockchain-projects.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two halves side by side, separated by a thin grey vertical line.
Left half, title "On paper". Nine identical small houses stand in a neat grid of three by three, each with one key above it. Five of the nine keys are filled in solid navy, the other four are only outlines. Under the grid is the label "Any 5 can approve".
Right half, title "In real life". One large office building stands in the middle. Four keys hang inside its windows. A fifth key lies on the desk inside, with an old paper tag tied to it, labelled "Forgotten permission". Around the building, at a distance, stand four small grey houses with one key each, untouched.
A figure in a flat cap has opened the single front door of the office building, and one red arrow goes through this one door to all five keys. The five keys inside the building are cyan, the only cyan things in the picture. The label "One break-in" is beside the door.
No company names or logos anywhere.

Text in the picture, spelled exactly: "On paper", "Any 5 can approve", "In real life", "One break-in", "Forgotten permission". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```

## T7-10 · Scalability tradeoffs in production

- **Save as:** `public/images/track-7/fifty-thousand-boxes-one-root.png`
- **Used in:** `content/track-7/module-3/scalability-tradeoffs-prod.mdx`

```text
Flat, clean editorial vector illustration for a programming course. Solid warm off-white background. Dark navy ink for lines and text, soft grey for secondary shapes, and one accent colour, cyan, used only for the most important thing. Red only for danger or failure, green only for success. Simple rounded shapes, consistent 3px outlines, generous empty space, clear reading order from left to right. Modern geometric sans-serif lettering, large enough to read on a phone. No gradients, no 3D, no glow, no photorealism, no coin logos, no brand logos, no watermark, no colour codes written in the picture.

Scene: two horizontal rows, one above the other, separated by a thin grey line. At the right end of each row is the same square container that stands for one block, with an open top.
Top row: on the left is a huge pile of small identical medicine boxes, labelled "50,000 boxes". A thick arrow points right. On the right, a very tall stack of small cards towers far above the rim of the block container and spills over its sides. The label is "One entry each", with a red cross.
Bottom row: on the left is the same pile of boxes, without a label. Thin lines run from the boxes to the right and join in pairs, again and again, like a family tree lying on its side, until they end in one single round seal. The seal is cyan, the only cyan thing in the picture, and is labelled "One Merkle root". The seal sits inside the block container with plenty of room, with a green tick.
Below the bottom row, next to the pile of boxes and clearly outside the block container, is a filing cabinet with a faceless person standing beside it. Its label is "List kept off-chain".

Text in the picture, spelled exactly: "50,000 boxes", "One entry each", "One Merkle root", "List kept off-chain". No other text.

Size: 1600 x 900 px, 16:9, PNG.
```
