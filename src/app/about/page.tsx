import Link from "next/link";
import Image from "next/image";
import { MotionReveal } from "@/components/motion-system";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { businessConfig } from "@/lib/business-config";

const products = [
  { name: "Cows & Cattle", href: "/cows", image: "/images/category-cattle.jpg", alt: "Cattle in a pasture" },
  { name: "Goats", href: "/goats", image: "/images/category-goats.jpg", alt: "Goats grazing in open countryside" },
  { name: "Half Beef", href: "/half-beef", image: "/images/category-half-beef.jpg", alt: "Representative beef selection" },
  { name: "Full Beef", href: "/full-beef", image: "/images/category-full-beef.jpg", alt: "Representative beef selection" },
];

const orderSteps = [
  ["01", "Choose", "Browse the livestock and beef categories to see what you are interested in."],
  ["02", "Request an order", "Contact the ranch to ask about current availability and purchase details."],
  ["03", "Get confirmation", "The ranch confirms the product, price, and arrangements with you before accepting an order."],
  ["04", "Collection or delivery", "Agree on the collection or delivery plan with the ranch before setting out or receiving an order."],
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero about-hero">
          <Image src="/images/about-landscape.jpg" alt="Representative image of cattle on open pasture" fill priority sizes="100vw" />
          <div className="page-hero-shade" aria-hidden="true" />
          <MotionReveal onView={false} className="about-hero-copy">
            <p className="eyebrow light">About Spark Square Farms</p>
            <h1>Rooted in Texas. Focused on Livestock &amp; Beef.</h1>
            <p>Spark Square Farms is based in Texas, USA. Explore our livestock and beef selections, then contact the ranch to confirm current availability and arrangements.</p>
          </MotionReveal>
          <span className="hero-image-note">Representative image</span>
        </section>

        <section className="section about-introduction">
          <MotionReveal className="about-introduction-copy">
            <p className="eyebrow">{businessConfig.location}</p>
            <h2>About Spark Square Farms</h2>
            <p>We offer cows and cattle, goats, half beef, and full beef. Product availability, pricing, and fulfillment details are confirmed with the ranch before an order is accepted.</p>
          </MotionReveal>
          <MotionReveal delay={0.08} className="about-introduction-image">
            <Image src="/images/about-livestock.jpg" alt="Representative image of cattle standing together in a pasture" fill sizes="(max-width: 760px) 100vw, 48vw" />
            <span className="representative-photo-label">Representative image</span>
          </MotionReveal>
        </section>

        <section className="section about-products">
          <MotionReveal className="section-heading centered">
            <p className="eyebrow">What we offer</p>
            <h2>Livestock &amp; Beef</h2>
          </MotionReveal>
          <div className="about-product-grid">
            {products.map((product, index) => (
              <MotionReveal key={product.href} delay={index * 0.05} className="about-product-card">
                <Link href={product.href}>
                  <div className="about-product-image">
                    <Image src={product.image} alt={`Representative image: ${product.alt}`} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw" />
                    <span className="representative-photo-label">Representative image</span>
                  </div>
                  <h3>{product.name}</h3>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </section>

        <section className="section about-ordering">
          <MotionReveal className="section-heading centered">
            <p className="eyebrow">A clear next step</p>
            <h2>How Ordering Works</h2>
          </MotionReveal>
          <div className="about-order-steps">
            {orderSteps.map(([number, title, description], index) => (
              <MotionReveal key={number} delay={index * 0.05} className="about-order-step">
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </MotionReveal>
            ))}
          </div>
        </section>

        <section className="about-open-status">
          <p className="eyebrow light">{businessConfig.openStatus}</p>
          <h2>Online Orders Accepted Around the Clock</h2>
          <p>This refers to online enquiries and orders only. It does not mean collection, transport, processing, or customer support is available at all hours.</p>
        </section>

        <section className="about-contact">
          <MotionReveal>
            <p className="eyebrow">Contact Spark Square Farms</p>
            <h2>Questions about current availability?</h2>
            <p><a href={`mailto:${businessConfig.supportEmail}`}>{businessConfig.supportEmail}</a></p>
            <div className="about-contact-actions">
              <Link className="button green" href="/shop">SHOP</Link>
              <Link className="button outline-dark" href="/contact">CONTACT</Link>
            </div>
          </MotionReveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
