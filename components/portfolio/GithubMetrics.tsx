"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface RepoStats {
  name: string;
  description: string;
  stars: number;
  forks: number;
  url: string;
  category: string;
  contracts: string[];
  networkName: string;
  primaryLang: string;
}

const PRESET_REPOS: Record<string, Omit<RepoStats, "name" | "stars" | "forks" | "url">> = {
  ZeroLeak: {
    category: "Security & ZK",
    description: "Zero-knowledge leak prevention and circuit verification pipeline built for audited privacy checks.",
    contracts: ["Sepolia deployable verifier"],
    networkName: "Sepolia",
    primaryLang: "Solidity",
  },
  Zkredential: {
    category: "Zero-Knowledge",
    description: "Poseidon-based Groth16 credential prover running 904-constraint verification inside the browser.",
    contracts: ["0x11688F2cB72403Afe18b98Fb11103fCC2a3A9A3e"],
    networkName: "Polygon Amoy",
    primaryLang: "Solidity · Circom",
  },
  ChainNotesV2: {
    category: "Account Abstraction",
    description: "Gasless decentralized publishing interface powered by smart accounts and relayed user operations.",
    contracts: ["0x1Daaa7e5FCaBdEf7e7299109bcF71E676Dd2C297"],
    networkName: "Polygon Amoy",
    primaryLang: "Solidity · TS",
  },
  "erc4337-kit": {
    category: "Infrastructure",
    description: "Modular ERC-4337 SDK automating bundler encoding and EntryPoint paymaster signatures.",
    contracts: ["0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359"],
    networkName: "Multi-Chain",
    primaryLang: "TypeScript",
  },
  Socio3: {
    category: "Social Protocol",
    description: "On-chain social graph and creator tipping contracts indexed for instant client timelines.",
    contracts: ["0x5d5C1d313f580027204e04E8D4E3162f37A661CF"],
    networkName: "Sepolia",
    primaryLang: "Solidity",
  },
  ChainElect: {
    category: "Governance",
    description: "A voting app: votes are counted by a Solidity contract, and voter profiles are kept off-chain in Supabase.",
    contracts: ["Local devnet deployment"],
    networkName: "Ethereum Devnet",
    primaryLang: "JavaScript",
  },
};

const INITIAL_REPOS: RepoStats[] = Object.entries(PRESET_REPOS).map(
  ([name, preset]) => ({
    name,
    description: preset.description,
    stars: name === "ZeroLeak" ? 3 : 0,
    forks: 0,
    url: `https://github.com/atharvabaodhankar/${name}`,
    category: preset.category,
    contracts: preset.contracts,
    networkName: preset.networkName,
    primaryLang: preset.primaryLang,
  })
);

function formatContractLabel(address: string) {
  if (address.startsWith("0x") && address.length > 16) {
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  }
  return address;
}

export default function GithubMetrics() {
  const [repos, setRepos] = useState<RepoStats[]>(INITIAL_REPOS);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let active = true;

    async function fetchStats() {
      try {
        const response = await fetch(
          "https://api.github.com/users/atharvabaodhankar/repos?per_page=100"
        );
        if (!response.ok) return;
        const data = (await response.json()) as Array<{
          name: string;
          description?: string;
          stargazers_count?: number;
          forks_count?: number;
          html_url?: string;
        }>;

        if (!active) return;

        setRepos(
          Object.entries(PRESET_REPOS).map(([name, preset]) => {
            const apiRepo = data.find(
              (r) => r.name.toLowerCase() === name.toLowerCase()
            );
            return {
              name,
              description: apiRepo?.description || preset.description,
              stars: apiRepo?.stargazers_count ?? (name === "ZeroLeak" ? 3 : 0),
              forks: apiRepo?.forks_count ?? 0,
              url:
                apiRepo?.html_url ||
                `https://github.com/atharvabaodhankar/${name}`,
              category: preset.category,
              contracts: preset.contracts,
              networkName: preset.networkName,
              primaryLang: preset.primaryLang,
            };
          })
        );
      } catch {
        // Silent fallback preserves static preset data when offline or rate-limited
      }
    }

    fetchStats();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text">
            Shipped contract registry
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Public repositories and deployed addresses from the systems behind each track.
          </p>
        </div>

        <a
          href="https://github.com/atharvabaodhankar"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text hover:text-accent active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg py-1 shrink-0"
        >
          <span>@atharvabaodhankar</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Swiss Editorial Architectural Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
        {repos.map((repo, idx) => {
          const primaryContract = repo.contracts[0] ?? "Local build";
          return (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReduced ? false : { y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between border-r border-b border-border bg-bg p-6 hover:bg-bg2 transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-xs font-semibold text-accent">
                    {repo.category}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {repo.networkName}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-text group-hover:text-accent transition-colors motion-reduce:transition-none">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-accent transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>

                <p className="text-sm text-muted leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border space-y-2.5">
                <div
                  className="font-mono text-xs text-text truncate"
                  title={primaryContract}
                >
                  {formatContractLabel(primaryContract)}
                </div>

                <div className="flex items-center justify-between font-mono text-xs text-muted tabular-nums">
                  <span>{repo.primaryLang}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" />
                      {repo.forks}
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
