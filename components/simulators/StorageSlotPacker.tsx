"use client";

import { useState, useMemo } from "react";
import { Layers, ArrowUp, ArrowDown, Zap } from "lucide-react";
import { useProgress } from "@/app/context/ProgressContext";

interface FieldItem {
  id: string;
  name: string;
  type: string;
  bytes: number;
  color: string;
}

const INITIAL_UNOPTIMIZED: FieldItem[] = [
  { id: "1", name: "a_flag", type: "bool", bytes: 1, color: "#f59e0b" },
  { id: "2", name: "amount", type: "uint256", bytes: 32, color: "#3b82f6" },
  { id: "3", name: "owner", type: "address", bytes: 20, color: "#14b8a6" },
  { id: "4", name: "createdAt", type: "uint64", bytes: 8, color: "#a855f7" },
  { id: "5", name: "isActive", type: "bool", bytes: 1, color: "#ec4899" },
];

export default function StorageSlotPacker() {
  const { trackSimulatorUsage } = useProgress();
  const [fields, setFields] = useState<FieldItem[]>(INITIAL_UNOPTIMIZED);

  const slots = useMemo(() => {
    const packed: Array<{ slotIndex: number; items: FieldItem[]; usedBytes: number }> = [];
    let currentItems: FieldItem[] = [];
    let used = 0;

    for (const f of fields) {
      if (used + f.bytes > 32) {
        packed.push({ slotIndex: packed.length, items: currentItems, usedBytes: used });
        currentItems = [f];
        used = f.bytes;
      } else {
        currentItems.push(f);
        used += f.bytes;
      }
    }
    if (currentItems.length > 0) {
      packed.push({ slotIndex: packed.length, items: currentItems, usedBytes: used });
    }
    return packed;
  }, [fields]);

  const moveField = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= fields.length) return;
    const next = [...fields];
    [next[idx], next[target]] = [next[target], next[idx]];
    setFields(next);
    trackSimulatorUsage("storage-slot-packer");
  };

  const applyOptimalPack = () => {
    setFields([...fields].sort((a, b) => a.bytes - b.bytes));
    trackSimulatorUsage("storage-slot-packer");
  };

  const sstoreGas = slots.length * 20000;

  return (
    <div className="not-prose my-8 rounded-2xl border border-border bg-bg2/40 p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-accent" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-text">
            EVM Storage Slot Packer (32-Byte Grid)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={applyOptimalPack}
            className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer"
          >
            <Zap className="w-3 h-3" />
            <span>Auto-Pack Optimal</span>
          </button>
          <button
            type="button"
            onClick={() => setFields(INITIAL_UNOPTIMIZED)}
            className="font-mono text-[10px] px-2.5 py-1 rounded-md border border-border text-muted hover:text-text cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Field Order Controls */}
        <div className="lg:col-span-5 space-y-2">
          <div className="font-mono text-[10px] uppercase text-dim">
            Struct Declaration Order (Reorder to pack)
          </div>
          {fields.map((f, idx) => (
            <div
              key={f.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-border bg-bg/70 px-3 py-2 font-mono text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: f.color }}
                />
                <span className="text-accent">{f.type}</span>
                <span className="text-text truncate">{f.name}</span>
                <span className="text-[10px] text-dim">({f.bytes}B)</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveField(idx, -1)}
                  disabled={idx === 0}
                  className="p-1 rounded hover:bg-bg2 disabled:opacity-30 cursor-pointer"
                  aria-label="Move up"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => moveField(idx, 1)}
                  disabled={idx === fields.length - 1}
                  className="p-1 rounded hover:bg-bg2 disabled:opacity-30 cursor-pointer"
                  aria-label="Move down"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 32-byte Slots Visualization */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase text-dim">
            <span>Compiled Storage Layout ({slots.length} slots)</span>
            <span className="text-amber-400">Cold SSTORE Cost: ~{sstoreGas.toLocaleString()} gas</span>
          </div>

          <div className="space-y-2.5">
            {slots.map((slot) => (
              <div key={slot.slotIndex} className="rounded-xl border border-border bg-bg/80 p-3 space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-muted font-bold">Slot #{slot.slotIndex}</span>
                  <span className="text-dim">{slot.usedBytes}/32 bytes used</span>
                </div>
                <div className="w-full h-7 rounded-lg bg-bg2 border border-border/60 overflow-hidden flex">
                  {slot.items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        width: `${(item.bytes / 32) * 100}%`,
                        backgroundColor: `${item.color}30`,
                        borderRight: `1px solid ${item.color}`,
                      }}
                      className="h-full flex items-center justify-center font-mono text-[9px] text-text truncate px-1"
                      title={`${item.type} ${item.name} (${item.bytes} bytes)`}
                    >
                      {item.bytes >= 4 ? item.name : `${item.bytes}B`}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
