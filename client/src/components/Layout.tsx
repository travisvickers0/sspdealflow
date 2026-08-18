import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { posthog } from "@/lib/posthog";

function NavLogo({ dark = false }: { dark?: boolean }) {
  const textColor = dark ? "#0d0c0b" : "#f0ebe3";
  const letter = {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "22px",
    fontWeight: "400",
    lineHeight: "1",
  } as const;
  return (
    <span className="flex items-baseline gap-0 flex-shrink-0" data-testid="link-home">
      <span style={{ ...letter, color: "#e8432d" }}>[</span>
      <span style={{ ...letter, color: textColor, letterSpacing: "0.08em", padding: "0 2px" }}>SSP DEAL FLOW</span>
      <span style={{ ...letter, color: "#e8432d" }}>]</span>
    </span>
  );
}

function FooterLogo() {
  const letter = {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "17px",
    fontWeight: "400",
    lineHeight: "1",
  } as const;
  return (
    <span className="flex items-baseline gap-0 flex-shrink-0">
      <span style={{ ...letter, color: "#e8432d" }}>[</span>
      <span style={{ ...letter, color: "#f0ebe3", letterSpacing: "0.08em", padding: "0 2px" }}>SSP DEAL FLOW</span>
      <span style={{ ...letter, color: "#e8432d" }}>]</span>
    </span>
  );
}

interface LayoutProps {
  children: React.ReactNode;
  transparentNav?: boolean;
  transparentNavDark?: boolean;
  creamShell?: boolean;
}

export function Layout({ children, transparentNav = false, transparentNavDark = false, creamShell = false }: LayoutProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const { user, isAuthenticated, isAdmin, isLoading } = useAuth();

  useEffect(() => {
    posthog.capture("$pageview", {
      $current_url: window.location.href,
    });

    if (typeof window.gtag !== "undefined") {
      window.gtag("event", "page_view", {
        page_path: window.location.pathname,
        page_title: document.title,
      });
    }

    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      posthog.identify(user.id, {
        email: user.email ?? undefined,
        name: user.firstName
          ? `${user.firstName} ${user.lastName ?? ""}`.trim()
          : undefined,
        is_admin: isAdmin,
      });
    }
    if (!isLoading && !isAuthenticated) {
      posthog.reset();
    }
  }, [isLoading, isAuthenticated, user, isAdmin]);

  useEffect(() => {
    if (!transparentNav && !transparentNavDark) {
      setNavScrolled(false);
      return;
    }
    const onScroll = () => {
      setNavScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      setNavScrolled(false);
    };
  }, [transparentNav, transparentNavDark]);

  const isDarkText = transparentNavDark && !navScrolled;
  const usesCreamChrome = isDarkText || creamShell || transparentNavDark;

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center text-[13px] font-semibold transition-colors whitespace-nowrap ${
      usesCreamChrome
        ? active
          ? "text-[#e8432d]"
          : "text-[rgba(13,12,11,0.62)] hover:text-[#0d0c0b]"
        : active
          ? "text-[#e8432d]"
          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
    }`;

  const mobileNavLinkClass = (active: boolean) =>
    `text-sm font-medium py-3 px-4 rounded-full transition-all ${
      active
        ? "bg-[#e8432d] text-white shadow-[0_8px_24px_rgba(232,67,45,0.22)]"
        : usesCreamChrome
          ? "text-[rgba(13,12,11,0.5)] hover:text-[#0d0c0b]"
          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
    }`;

  return (
    <div
      className={`min-h-screen flex flex-col font-sans overflow-x-hidden ${
        creamShell ? "bg-[var(--cream-base)] text-[var(--cream-ink)]" : "bg-background text-foreground"
      }`}
    >
      <header
        className={`sticky top-0 z-50 w-full pt-[env(safe-area-inset-top)] ${
          (transparentNav || transparentNavDark) && !navScrolled
            ? transparentNavDark
              ? "border-b border-[rgba(13,12,11,0.10)] bg-[rgba(247,244,239,0.92)] backdrop-blur-[14px]"
              : "border-b border-transparent bg-transparent"
            : creamShell || transparentNavDark
              ? "border-b border-[rgba(13,12,11,0.10)] bg-[rgba(247,244,239,0.92)] backdrop-blur-[14px]"
            : "border-b border-[var(--line)] bg-[rgba(15,14,13,0.92)] backdrop-blur-[16px]"
        }`}
        style={{ transition: "background 0.5s, border-color 0.5s, backdrop-filter 0.5s" }}
      >
        <div className="max-w-[1360px] mx-auto relative flex h-[68px] items-center justify-between px-6 gap-6">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-0 flex-shrink-0">
              <NavLogo dark={isDarkText || usesCreamChrome} />
            </Link>
          </div>
          <div className="hidden lg:flex items-center gap-[26px] absolute left-1/2 -translate-x-1/2">
            {[
              ["/properties", "Deals"],
              ["/track-record", "Track Record"],
              ["/how-it-works", "How It Works"],
              ["/about", "About"],
              ["/development", "Development"],
              ["/submit-a-deal", "Submit a Deal"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className={navLinkClass(location === href || location.startsWith(`${href}/`))}>
                {label}
              </Link>
            ))}
          </div>
          <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3 ml-auto">
            {!isLoading && isAuthenticated ? (
              <a href="/api/logout" className="hidden sm:block">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`cursor-pointer gap-2 transition-colors ${usesCreamChrome ? "text-[rgba(13,12,11,0.6)] hover:text-[#0d0c0b]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </Button>
              </a>
            ) : null}
            <Link
              href="/qualify"
              data-testid="button-request-access"
              className="hidden sm:inline-flex bg-[#0d0c0b] hover:bg-[#e8432d] text-white font-semibold text-[13px] px-5 py-[11px] rounded-[12px] whitespace-nowrap transition-colors"
            >
              Request Access
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className={`lg:hidden h-9 w-9 cursor-pointer active:scale-95 ${usesCreamChrome || isDarkText ? "text-[#0d0c0b]" : "text-[var(--text-secondary)]"}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`lg:hidden backdrop-blur-lg animate-in slide-in-from-top-2 duration-200 ${
              usesCreamChrome
                ? "border-t border-[var(--cream-border)] bg-[rgba(247,244,239,0.98)]"
                : "border-t border-[var(--line)] bg-[rgba(15,14,13,0.96)]"
            }`}
          >
            <nav className="max-w-[1360px] mx-auto px-6 py-4 flex flex-col gap-1">
              {[
                ["/properties", "Deals"],
                ["/track-record", "Track Record"],
                ["/how-it-works", "How It Works"],
                ["/about", "About"],
                ["/development", "Development"],
                ["/submit-a-deal", "Submit a Deal"],
                ["/contact", "Contact"],
                ["/qualify", "Request Access"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileNavLinkClass(location === href)}
                >
                  {label}
                </Link>
              ))}
              <div className={`my-2 ${usesCreamChrome ? "border-t border-[var(--cream-border)]" : "border-t border-[var(--line)]"}`} />
              {isAuthenticated ? (
                <a href="/api/logout" className="w-full">
                  <Button
                    variant="ghost"
                    className={`w-full justify-center cursor-pointer active:scale-95 gap-2 ${
                      usesCreamChrome
                        ? "text-[rgba(13,12,11,0.6)] hover:text-[#0d0c0b]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <LogOut className="h-4 w-4" />
                    Log out
                  </Button>
                </a>
              ) : (
                <a href="/signin" className="w-full">
                  <Button
                    className={`w-full justify-center cursor-pointer active:scale-95 h-9 rounded-[12px] px-5 bg-transparent text-[13px] font-medium transition-all ${
                      usesCreamChrome
                        ? "border border-[rgba(13,12,11,0.15)] text-[rgba(13,12,11,0.6)] hover:border-[rgba(13,12,11,0.3)] hover:text-[#0d0c0b]"
                        : "border border-[var(--line-light)] text-[var(--text-secondary)] hover:border-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Sign in
                  </Button>
                </a>
              )}
            </nav>
          </div>
        )}
      </header>
      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>
      <footer className="bg-[#0f0e0d] px-6 pt-16 pb-10">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10 pb-11 border-b border-[#2a2724]">
            <div>
              <div className="mb-[18px]">
                <FooterLogo />
              </div>
              <p className="text-[14px] leading-[1.7] text-[#a89e91] m-0 mb-[18px] max-w-[340px] text-pretty">
                A division of Southern Specialty Properties, LLC. National foreclosure acquisition and renovation.
                Deal-by-deal joint ventures with accredited investors.
              </p>
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6b6158] m-0">Georgia LLC · Est. 2019</p>
            </div>
            {[
              {
                title: "Invest",
                links: [
                  ["/properties", "Open Deals"],
                  ["/track-record", "Track Record"],
                  ["/how-it-works", "How It Works"],
                  ["/qualify", "Request Access"],
                ],
              },
              {
                title: "Company",
                links: [
                  ["/about", "About SSP"],
                  ["/development", "Development"],
                  ["/contact", "Contact"],
                ],
              },
              {
                title: "Partners",
                links: [
                  ["/submit-a-deal", "Submit a Deal"],
                  ["/contact", "Privacy Policy"],
                  ["/contact", "Terms"],
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#6b6158] mb-[18px]">
                  {col.title}
                </div>
                <div className="flex flex-col gap-[11px] items-start">
                  {col.links.map(([href, label]) => (
                    <Link
                      key={`${col.title}-${label}`}
                      href={href}
                      className="text-[14px] text-[#a89e91] hover:text-[#e8432d] transition-colors"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-7 flex justify-between gap-6 flex-wrap">
            <p className="text-[12px] leading-[1.7] text-[#6b6158] m-0 max-w-[720px] text-pretty">
              Past results are not indicative of future performance. Real estate investment involves risk, including loss
              of principal. Nothing on this site is an offer to sell or a solicitation of an offer to buy any security.
              Investment opportunities are available to verified accredited investors only.
            </p>
            <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6b6158] m-0 whitespace-nowrap">
              © 2026 Southern Specialty Properties
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
