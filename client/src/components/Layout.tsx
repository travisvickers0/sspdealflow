import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { DISCLAIMERS, OFFERING } from "@/content";
import { useAuth } from "@/hooks/useAuth";
import { posthog } from "@/lib/posthog";
import { getRouteMetadata } from "@shared/metadata";

const NAV_ITEMS = [
  ["/track-record", "Track Record"],
  ["/properties", "Marketplace"],
  ["/about", "About"],
  ["/development", "Development"],
  ["/submit-a-deal", "Submit a Deal"],
  ["/contact", "Contact"],
] as const;

function Wordmark({ footer = false, light = false }: { footer?: boolean; light?: boolean }) {
  // Dot-matrix SSP logo. Cream dots on dark grounds (footer, dark nav), ink dots on cream.
  const onDark = footer || light;
  return (
    <img
      src={onDark ? "/brand/ssp-logo-dark.svg" : "/brand/ssp-logo-light.svg"}
      alt="SSP"
      width={footer ? 63 : 68}
      height={footer ? 28 : 30}
      className={`block w-auto ${footer ? "h-7" : "h-[30px]"}`}
    />
  );
}

interface LayoutProps {
  children: React.ReactNode;
  transparentNav?: boolean;
  transparentNavDark?: boolean;
  creamShell?: boolean;
  /** Kept for the homepage call site; every public page now uses the dark site look. */
  darkNav?: boolean;
  /** Admin keeps the original cream workspace look. */
  admin?: boolean;
}

export function Layout({ children, creamShell = true, admin = false }: LayoutProps) {
  const darkNav = !admin;
  const [location] = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, isLoading } = useAuth();

  useEffect(() => {
    const metadata = getRouteMetadata(window.location.pathname);
    document.title = metadata.title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", metadata.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", metadata.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute("content", metadata.url);
    document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.setAttribute("content", metadata.image);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute("content", metadata.title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute("content", metadata.description);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]')?.setAttribute("content", metadata.image);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", metadata.url);

    posthog.capture("$pageview", { $current_url: window.location.href });
    if (typeof window.gtag !== "undefined") {
      window.gtag("event", "page_view", {
        page_path: window.location.pathname,
        page_title: document.title,
      });
    }
    setDrawerOpen(false);
    const hash = window.location.hash;
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      posthog.identify(user.id, {
        email: user.email ?? undefined,
        name: user.firstName ? `${user.firstName} ${user.lastName ?? ""}`.trim() : undefined,
        is_admin: isAdmin,
      });
    } else if (!isLoading) {
      posthog.reset();
    }
  }, [isLoading, isAuthenticated, user, isAdmin]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => location === href || (href !== "/" && location.startsWith(`${href}/`));

  return (
    <div className={`flex min-h-screen flex-col overflow-x-hidden font-sans ${darkNav ? "site-dark bg-paper text-ink" : creamShell ? "bg-paper text-ink" : "bg-panel text-cream"}`}>
      <header className={darkNav ? "sticky top-0 z-50 h-[84px] px-3 pt-3 sm:px-5" : "sticky top-0 z-50 border-b border-ink-hairline bg-paper/92 backdrop-blur-[14px]"}>
        <div
          className={
            darkNav
              ? "mx-auto flex h-[64px] max-w-[1320px] items-center justify-between gap-5 rounded-full border border-white/12 bg-[#0c0c0c]/80 pl-6 pr-2.5 text-white backdrop-blur-[14px]"
              : "ssp-container flex h-[60px] items-center justify-between gap-5 px-5 xl:h-[68px] lg:px-6"
          }
        >
          <Link href="/" data-testid="link-home" aria-label="SSP Deal Flow home">
            <Wordmark light={darkNav} />
          </Link>

          <nav className="hidden items-center gap-4 2xl:gap-[26px] xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                data-testid={`link-${label.toLowerCase().replaceAll(" ", "-")}`}
                className={`whitespace-nowrap text-[13px] font-semibold transition-colors ${isActive(href) ? "text-brand-accent" : darkNav ? "text-white/85 hover:text-white" : "text-ink-body hover:text-ink"}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link
              href="/qualify"
              data-testid="button-request-overview-nav"
              className={
                darkNav
                  ? "inline-flex min-h-11 items-center px-3 text-[13px] font-semibold text-white/85 transition-colors hover:text-white"
                  : "inline-flex min-h-11 items-center rounded-[var(--radius-button)] bg-ink px-5 py-[11px] text-[13px] font-semibold text-white transition-colors hover:bg-brand-accent"
              }
            >
              Request Info
            </Link>
            <Link
              href={isAuthenticated ? "/properties" : "/signin"}
              data-testid="button-login-nav"
              className={`inline-flex min-h-11 items-center bg-brand-accent px-5 py-[11px] text-[13px] font-semibold text-white transition-colors ${darkNav ? "rounded-full hover:bg-[#c9341f]" : "rounded-[var(--radius-button)] hover:bg-ink"}`}
            >
              {isAuthenticated ? "Member Access" : "Log In"}
            </Link>
          </div>

          <button
            type="button"
            data-testid="button-menu"
            aria-label={drawerOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((open) => !open)}
            className="relative flex size-11 flex-col items-center justify-center gap-[6px] xl:hidden"
          >
            <span className={`h-px w-5 ${darkNav ? "bg-white" : "bg-ink"} transition-transform duration-200 ${drawerOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 ${darkNav ? "bg-white" : "bg-ink"} transition-transform duration-200 ${drawerOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {drawerOpen ? (
        <div className="fixed inset-0 z-40 flex animate-[drawer-in_240ms_ease-out] flex-col bg-panel px-5 pb-[max(24px,env(safe-area-inset-bottom))] pt-[calc(60px+env(safe-area-inset-top))] xl:hidden">
          <nav className="flex flex-1 flex-col justify-center" aria-label="Mobile navigation">
            {NAV_ITEMS.map(([href, label], index) => (
              <Link
                key={href}
                href={href}
                data-testid={`mobile-link-${label.toLowerCase().replaceAll(" ", "-")}`}
                className={`flex min-h-14 items-center gap-5 border-b border-hairline-dark text-[22px] font-bold ${isActive(href) ? "text-brand-accent" : "text-cream"}`}
              >
                <span className="w-7 font-mono text-[10px] font-normal tracking-[0.1em] text-dim-dark">{String(index + 1).padStart(2, "0")}</span>
                {label}
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-[1fr_auto] gap-2">
          <Link
            href="/qualify"
            data-testid="button-request-overview-drawer"
            className="flex min-h-[52px] w-full items-center justify-center rounded-[var(--radius-button)] bg-paper px-4 text-sm font-semibold text-ink"
          >
            Request Info →
          </Link>
          <Link
            href={isAuthenticated ? "/properties" : "/signin"}
            data-testid="button-login-drawer"
            className="flex min-h-[52px] items-center justify-center rounded-[var(--radius-button)] bg-brand-accent px-4 text-sm font-semibold text-white"
          >
            {isAuthenticated ? "Member Access" : "Log In"}
          </Link>
          </div>
        </div>
      ) : null}

      <main className="flex-1 overflow-x-hidden">{children}</main>

      <footer className="bg-panel px-5 pb-10 pt-16 text-cream lg:px-6">
        <div className="ssp-container">
          <div className="grid gap-10 border-b border-hairline-dark pb-11 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <Wordmark footer />
              <p className="mb-[18px] mt-[18px] max-w-[340px] text-sm leading-[1.7] text-muted-dark">
                A division of Southern Specialty Properties, LLC. National residential foreclosure acquisition and renovation.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-dim-dark">Georgia LLC · Est. 2019</p>
            </div>
            {[
              { title: "Invest", links: [["/track-record", "Track Record"], ["/properties", "Current Inventory"], ["/qualify", "Request Info"]] },
              { title: "Company", links: [["/about", "About SSP"], ["/development", "Development"], ["/contact", "Contact"]] },
              { title: "Partners", links: [["/submit-a-deal", "Submit a Deal"], ["/privacy", "Privacy Policy"], ["/terms", "Terms"]] },
            ].map((column) => (
              <div key={column.title}>
                <p className="mb-[18px] text-[10px] font-semibold uppercase tracking-[0.12em] text-dim-dark">{column.title}</p>
                <div className="flex flex-col items-start gap-[11px]">
                  {column.links.map(([href, label]) => (
                    <Link
                      key={`${column.title}-${label}`}
                      href={href}
                      data-testid={`footer-link-${column.title.toLowerCase()}-${label.toLowerCase().replaceAll(" ", "-")}`}
                      className="text-sm text-muted-dark transition-colors hover:text-brand-accent"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-6 pt-7">
            <p className="max-w-[720px] text-xs leading-[1.7] text-dim-dark">{DISCLAIMERS.footer}</p>
            <p className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.1em] text-dim-dark">{OFFERING.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
