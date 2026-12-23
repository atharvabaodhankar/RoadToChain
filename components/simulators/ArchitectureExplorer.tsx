"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Database, HelpCircle, AlertTriangle, ShieldCheck, X } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

type ComponentId = "auth" | "paymaster" | "index" | "storage" | "database" | "blockchain";

interface ExplorerComponent {
  id: ComponentId;
  label: string;
  sub: string;
  icon: React.ReactNode;
  color: string;
  problem: string;
  mistake: string;
  solution: string;
}

export default function ArchitectureExplorer() {
  const { trackSimulatorUsage } = useProgress();
  const [selected, setSelected] = useState<ComponentId | null>(null);

  useEffect(() => {
    trackSimulatorUsage("architecture");
  }, [trackSimulatorUsage]);

  const items: ExplorerComponent[] = [
    {
      id: "auth",
      label: "Privy Sign-In",
      sub: "Google / Email / MetaMask",
      icon: <Cpu className="h-5 w-5" />,
      color: "#7c3aed",
      problem: "A new user has to install a wallet, save a seed phrase and set up a network before doing anything. Many people give up there.",
      mistake: "Expecting everyone to arrive with MetaMask, the right network and a safely stored seed phrase on their first visit.",
      solution: "Privy creates a wallet in the background after a Google or email login. Its trade-off: the user now trusts Privy's security, and their own Google or email account. MetaMask stays as a second door."
    },
    {
      id: "paymaster",
      label: "Pimlico Paymaster",
      sub: "Pays the gas for users",
      icon: <ShieldCheck className="h-5 w-5" />,
      color: "#22c55e",
      problem: "Every like, follow and post costs gas. Nobody wants to find coins just to try a social app.",
      mistake: "Giving coins to every new address. Anyone can make thousands of addresses. And in Socio3 V2, a plain faucet transfer with about 25,000 gas reverted when it was sent to a smart account.",
      solution: "Pimlico pays the gas for posts, likes and follows, and charges the app. Tips still come from the user's own balance. The key works like a payment card, so keep it on the server and set limits before launch."
    },
    {
      id: "index",
      label: "The Graph",
      sub: "Index of contract events",
      icon: <Database className="h-5 w-5" />,
      color: "#14b8a6",
      problem: "getAllPosts() returns every post ever made, so the feed gets slower with each new one. Searching old events through the RPC runs into rate limits.",
      mistake: "Asking an RPC node for feeds, follower counts and liked posts on every page load.",
      solution: "The Graph reads events such as PostCreated and UserFollowed and keeps them in a database the app can query. It runs a little behind the chain, and it could hide a row or show an old list, so check the contract when it matters."
    },
    {
      id: "storage",
      label: "IPFS + Pinata",
      sub: "Photos and captions",
      icon: <Cpu className="h-5 w-5" />,
      color: "#ec4899",
      problem: "A photo is far too big for contract storage. Even a small one would cost an enormous amount of gas.",
      mistake: "Putting the file on-chain, or uploading from the browser with a Pinata key that every visitor can copy.",
      solution: "Put the file on IPFS and only its CID on-chain. The file stays available only while somebody pins it, and once others have pinned it, you can't make them delete it."
    },
    {
      id: "database",
      label: "Firebase Firestore",
      sub: "Comments, chat, notifications",
      icon: <AlertTriangle className="h-5 w-5" />,
      color: "#f59e0b",
      problem: "Chat messages, comments and notifications must arrive at once, and nobody needs to prove them later. A blockchain is the wrong place for them.",
      mistake: "Thinking a dApp must be 100% on-chain. The opposite mistake is just as common: Socio3 V2 saved likes here and in the contract, with no rule for which copy was right.",
      solution: "Let Firebase own comments, chat and notifications, and let the contract own posts and follows. One owner for each piece of data. If Firebase lies about a comment, the user can't tell, so don't promise more than that."
    },
    {
      id: "blockchain",
      label: "Polygon Amoy",
      sub: "The contracts, on a testnet",
      icon: <ShieldCheck className="h-5 w-5" />,
      color: "#3b82f6",
      problem: "The company behind a normal app can quietly change who posted what, or who follows whom.",
      mistake: "Going on-chain before settling the rules. In Socio3 V2, nobody could delete their own post, and three reports removed any post.",
      solution: "Keep in contracts only what strangers must be able to check: who posted, who follows, who tipped. Decide who can delete and who can remove before you deploy, because a contract like this can't be edited."
    }
  ];

  const currentItem = items.find(i => i.id === selected);

  return (
    <div className="my-10 w-full rounded-2xl border border-border bg-bg2 p-6 font-sans shadow-xl overflow-hidden relative">
      <div className="mb-6 flex flex-col gap-1 border-b border-border/60 pb-4">
        <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#a78bfa]">
          {"// ONE APP, MANY PARTS"}
        </span>
        <h3 className="font-sans text-lg font-bold text-text">The Parts of Socio3 V2</h3>
        <p className="text-xs text-muted max-w-lg">
          Click a part to see the problem it was added for, the mistake to avoid, and what it really does. This is a real testnet app that is being retired, so read it as a case study, not as a template.
        </p>
      </div>

      {/* Grid Blueprint */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
        {items.map(item => {
          const isSelected = selected === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => {
                setSelected(item.id);
                trackSimulatorUsage("architecture");
              }}
              whileHover={{ scale: 1.01, translateY: -2 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-start gap-4 p-4 rounded-xl border bg-bg/40 text-left transition-all duration-300 relative cursor-pointer group"
              style={{
                borderColor: isSelected ? item.color : "var(--border)",
                boxShadow: isSelected ? `0 0 15px ${item.color}25` : "none"
              }}
            >
              <div 
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-text group-hover:scale-105 transition-transform"
                style={{ 
                  backgroundColor: `${item.color}15`, 
                  borderColor: `${item.color}30`,
                  color: item.color
                }}
              >
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <span className="font-mono text-[9px] uppercase tracking-wider text-dim block mb-0.5">
                  Node: {item.id.toUpperCase()}
                </span>
                <h4 className="font-sans text-xs font-bold text-text truncate group-hover:text-text2 transition-colors">
                  {item.label}
                </h4>
                <p className="text-[10px] text-muted truncate mt-0.5">
                  {item.sub}
                </p>
              </div>
              {/* Corner accent glow */}
              <div 
                className="absolute top-0 right-0 h-1.5 w-1.5 rounded-bl-lg transition-opacity duration-300 opacity-20 group-hover:opacity-100"
                style={{ backgroundColor: item.color }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Detail Overlay Drawer */}
      <AnimatePresence>
        {selected && currentItem && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="overflow-hidden"
          >
            <div 
              className="rounded-xl border p-5 relative mt-4 bg-bg shadow-inner transition-all duration-300"
              style={{ borderColor: `${currentItem.color}40` }}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 h-6 w-6 rounded-md border border-border flex items-center justify-center text-muted hover:text-text hover:bg-bg2 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span 
                  className="rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider border"
                  style={{
                    color: currentItem.color,
                    borderColor: `${currentItem.color}30`,
                    backgroundColor: `${currentItem.color}10`
                  }}
                >
                  {currentItem.id.toUpperCase()} ANALYSIS
                </span>
                <h4 className="font-sans text-sm font-bold text-text">{currentItem.label}</h4>
              </div>

              {/* Autopsy Details */}
              <div className="space-y-4 text-xs">
                {/* Problem Section */}
                <div className="flex gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/5 dark:bg-red-500/10 text-red-650 dark:text-red-400 border border-red-500/20">
                    <HelpCircle className="h-3 w-3" />
                  </div>
                  <div>
                    <h5 className="font-mono text-[9px] font-bold uppercase tracking-widest text-dim mb-1">
                      The Problem
                    </h5>
                    <p className="text-muted leading-relaxed">{currentItem.problem}</p>
                  </div>
                </div>

                {/* Mistake Section */}
                <div className="flex gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/5 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    <AlertTriangle className="h-3 w-3" />
                  </div>
                  <div>
                    <h5 className="font-mono text-[9px] font-bold uppercase tracking-widest text-dim mb-1">
                      The Naive Mistake
                    </h5>
                    <p className="text-muted leading-relaxed">{currentItem.mistake}</p>
                  </div>
                </div>

                {/* Solution Section */}
                <div className="flex gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/5 dark:bg-green-500/10 text-green-600 dark:text-green-450 border border-green-500/20">
                    <ShieldCheck className="h-3 w-3" />
                  </div>
                  <div>
                    <h5 className="font-mono text-[9px] font-bold uppercase tracking-widest text-dim mb-1">
                      What It Does, and the Catch
                    </h5>
                    <p className="text-muted leading-relaxed">{currentItem.solution}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
