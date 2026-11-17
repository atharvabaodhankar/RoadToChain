import { Metadata } from "next";
import GlossaryPage from "./GlossaryPage";

export const metadata: Metadata = {
  title: "Web3 Engineering Glossary | RoadToChain",
  description:
    "Zero-fluff definitions, EVM gotchas, and deep links for core Web3, cryptography, and smart contract terms.",
};

export default function Page() {
  return <GlossaryPage />;
}
