import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

/** Architectural ledger / node link glyph */
export function RtcNodeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="15" width="6" height="6" rx="1.5" />
      <rect x="15" y="3" width="6" height="6" rx="1.5" opacity="0.45" />
      <path d="M9 6h6M6 9v6a3 3 0 0 0 3 3h6" />
    </svg>
  );
}

/** AI Agent terminal / command prompt glyph */
export function RtcAgentIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M7 9.5l3 2.5-3 2.5" />
      <path d="M12.5 14.5H17" />
      <circle cx="17.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Cryptographic key / wallet glyph */
export function RtcKeyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="8" cy="14" r="4.5" />
      <path d="M11.5 10.5L19.5 3.5" />
      <path d="M16.5 6.5l2.5 2.5" />
      <path d="M14.5 8.5l2 2" />
    </svg>
  );
}

/** Security shield / pre-flight check glyph */
export function RtcShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5L4.5 5.5v6.2c0 4.9 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.4 7.5-10.3V5.5L12 2.5z" />
      <path d="M9 12.2l2.1 2.1 4.2-4.3" />
    </svg>
  );
}

/** Failure / autopsy warning glyph */
export function RtcWarningIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="12 3 21.5 19.5 2.5 19.5" />
      <path d="M12 9.5v4.5" />
      <circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Stacked blocks / EVM storage glyph */
export function RtcBlocksIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
      <path d="M4 12l8 4.5 8-4.5" />
      <path d="M4 16.5L12 21l8-4.5" />
    </svg>
  );
}

/** Socratic quiz / mental model compass glyph */
export function RtcCompassIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5" />
    </svg>
  );
}
