"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/components/cart-provider";

export default function CartPage() {
  const { items, removeItem, setQuantity } = useCart();
  const subtotal = items.reduce((sum,item) => sum + (item.product.price || 0) * item.quantity, 0);
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero compact"><p className="eyebrow light">Your Selection</p><h1>Shopping Cart</h1></section>
        {items.length === 0 ? (
          <section className="empty-cart"><h2>Your cart is empty.</h2><p>Explore live cattle, goats, and ranch-direct beef packages.</p><Link className="button green" href="/shop">CONTINUE SHOPPING</Link></section>
        ) : (
          <section className="cart-section">
            <div className="cart-items">
              <div className="cart-header"><span>Product</span><span>Quantity</span><span>Subtotal</span></div>
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <div className="cart-product"><Image src={product.image} alt={product.imageAlt} width={110} height={90} sizes="110px" /><div><p>{product.category}</p><h2>{product.name}</h2><strong>${(product.price || 0).toLocaleString("en-US")} each</strong></div></div>
                  <div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(product.id, quantity - 1)} disabled={quantity <= 1}><Minus size={14}/></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock}><Plus size={14}/></button></div>
                  <div className="cart-subtotal"><strong>${((product.price || 0)*quantity).toLocaleString("en-US")}</strong><button onClick={() => removeItem(product.id)}><Trash2 size={14}/> Remove</button></div>
                </article>
              ))}
            </div>
            <aside className="order-summary"><h2>Order Summary</h2><div><span>Subtotal</span><strong>${subtotal.toLocaleString("en-US")}</strong></div><div><span>Estimated processing</span><strong>Confirmed individually</strong></div><div><span>Estimated delivery</span><strong>Confirmed individually</strong></div><div><span>Applicable taxes</span><strong>Calculated at checkout</strong></div><div className="summary-total"><span>Order Total</span><strong>${subtotal.toLocaleString("en-US")}<small>Base subtotal</small></strong></div><Link className="button green checkout-button" href="/checkout">PROCEED TO CHECKOUT</Link><Link className="continue-link" href="/shop">Continue shopping</Link></aside>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
