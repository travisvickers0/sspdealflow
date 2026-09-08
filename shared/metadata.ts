export const SITE_URL = "https://sspdealflow.com";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/og-fund.jpg`;

export const DEFAULT_DESCRIPTION =
  "SSP Capital Fund I is raising $10M in 12% secured promissory notes backed by houses the Fund owns free and clear. 824 exits since 2015. Verified accredited investors only.";

export interface RouteMetadata {
  title: string;
  description: string;
  image: string;
  url: string;
}

export function getRequestPathname(request: { originalUrl: string }): string {
  return new URL(request.originalUrl, SITE_URL).pathname;
}

const ROUTE_TITLES: Record<string, string> = {
  "/": "SSP Capital Fund I — 12% Secured Notes | SSP Deal Flow",
  "/fund": "SSP Capital Fund I — The Fund | SSP Deal Flow",
  "/track-record": "Track Record | SSP Deal Flow",
  "/about": "About | SSP Deal Flow",
  "/properties": "Current Inventory | SSP Deal Flow",
  "/qualify": "Request the Overview | SSP Deal Flow",
  "/contact": "Contact | SSP Deal Flow",
};

export function getRouteMetadata(pathname: string): RouteMetadata {
  const normalizedPath = pathname !== "/" ? pathname.replace(/\/+$/, "") : pathname;

  return {
    title: ROUTE_TITLES[normalizedPath] ?? "SSP Deal Flow",
    description: DEFAULT_DESCRIPTION,
    image: SOCIAL_IMAGE_URL,
    url: `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`,
  };
}