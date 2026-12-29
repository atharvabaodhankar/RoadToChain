"use client";

import dynamic from "next/dynamic";

/**
 * Interactive lesson widgets. Each one still renders on the server, but its
 * script is only downloaded by the lessons that use it. Before this, every
 * lesson downloaded all of them.
 */
export const Diagram = dynamic(() => import("./Diagram"));
export const LiveProjectExample = dynamic(() => import("./LiveProjectExample"));
export const LiveCodeBlock = dynamic(() => import("./LiveCodeBlock"));

export const GasSimulator = dynamic(() => import("@/components/simulators/GasSimulator"));
export const TransactionVisualizer = dynamic(() => import("@/components/simulators/TransactionVisualizer"));
export const WalletSigningSimulator = dynamic(() => import("@/components/simulators/WalletSigningSimulator"));
export const DeploymentSimulator = dynamic(() => import("@/components/simulators/DeploymentSimulator"));
export const ArchitectureExplorer = dynamic(() => import("@/components/simulators/ArchitectureExplorer"));
export const VisualBlockchainSimulator = dynamic(() => import("@/components/simulators/VisualBlockchainSimulator"));
export const CalldataDecoder = dynamic(() => import("@/components/simulators/CalldataDecoder"));
export const StorageSlotPacker = dynamic(() => import("@/components/simulators/StorageSlotPacker"));
export const AuditLab = dynamic(() => import("@/components/simulators/AuditLab"));

export const TrustProblemDiagram = dynamic(() => import("@/components/diagrams/TrustProblemDiagram"));
export const DoubleSpendSimulator = dynamic(() => import("@/components/diagrams/DoubleSpendSimulator"));
export const TransactionJourneyVisualizer = dynamic(() => import("@/components/diagrams/TransactionJourneyVisualizer"));
export const WhereIsBlockchainStored = dynamic(() => import("@/components/diagrams/WhereIsBlockchainStored"));
export const MainnetVsTestnetExplorer = dynamic(() => import("@/components/diagrams/MainnetVsTestnetExplorer"));
export const WalletRealityCheck = dynamic(() => import("@/components/diagrams/WalletRealityCheck"));
export const RPCPhoneLineDiagram = dynamic(() => import("@/components/diagrams/RPCPhoneLineDiagram"));
export const GasCostVisualizer = dynamic(() => import("@/components/diagrams/GasCostVisualizer"));
export const ZKConstraintVisualizer = dynamic(() => import("@/components/diagrams/ZKConstraintVisualizer"));
export const EIP712Inspector = dynamic(() => import("@/components/diagrams/EIP712Inspector"));
