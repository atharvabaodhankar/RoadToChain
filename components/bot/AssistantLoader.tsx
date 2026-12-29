"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { whenIdle } from "@/lib/when-idle";

const RoadToChainAssistant = dynamic(() => import("./RoadToChainAssistant"), {
  ssr: false,
});

/** Loads the chat assistant after the page itself has finished loading. */
export default function AssistantLoader() {
  const [ready, setReady] = useState(false);
  useEffect(() => whenIdle(() => setReady(true)), []);
  return ready ? <RoadToChainAssistant /> : null;
}
