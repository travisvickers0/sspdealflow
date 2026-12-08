export const SITE_URL = "https://sspdealflow.com";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/og-fund.jpg`;

export const DEFAULT_DESCRIPTION =
  "Southern Specialty Properties acquires and renovates distressed homes nationwide. Accredited investors join one deal at a time, see every number, and split the profit at sale.";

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
  "/": "SSP Deal Flow — Real Estate Deals for Accredited Investors",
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