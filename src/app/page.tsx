import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/motion-system";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZipAvailabilityChecker } from "@/components/zip-availability-checker";
import { businessConfig } from "@/lib/business-config";
import { beefProducts } from "@/lib/products";

const categories = [
  { name: "Cows & Cattle", href: "/shop?category=Cows", image: "/images/category-cattle.jpg", alt: "Cattle in a pasture" },
  { name: "Goats", href: "/shop?category=Goats", image: "/images/category-goats.jpg", alt: "Goats grazing in open countryside" },
  { name: "Half Beef", href: "/shop?category=Half%20Beef", image: "/images/category-half-beef.jpg", alt: "Representative beef selection" },
  { name: "Full Beef", href: "/shop?category=Full%20Beef", image: "/images/category-full-beef.jpg", alt: "Representative beef selection" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-photo">
            <Image src="/images/home-cattle-hero.jpg" alt="Representative image of cattle grazing on a ranch" fill priority sizes="100vw" />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <MotionReveal onView={false}>
              <p className="eyebrow light">{businessConfig.location} · {businessConfig.openStatus}</p>
            </MotionReveal>
            <MotionReveal onView={false} delay={0.07}>
              <h1>Quality Livestock &amp; Premium Beef.</h1>
            </MotionReveal>
            <MotionReveal onView={false} delay={0.14}>
              <p className="hero-copy">{businessConfig.onlineOrdersMessage}. Contact the ranch to confirm current availability and purchase details.</p>
            </MotionReveal>
            <MotionReveal onView={false} delay={0.21}>
              <div className="hero-actions">
                <Link className="button primary" href="/shop">SHOP NOW</Link>
                <Link className="button outline" href="/contact">CONTACT OUR RANCH</Link>
              </div>
            </MotionReveal>
          </div>
          <span className="hero-image-note">Representative image</span>
        </section>

        <section className="section category-section">
          <div className="section-heading centered">
            <p className="eyebrow">Spark Square Farms</p>
            <h2>Cattle, Goats &amp; Beef</h2>
          </div>
          <div className="category-grid store-categories">
            {categories.map(({ name, href, image, alt }) => (
              <Link className="category-card category-card-image" href={href} key={href}>
                <Image src={image} alt={`Representative image: ${alt}`} fill sizes="(max-width: 760px) 50vw, (max-width: 1000px) 33vw, 25vw" />
                <span className="category-overlay" aria-hidden="true" />
                <h3>{name}</h3>
                <ArrowRight className="category-arrow" size={20} />
                <span className="representative-photo-label">Representative image</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section inventory-section">
          <div className="beef-home-heading">
            <p className="eyebrow">Beef packages</p>
            <h2>Fixed-Price Beef Packages</h2>
          </div>
          <div className="beef-home-grid">
            {beefProducts.map((product) => (
              <article className="beef-home-card" key={product.id}>
                <Link className="beef-home-image" href={`/shop/${product.slug}`}>
                  <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 760px) 100vw, 25vw" />
                  <span className="representative-photo-label">Representative image</span>
                </Link>
                <p>{product.category}</p>
                <h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
                <strong>${product.price?.toLocaleString("en-US")}</strong>
                <Link className="button green" href={`/shop/${product.slug}`}>VIEW DETAILS</Link>
              </article>
            ))}
          </div>
        </section>

        <ZipAvailabilityChecker />

        <section className="final-cta">
          <p className="eyebrow light">{businessConfig.openStatus}</p>
          <h2>{businessConfig.onlineOrdersMessage}</h2>
          <p>This online status does not mean collection, transport, processing, or customer support is available at all hours.</p>
          <div><Link className="button primary" href="/contact">CONTACT THE RANCH</Link></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
