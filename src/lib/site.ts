const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://yazedalashkar-silver-guacamole.vercel.app";

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "");

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}
