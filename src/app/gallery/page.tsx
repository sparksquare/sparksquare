import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow light">Ranch Gallery</p>
          <h1>Ranch Photography Coming Soon</h1>
          <p>Photos will be added after they are supplied and verified by Spark Square Farms.</p>
        </section>
        <section className="gallery-empty">
          <p>No ranch or product photos have been supplied for publication.</p>
          <Link className="button green" href="/contact">CONTACT THE RANCH</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
