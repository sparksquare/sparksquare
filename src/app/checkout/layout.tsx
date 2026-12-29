import Link from "next/link";
import { headers } from "next/headers";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { businessConfig } from "@/lib/business-config";
import { getTrustedCountry } from "@/lib/location";

export default function CheckoutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Suspense fallback={<main className="access-notice"><p>Checking checkout availability…</p></main>}><CheckoutCountryGate>{children}</CheckoutCountryGate></Suspense>;
}

async function CheckoutCountryGate({ children }: Readonly<{ children: React.ReactNode }>) {
  const country = getTrustedCountry({ headers: await headers() });
  if (!country || country === "US") return children;

  return (
    <>
      <SiteHeader />
      <main className="access-notice">
        <p className="eyebrow">{businessConfig.displayName}</p>
        <h1>Online checkout is currently available only within the United States.</h1>
        <p>This restriction is based on request location, not citizenship. Contact the ranch with questions.</p>
        <Link className="button green" href="/contact">CONTACT THE RANCH</Link>
      </main>
      <SiteFooter />
    </>
  );
}
