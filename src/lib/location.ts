import { lookup, reverse } from "node:dns/promises";
import { isIP } from "node:net";

export function getTrustedCountry(request: { headers: Headers }) {
  if (process.env.VERCEL !== "1") return null;
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  return country && /^[A-Z]{2}$/.test(country) ? country : null;
}

export async function isVerifiedSearchCrawler(request: { headers: Headers }) {
  if (process.env.VERCEL !== "1") return false;

  const userAgent = request.headers.get("user-agent") || "";
  const isGoogle = /googlebot/i.test(userAgent);
  const isBing = /bingbot/i.test(userAgent);
  if (!isGoogle && !isBing) return false;

  const ip = request.headers.get("x-real-ip")?.trim();
  if (!ip || !isIP(ip)) return false;

  try {
    const hostnames = await reverse(ip);
    for (const hostname of hostnames) {
      const normalized = hostname.toLowerCase().replace(/\.$/, "");
      const verifiedDomain = isGoogle
        ? normalized.endsWith(".googlebot.com") || normalized.endsWith(".google.com")
        : normalized.endsWith(".search.msn.com");
      if (!verifiedDomain) continue;

      const addresses = await lookup(normalized, { all: true, verbatim: true });
      if (addresses.some((address) => address.address === ip)) return true;
    }
  } catch (error) {
    console.warn("Search crawler DNS verification failed.", error);
  }

  return false;
}
