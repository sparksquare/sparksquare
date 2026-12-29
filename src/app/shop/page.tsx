import Link from "next/link";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZipAvailabilityChecker } from "@/components/zip-availability-checker";
import { products } from "@/lib/products";

const categories = [
  ["All Products", ""],
  ["Cows & Cattle", "Cows"],
  ["Goats", "Goats"],
  ["Half Beef", "Half Beef"],
  ["Full Beef", "Full Beef"],
];

export default function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  return <Suspense fallback={<main className="catalogue-section"><p>Loading shop…</p></main>}><ShopContent searchParams={searchParams} /></Suspense>;
}

async function ShopContent({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  const selectedCategory = params.category || "";
  const displayed = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <p className="eyebrow light">Spark Square Farms Store</p>
          <h1>SHOP QUALITY LIVESTOCK &amp; PREMIUM BEEF</h1>
          <p>Explore our available cattle, goats and beef selections. Find the right product, review its details and place your order online.</p>
        </section>
        <section className="catalogue-section store-page">
          <nav className="shop-categories" aria-label="Product categories">
            {categories.map(([label, category]) => {
              const href = category ? `/shop?category=${encodeURIComponent(category)}` : "/shop";
              const active = selectedCategory === category;
              return <Link key={label} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
            })}
          </nav>
          <div className="catalogue-results">
            <div className="results-heading">
              <h2>{categories.find(([, category]) => category === selectedCategory)?.[0] || "All Products"}</h2>
              <span>{displayed.length} {displayed.length === 1 ? "product" : "products"}</span>
            </div>
            {displayed.length === 0 ? (
              <div className="empty-inventory">
                <p className="eyebrow">Current catalogue</p>
                <h2>NEW LIVESTOCK ARRIVALS COMING SOON</h2>
                <p>Contact our ranch for current availability.</p>
                <Link className="button green" href="/contact">CONTACT THE RANCH</Link>
              </div>
            ) : (
              <div className="inventory-grid catalogue-grid">
                {displayed.map((product) => (
                  <article className="inventory-card" key={product.id}>
                    <div className="inventory-body">
                      <p className="species">{product.category}</p>
                      <h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
        <ZipAvailabilityChecker />
      </main>
      <SiteFooter />
    </>
  );
}
