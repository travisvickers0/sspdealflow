import type { ReactNode } from "react";
import { Link } from "wouter";

export function AccentWord({ children }: { children: ReactNode }) {
  return (
    <em
      className="not-italic"
      style={{
        fontFamily: "'Instrument Serif',Georgia,serif",
        fontStyle: "italic",
        fontWeight: 400,
        color: "#e8432d",
      }}
    >
      {children}
    </em>
  );
}

export function AccentPill({ text = "Accredited Investors Only" }: { text?: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-[rgba(232,67,45,0.06)] border border-[rgba(232,67,45,0.16)] rounded-full px-[14px] py-1.5">
      <span className="w-1.5 h-1.5 bg-[#e8432d] rounded-full flex-shrink-0 animate-[ssp-pulse_2s_ease-in-out_infinite]" />
      <span className="font-mono text-[10px] font-medium tracking-[0.1em] uppercase text-[#e8432d]">
        {text}
      </span>
    </div>
  );
}

export function PhotoSlot({
  aspect,
  label,
  src,
  alt,
  className = "",
}: {
  aspect: string;
  label: string;
  src?: string | null;
  alt?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-[rgba(13,12,11,0.06)] bg-gradient-to-br from-[#e6e0d6] to-[#d5cec1] ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {src ? (
        <img src={src} alt={alt ?? label} className="w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[rgba(13,12,11,0.3)] px-4 text-center">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] tracking-[0.12em] text-[#e8432d] mb-2.5">{index}</div>
      <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[rgba(13,12,11,0.42)]">
        {label}
      </div>
    </div>
  );
}

export function HairlinePill({
  children,
  onClick,
  href,
  testId,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  testId?: string;
}) {
  const className =
    "inline-flex items-center bg-transparent text-[#0d0c0b] text-[13px] font-semibold border border-[rgba(13,12,11,0.12)] px-5 py-[11px] rounded-full cursor-pointer hover:bg-[#0d0c0b] hover:text-white transition-all";
  if (href) {
    return (
      <Link href={href} data-testid={testId} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} data-testid={testId} className={className}>
      {children}
    </button>
  );
}
