import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function UnitedStatesOnlyPage() {
  return (
    <>
      <SiteHeader />
      <main className="access-notice">
        <p className="eyebrow">Spark Square Farms</p>
        <h1>Welcome to Spark Square Farms. Our online store currently serves customers within the United States only.</h1>
        <p>This restriction is based on the location of the request, not citizenship.</p>
        <Link className="button green" href="/contact">CONTACT THE RANCH</Link>
      </main>
      <SiteFooter />
    </>
  );
}
