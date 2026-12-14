"use client";

import { useState } from "react";
import {
  InteractiveFrame,
  ModeToggle,
  Readout,
  DiagramNode,
} from "@/components/interactive";

type TrustMode = "centralized" | "distributed";

const USERS = ["Atharva", "Tejas", "Esha", "Sakshi"];
const PEER_NAMES = ["Node 1", "Node 2", "Node 3", "Node 4", "Node 5"];

export default function TrustProblemDiagram() {
  const [mode, setMode] = useState<TrustMode>("centralized");
  const [bankDown, setBankDown] = useState(false);
  const [offlinePeers, setOfflinePeers] = useState<number[]>([2]);

  const handleReset = () => {
    setBankDown(false);
    setOfflinePeers([]);
  };

  const togglePeer = (idx: number) => {
    setOfflinePeers((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const onlinePeers = PEER_NAMES.length - offlinePeers.length;
  const networkAlive = onlinePeers >= 3;

  const readoutTone =
    mode === "centralized"
      ? bankDown
        ? "invalid"
        : "valid"
      : networkAlive
        ? "valid"
        : "invalid";

  const readoutText =
    mode === "centralized"
      ? bankDown
        ? "Central Bank is down. All 4 users are locked out with no backup path."
        : "Central Bank is online, so all 4 users can settle — click the bank to test failure."
      : networkAlive
        ? `${offlinePeers.length} of ${PEER_NAMES.length} nodes offline. ${onlinePeers} active peers still validate and serve transactions.`
        : `${offlinePeers.length} of ${PEER_NAMES.length} nodes offline (${onlinePeers} left). Peer consensus stalls below 3 active nodes.`;

  return (
    <InteractiveFrame
      title="Centralized vs distributed trust"
      helper={
        mode === "centralized"
          ? "Click the Central Bank node to take it offline."
          : "Click any peer node to take it offline and watch how the remaining network responds."
      }
      onReset={handleReset}
      controls={
        <ModeToggle
          ariaLabel="Network architecture model"
          value={mode}
          onChange={setMode}
          options={[
            { value: "centralized", label: "Centralized" },
            { value: "distributed", label: "Distributed" },
          ]}
        />
      }
      readout={<Readout tone={readoutTone}>{readoutText}</Readout>}
    >
      {mode === "centralized" ? (
        <div className="space-y-6">
          <div className="max-w-sm mx-auto">
            <DiagramNode
              label="Central Bank"
              value={bankDown ? "Offline" : "Online"}
              meta={bankDown ? "Single point failed" : "Click to fail"}
              state={bankDown ? "changed" : "active"}
              onClick={() => setBankDown((v) => !v)}
              ariaPressed={bankDown}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {USERS.map((name) => (
              <DiagramNode
                key={name}
                label={name}
                value={bankDown ? "Blocked" : "Connected"}
                state={bankDown ? "changed" : "idle"}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PEER_NAMES.map((name, idx) => {
            const isDown = offlinePeers.includes(idx);
            return (
              <DiagramNode
                key={name}
                label={name}
                value={isDown ? "Offline" : "Validating"}
                meta={isDown ? "Click to restore" : "Click to fail"}
                state={isDown ? "changed" : networkAlive ? "valid" : "idle"}
                onClick={() => togglePeer(idx)}
                ariaPressed={isDown}
              />
            );
          })}
        </div>
      )}
    </InteractiveFrame>
  );
}
