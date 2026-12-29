import Link from "next/link";
import { businessConfig } from "@/lib/business-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">SF</span>
            <span><strong>SPARK SQUARE FARMS</strong><small>{businessConfig.openStatus}</small></span>
          </Link>
          <p>{businessConfig.onlineOrdersMessage}. This does not indicate that collection, transport, processing, or customer support is available at all hours.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/shop">Shop</Link>
          <Link href="/about">About Us</Link>
          <Link href="/gallery">Ranch Gallery</Link>
          <Link href="/buying-process">Buying Process</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <p>{businessConfig.location}</p>
          <a href={`mailto:${businessConfig.supportEmail}`}>{businessConfig.supportEmail}</a>
          <Link href="/contact">Send an Enquiry</Link>
        </div>
        <div>
          <h3>Policies</h3>
          <Link href="/policies/privacy">Privacy Policy</Link>
          <Link href="/policies/terms">Terms &amp; Conditions</Link>
          <Link href="/policies/refunds">Refund &amp; Cancellation</Link>
          <Link href="/policies/delivery">Delivery &amp; Collection</Link>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 Spark Square Farms</span><span>{businessConfig.location}</span></div>
    </footer>
  );
}
