"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useCart } from "@/components/cart-provider";
import { SelectField, TextAreaField, TextField } from "@/components/form-controls";
import { ZipAvailabilityChecker } from "@/components/zip-availability-checker";
import { checkoutReady } from "@/lib/business-config";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const router = useRouter();
  const [submitting,setSubmitting] = useState(false);
  const [error,setError] = useState("");
  const subtotal = items.reduce((sum,item) => sum + (item.product.price || 0) * item.quantity, 0);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) { setError("Your cart is empty."); return; }
    setSubmitting(true); setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (!data.terms) { setError("Please agree to the livestock sales and purchase terms."); setSubmitting(false); return; }
    try {
      const response = await fetch("/api/orders",{method:"POST",headers:{ "Content-Type":"application/json" },body:JSON.stringify({ customer:data, items:items.map(({product,quantity})=>({id:product.id,quantity})) })});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to place order.");
      clearCart();
      sessionStorage.setItem("spark-square-order",JSON.stringify({...result,customer:data,items}));
      router.push(`/order-confirmation/${result.orderNumber}`);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to place order."); setSubmitting(false); }
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero compact"><p className="eyebrow light">Secure Checkout</p><h1>Checkout</h1></section>
        {items.length > 0 && <div className="checkout-progress" aria-label="Checkout progress"><span className="complete">1 <small>Cart</small></span><i/><span className="active">2 <small>Details</small></span><i/><span>3 <small>Confirmation</small></span></div>}
        {!checkoutReady ? <CheckoutPaused /> : items.length === 0 ? <section className="empty-cart"><h2>Your cart is empty.</h2><Link className="button green" href="/shop">RETURN TO SHOP</Link><ZipAvailabilityChecker /></section> :
        <section className="checkout-section">
          <form className="checkout-form" onSubmit={submit} aria-busy={submitting}>
            <h2>Customer Information</h2>
            <div className="form-row">
              <TextField label="Full Name" name="name" autoComplete="name" required />
              <TextField label="Email Address" name="email" type="email" autoComplete="email" required />
              <TextField label="Phone Number" name="phone" type="tel" autoComplete="tel" required />
              <TextField label="Street Address" name="address" autoComplete="street-address" required />
              <TextField label="City" name="city" autoComplete="address-level2" required />
              <TextField label="State" name="state" autoComplete="address-level1" required />
              <TextField label="ZIP Code" name="zip" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" required />
            </div>
            <h2>Order Details</h2>
            <div className="form-row">
              <SelectField label="Collection or Delivery" name="preference" required>
                <option value="Collection">Collection</option>
                <option value="Delivery">Delivery</option>
              </SelectField>
              <TextField
                label="Preferred Date"
                name="date"
                type="date"
                onFocus={(event) => {
                  event.currentTarget.min = new Date().toISOString().slice(0, 10);
                }}
              />
            </div>
            <TextAreaField label="Additional Instructions" name="instructions" rows={5} placeholder="Add any special instructions about your order, collection or delivery..." />
            <h2>Payment</h2><p>Payment is not configured on this website. Do not send payment details or funds through checkout.</p>
            <label className="terms-check"><input type="checkbox" name="terms" value="accepted"/> I have reviewed and agree to the livestock sales and purchase terms.</label>
            {error && <p className="form-error" role="alert">{error}</p>}<button className="button green submit-button" disabled={submitting} data-loading={submitting}><span>{submitting ? "PLACING ORDER…" : "PLACE ORDER"}</span></button>
          </form>
          <aside className="order-summary"><h2>Order Summary</h2>{items.map(({product,quantity})=><div className="summary-product" key={product.id}><Image src={product.image} alt={product.imageAlt} width={52} height={52} sizes="52px" /><span>{product.name} × {quantity}</span><strong>${((product.price||0)*quantity).toLocaleString("en-US")}</strong></div>)}<div><span>Subtotal</span><strong>${subtotal.toLocaleString("en-US")}</strong></div><div><span>Processing</span><strong>Confirmed individually</strong></div><div><span>Delivery</span><strong>Confirmed individually</strong></div><div><span>Tax</span><strong>$0.00</strong></div><div className="summary-total"><span>Total</span><strong>${subtotal.toLocaleString("en-US")}<small>Base subtotal</small></strong></div></aside>
        </section>}
      </main>
      <SiteFooter />
    </>
  );
}

function CheckoutPaused() {
  return (
    <section className="checkout-unavailable">
      <div className="checkout-section">
        <div className="checkout-form" aria-describedby="checkout-paused-notice">
          <div className="checkout-paused-notice" id="checkout-paused-notice" role="status">
            <h2>Online checkout is not available yet.</h2>
            <p>These fields are a preview only. Information entered here is not saved or sent. No order or payment can be created until tax, payment, inventory, and fulfillment settings are confirmed.</p>
            <p>Collection and delivery selections are not active fulfillment options; no delivery zones, fees, dates, or capacity are configured.</p>
            <p>No added tax charge is currently configured: <strong>$0.00</strong>. This is not a claim that purchases are tax-exempt.</p>
          </div>
          <h2>Customer Information</h2>
          <div className="form-row">
            <TextField label="Full Name" name="name" autoComplete="name" />
            <TextField label="Email Address" name="email" type="email" autoComplete="email" />
            <TextField label="Phone Number" name="phone" type="tel" autoComplete="tel" />
            <TextField label="Street Address" name="address" autoComplete="street-address" />
            <TextField label="City" name="city" autoComplete="address-level2" />
            <TextField label="State" name="state" autoComplete="address-level1" />
            <TextField label="ZIP Code" name="zip" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" />
          </div>
          <h2>Order Details</h2>
          <div className="form-row">
            <SelectField label="Collection or Delivery" name="preference">
              <option value="">Select an option</option>
              <option value="Collection">Collection</option>
              <option value="Delivery">Delivery</option>
            </SelectField>
            <TextField
              label="Preferred Date"
              name="date"
              type="date"
              onFocus={(event) => {
                event.currentTarget.min = new Date().toISOString().slice(0, 10);
              }}
            />
          </div>
          <TextAreaField label="Additional Instructions" name="instructions" rows={5} placeholder="Add any special instructions about your order, collection or delivery..." />
          <Link className="button green" href="/contact">CONTACT THE RANCH</Link>
        </div>
        <aside className="order-summary">
          <h2>Order Summary</h2>
          <p>No current products or prices are available for an online order.</p>
          <div><span>Tax</span><strong>$0.00</strong></div>
          <p>No total is calculated until product, tax, and fulfillment settings are confirmed.</p>
        </aside>
      </div>
      <ZipAvailabilityChecker />
    </section>
  );
}
