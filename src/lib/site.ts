const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yazed-alashkar.vercel.app";

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "");

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}
