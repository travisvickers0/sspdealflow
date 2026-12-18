import type { ReactNode } from "react";
import { Link } from "wouter";

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic text-brand-accent">{children}</em>;
}

export function Eyebrow({ children, live = false, dark = false }: { children: ReactNode; live?: boolean; dark?: boolean }) {
  if (live) {
    return (
      <div className="mb-6 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-brand-accent/20 bg-brand-accent/6 px-3.5 py-1.5">
        <span className="ssp-pulse size-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-brand-accent">{children}</span>
      </div>
    );
  }
  return (
    <p className={`mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] ${dark ? "text-brand-accent" : "text-brand-accent"}`}>
      {children}
    </p>
  );
}

export function PrimaryLink({ href, children, testId, accent = false }: { href: string; children: ReactNode; testId: string; accent?: boolean }) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className={`inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] px-7 py-3.5 text-sm font-semibold text-white transition-colors ${
        accent ? "bg-brand-accent hover:bg-brand-accent-hover" : "bg-white !text-[#0a0a0a] hover:bg-brand-accent hover:!text-white"
      }`}
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({ href, children, testId, dark = false }: { href: string; children: ReactNode; testId: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className={`inline-flex min-h-12 items-center justify-center rounded-[var(--radius-button)] border px-6 py-3.5 text-sm font-medium transition-colors ${
        dark
          ? "border-hairline-dark text-muted-dark hover:border-dim-dark hover:text-cream"
          : "border-ink-hairline bg-transparent text-ink-body hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

export function HairlineLink({ href, children, testId, dark = false }: { href: string; children: ReactNode; testId: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className={`inline-flex min-h-11 items-center justify-center rounded-[var(--radius-pill)] border px-5 py-2.5 text-[13px] font-semibold transition-colors ${
        dark
          ? "border-hairline-dark text-muted-dark hover:border-cream hover:text-cream"
          : "border-ink-hairline text-ink hover:bg-white hover:text-[#0a0a0a]"
      }`}
    >
      {children}
    </Link>
  );
}

export function Disclaimer({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return <p className={`text-xs leading-[1.7] ${dark ? "text-dim-dark" : "text-ink-caption"} ${className}`}>{children}</p>;
}

export function PhotoPlaceholder({
  label,
  aspect = "16/10",
  dark = false,
  src,
  alt,
  className = "",
}: {
  label: string;
  aspect?: string;
  dark?: boolean;
  src?: string | null;
  alt?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${dark ? "bg-[linear-gradient(135deg,var(--photo-dark-start),var(--photo-dark-end))]" : "bg-[linear-gradient(135deg,var(--photo-light-start),var(--photo-light-end))]"} ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {src ? (
        <img src={src} alt={alt ?? label} className="h-full w-full object-cover" />
      ) : (
        <span className={`absolute inset-0 flex items-center justify-center px-4 text-center font-mono text-[9px] uppercase tracking-[0.14em] ${dark ? "text-dim-dark" : "text-ink-micro"}`}>
          {label}
        </span>
      )}
    </div>
  );
}

export function StatGrid({
  items,
  dark = false,
  columns = "grid-cols-2 lg:grid-cols-4",
}: {
  items: readonly { label: string; value: string; tone?: "gain" | "accent" }[];
  dark?: boolean;
  columns?: string;
}) {
  return (
    <div className={`${dark ? "ssp-grid-dark" : "ssp-grid-light"} ${columns} rounded-[var(--radius-card)]`}>
      {items.map((item) => (
        <div key={item.label} className={`${dark ? "bg-panel" : "bg-paper"} px-5 py-6 sm:px-6 sm:py-7`}>
          <div className={`mb-2 font-mono text-[clamp(22px,3vw,42px)] font-medium leading-none tracking-[-0.02em] ${
            item.tone === "gain" ? (dark ? "text-gain-dark" : "text-gain") : item.tone === "accent" ? "text-brand-accent" : dark ? "text-cream" : "text-ink"
          }`}>
            {item.value}
          </div>
          <div className={`text-[9px] font-semibold uppercase tracking-[0.1em] ${dark ? "text-dim-dark" : "text-ink-micro"}`}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  children,
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <h2 className={`ssp-h2 ${dark ? "text-cream" : "text-ink"}`}>{children}</h2>
    </div>
  );
}

export function LoadingState({ dark = false }: { dark?: boolean }) {
  return <p className={`py-16 text-center font-mono text-xs uppercase tracking-[0.1em] ${dark ? "text-dim-dark" : "text-ink-caption"}`}>Loading records…</p>;
}
