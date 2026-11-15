"use client";

import { useState } from "react";
import { X, Award, Copy, Check, ExternalLink } from "lucide-react";

interface TrackCertificateModalProps {
  trackNumber: string;
  trackName: string;
  trackColor: string;
  learnerName: string;
  onClose: () => void;
}

export default function TrackCertificateModal({
  trackNumber,
  trackName,
  trackColor,
  learnerName,
  onClose,
}: TrackCertificateModalProps) {
  const [copied, setCopied] = useState(false);

  const ogUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/api/og?cert=1&track=${encodeURIComponent(
          `${trackNumber}: ${trackName}`
        )}&learner=${encodeURIComponent(learnerName)}`
      : "";

  const handleCopy = async () => {
    if (!ogUrl) return;
    await navigator.clipboard.writeText(ogUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[10000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-border bg-bg p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-accent font-bold">
            <Award className="w-4 h-4" />
            <span>VERIFIED TRACK CREDENTIAL</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted hover:text-text hover:bg-bg2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Card Preview */}
        <div
          className="rounded-xl border p-6 space-y-4 relative overflow-hidden bg-bg2/60"
          style={{ borderColor: `${trackColor}50` }}
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-dim uppercase">
            <span>RoadToChain Systems Engineering</span>
            <span style={{ color: trackColor }}>{trackNumber}</span>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-muted">Awarded to</div>
            <div className="text-xl font-bold text-text">{learnerName}</div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-muted">For 100% completion of</div>
            <div className="text-base font-semibold" style={{ color: trackColor }}>
              {trackName}
            </div>
          </div>

          <div className="pt-2 border-t border-border/50 flex items-center justify-between font-mono text-[10px] text-dim">
            <span>STATUS: VERIFIED</span>
            <span>{new Date().toISOString().slice(0, 10)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-bg2 hover:bg-bg3 font-mono text-xs text-text cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied OG Link" : "Copy Shareable Card URL"}</span>
          </button>
          <a
            href={ogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent text-white font-mono text-xs font-semibold hover:opacity-90"
          >
            <span>Open Card Image</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
