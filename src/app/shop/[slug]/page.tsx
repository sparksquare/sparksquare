import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AddToCart } from "@/components/add-to-cart";
import { products } from "@/lib/products";
import { ProductGallery } from "@/components/product-gallery";
import { ZipAvailabilityChecker } from "@/components/zip-availability-checker";

export function generateStaticParams() {
  const params = products.map((product) => ({ slug: product.slug }));
  return params.length > 0 ? params : [{ slug: "__catalogue_empty__" }];
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug:string }> }) {
  return (
    <Suspense fallback={<main className="detail-section" aria-busy="true"><p>Loading product details…</p></main>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: { params: Promise<{ slug:string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const beef = product.category === "Half Beef" || product.category === "Full Beef";
  return (
    <>
      <SiteHeader />
      <main>
        <section className="detail-section">
          <Link className="back-link" href="/shop"><ArrowLeft size={16} /> BACK TO SHOP</Link>
          <div className="detail-grid">
            <ProductGallery product={product} />
            <div className="detail-info"><p className="species">{product.category}</p><h1>{product.name}</h1><p className="detail-id">Product ID: {product.id.toUpperCase()}</p><div className="detail-price">{product.price ? `$${product.price.toLocaleString("en-US")}` : "Request a Quote"}{product.priceLabel && <small>{product.priceLabel}</small>}</div>
              {beef ? <dl className="detail-specs"><div><dt>Hanging weight</dt><dd>{product.hangingWeight}</dd></div><div><dt>Packaged weight</dt><dd>{product.packagedWeight}</dd></div></dl> : <dl className="detail-specs"><div><dt>Breed</dt><dd>{product.breed}</dd></div><div><dt>Age</dt><dd>{product.age}</dd></div><div><dt>Gender</dt><dd>{product.sex}</dd></div><div><dt>Weight</dt><dd>{product.weight}</dd></div><div><dt>Identification</dt><dd>{product.identification}</dd></div></dl>}
              <p className="detail-description">{product.description}</p>
              {beef && <div className="beef-info"><h3>Processing &amp; Packaging</h3><p>{product.processing}</p><p>Processing charges are not included unless confirmed in writing. Collection or delivery arrangements and costs are confirmed individually.</p></div>}
              <p className="location"><MapPin size={16} /> Texas, USA</p>
              <AddToCart product={product} label={beef ? `ADD ${product.name.toUpperCase()} TO CART` : "ADD TO CART"} />
            </div>
          </div>
        </section>
        <ZipAvailabilityChecker />
      </main>
      <SiteFooter />
    </>
  );
}
