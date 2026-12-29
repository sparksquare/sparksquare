"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function OrderConfirmationPage() {
  return <Suspense fallback={<main className="confirmation-section"><p>Loading order confirmation…</p></main>}><OrderConfirmationContent/></Suspense>;
}

function OrderConfirmationContent() {
  const { number } = useParams<{number:string}>();
  type ConfirmedItem = { product:{id:string;name:string;price:number|null}; quantity:number };
  type ConfirmedOrder = { orderNumber?:string; customer?:{name?:string;payment?:string;preference?:string}; paymentStatus?:string; total?:number; items?:ConfirmedItem[] };
  const [order] = useState<ConfirmedOrder | null>(() => {
    if (typeof window === "undefined") return null;
    try { return JSON.parse(sessionStorage.getItem("spark-square-order") || "null") as ConfirmedOrder | null; } catch { return null; }
  });
  const verifiedOrder = order?.orderNumber === number ? order : null;
  const customerName = verifiedOrder?.customer?.name;
  return <><SiteHeader/><main><section className="confirmation-section">{verifiedOrder ? <>
    <div className="confirmation-mark">✓</div><p className="eyebrow">Spark Square Farms · Order Request Received</p><h1>Thank you for your order request.</h1><p className="confirmation-copy">This page confirms receipt of a request only; it is not acceptance, reservation, or proof of payment.</p>
    <div className="confirmation-card"><div><span>Order number</span><strong>{number}</strong></div>{customerName && <div><span>Customer</span><strong>{customerName}</strong></div>}<div><span>Payment status</span><strong>{verifiedOrder.paymentStatus || "Awaiting Payment"}</strong></div><div><span>Collection / delivery</span><strong>{verifiedOrder.customer?.preference || "To be confirmed"}</strong></div></div>
    {verifiedOrder.items && <div className="confirmed-products"><h2>Requested Products</h2>{verifiedOrder.items.map((item:ConfirmedItem)=><div key={item.product.id}><span>{item.product.name} × {item.quantity}</span><strong>${((item.product.price||0)*item.quantity).toLocaleString("en-US")}</strong></div>)}</div>}
    {typeof verifiedOrder.total === "number" && <div className="confirmation-total">Order total <strong>${verifiedOrder.total.toLocaleString("en-US")}</strong></div>}
  </> : <><p className="eyebrow">Spark Square Farms</p><h1>Order not verified</h1><p className="confirmation-copy">We could not verify this order number in this browser session. Contact the ranch before making another request or payment.</p><Link className="button green" href="/contact">CONTACT THE RANCH</Link></>}</section></main><SiteFooter/></>;
}
