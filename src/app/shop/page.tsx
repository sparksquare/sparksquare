import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZipAvailabilityChecker } from "@/components/zip-availability-checker";
import { products } from "@/lib/products";
import { AddToCart } from "@/components/add-to-cart";

const categories = [
  ["All Products", ""],
  ["Cows & Cattle", "Cows"],
  ["Goats", "Goats"],
  ["Half Beef", "Half Beef"],
  ["Full Beef", "Full Beef"],
];

export default function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string; search?: string; min?: string; max?: string; sort?: string }> }) {
  return <Suspense fallback={<main className="catalogue-section"><p>Loading shop…</p></main>}><ShopContent searchParams={searchParams} /></Suspense>;
}

async function ShopContent({ searchParams }: { searchParams: Promise<{ category?: string; search?: string; min?: string; max?: string; sort?: string }> }) {
  const params = await searchParams;
  const selectedCategory = params.category || "";
  const search = (params.search || "").trim().toLowerCase();
  const min = Number.isFinite(Number(params.min)) && params.min ? Number(params.min) : null;
  const max = Number.isFinite(Number(params.max)) && params.max ? Number(params.max) : null;

  let displayed = products.filter((product) => {
    const categoryMatches = !selectedCategory || product.category === selectedCategory;
    const textMatches = !search || [product.name, product.category, product.id].some((value) => value.toLowerCase().includes(search));
    const priceMatches = (min === null || (product.price || 0) >= min) && (max === null || (product.price || 0) <= max);
    return categoryMatches && textMatches && priceMatches;
  });

  if (params.sort === "price-low") displayed = [...displayed].sort((a, b) => (a.price || 0) - (b.price || 0));
  if (params.sort === "price-high") displayed = [...displayed].sort((a, b) => (b.price || 0) - (a.price || 0));
  if (params.sort === "name") displayed = [...displayed].sort((a, b) => a.name.localeCompare(b.name));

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
          <aside className="shop-filter-panel">
            <nav className="shop-categories" aria-label="Product categories">
            {categories.map(([label, category]) => {
              const href = category ? `/shop?category=${encodeURIComponent(category)}` : "/shop";
              const active = selectedCategory === category;
              return <Link key={label} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
            })}
            </nav>
            <form className="shop-filter-form" action="/shop" method="get">
              {selectedCategory && <input type="hidden" name="category" value={selectedCategory} />}
              <label>Search<input name="search" type="search" defaultValue={params.search || ""} placeholder="Name or category" /></label>
              <div className="shop-price-range">
                <label>Min<input name="min" type="number" min="0" step="1" defaultValue={params.min || ""} /></label>
                <label>Max<input name="max" type="number" min="0" step="1" defaultValue={params.max || ""} /></label>
              </div>
              <label>Sort<select name="sort" defaultValue={params.sort || "featured"}><option value="featured">Featured</option><option value="price-low">Price low-high</option><option value="price-high">Price high-low</option><option value="name">Name A-Z</option></select></label>
              <button className="button green" type="submit">APPLY</button>
              <Link className="shop-clear" href="/shop">Clear All</Link>
            </form>
          </aside>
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
                    <Link className="inventory-image" href={`/shop/${product.slug}`}>
                      <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                      <span className="representative-photo-label">Representative image</span>
                    </Link>
                    <div className="inventory-body">
                      <p className="species">{product.category}</p>
                      <h3><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
                      <strong className="shop-card-price">${(product.price || 0).toLocaleString("en-US")}</strong>
                      {product.priceLabel && <p className="shop-card-note">{product.priceLabel}</p>}
                      <div className="shop-card-actions">
                        <Link className="button outline-dark" href={`/shop/${product.slug}`}>VIEW DETAILS</Link>
                        <AddToCart product={product} />
                      </div>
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
