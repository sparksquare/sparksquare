"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/components/cart-provider";
import { businessConfig } from "@/lib/business-config";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenuRef = useRef<HTMLButtonElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const cartTriggerRef = useRef<HTMLButtonElement>(null);
  const closeCartRef = useRef<HTMLButtonElement>(null);
  const mobileWasOpen = useRef(false);
  const cartWasOpen = useRef(false);
  const reducedMotion = useReducedMotion();
  const { items, itemCount, setQuantity, removeItem } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive:true });
    document.addEventListener("keydown", onKeyDown);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, cartOpen]);

  useEffect(() => {
    if (mobileOpen) {
      mobileWasOpen.current = true;
      closeMenuRef.current?.focus();
    } else if (mobileWasOpen.current) {
      mobileWasOpen.current = false;
      menuTriggerRef.current?.focus();
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (cartOpen) {
      cartWasOpen.current = true;
      closeCartRef.current?.focus();
    } else if (cartWasOpen.current) {
      cartWasOpen.current = false;
      cartTriggerRef.current?.focus();
    }
  }, [cartOpen]);

  const subtotal = items.reduce((sum,item) => sum + (item.product.price || 0) * item.quantity, 0);

  function keepFocusInPanel(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <>
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="header-left">
      <Link className="brand" href="/" aria-label="Spark Square Farms home">
        <Image className="brand-emblem" src="/ssf-emblem.png" alt="Spark Square Farms SF emblem" width={46} height={46} loading="eager" />
        <span><strong>SPARK SQUARE FARMS</strong><small>{businessConfig.openStatus}</small></span>
      </Link>
      </div>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href="/">Home</Link>
        <Link href="/shop">Shop</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="header-actions">
        <button ref={cartTriggerRef} className="cart-link" type="button" aria-label={`Shopping cart with ${itemCount} items`} onClick={() => setCartOpen(true)}><ShoppingCart size={19} /><AnimatePresence initial={false}><motion.span key={itemCount} className="cart-count" initial={{ scale: 0.72, opacity: 0.7 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.72, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>{itemCount}</motion.span></AnimatePresence></button>
        <Link className="header-shop-button" href="/shop">Shop Now</Link>
        <button ref={menuTriggerRef} className="menu-button" type="button" aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Menu size={22} /></button>
      </div>
    </header>

    <AnimatePresence>
      {mobileOpen && <>
        <motion.div className="mobile-backdrop" onClick={() => setMobileOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }} />
        <motion.aside className="mobile-panel open" aria-label="Mobile navigation" role="dialog" aria-modal="true" onKeyDown={keepFocusInPanel} initial={{ x: "-102%" }} animate={{ x: 0 }} exit={{ x: "-102%" }} transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.22, 0.61, 0.36, 1] }}>
          <div className="mobile-panel-top"><Image src="/ssf-emblem.png" alt="" width={44} height={44} /><button ref={closeMenuRef} type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={22} /></button></div>
          <nav aria-label="Mobile main navigation">
            {[["Home","/"],["Shop","/shop"],["About","/about"],["Contact","/contact"]].map(([label,href]) => <Link key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</Link>)}
          </nav>
          <Link className="mobile-shop-button" href="/shop" onClick={() => setMobileOpen(false)}>Shop Now</Link>
        </motion.aside>
      </>}
    </AnimatePresence>

    <AnimatePresence>
      {cartOpen && <>
        <motion.div className="cart-drawer-backdrop" onClick={() => setCartOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }} />
        <motion.aside className="cart-drawer open" aria-label="Shopping cart" role="dialog" aria-modal="true" onKeyDown={keepFocusInPanel} initial={{ x: "102%" }} animate={{ x: 0 }} exit={{ x: "102%" }} transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.22, 0.61, 0.36, 1] }}>
          <div className="cart-drawer-top"><div><span>Shopping Cart</span><small>{itemCount} {itemCount === 1 ? "item" : "items"}</small></div><button ref={closeCartRef} type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}><X size={20} /></button></div>
          <div className="cart-drawer-items">
            {items.length === 0 ? <div className="drawer-empty"><p>Your cart is empty.</p><button type="button" onClick={() => setCartOpen(false)}>Continue Shopping</button></div> :
              items.map(({product,quantity}) => (
                <article key={product.id}>
                  <Image src={product.image} alt={product.imageAlt} width={78} height={78} sizes="78px" />
                  <div className="drawer-product"><span>{product.category}</span><strong>{product.name}</strong><small>${(product.price || 0).toLocaleString("en-US")} each</small><div className="drawer-quantity"><button type="button" onClick={() => setQuantity(product.id,quantity-1)} disabled={quantity<=1} aria-label={`Decrease ${product.name} quantity`}><Minus size={12}/></button><span>{quantity}</span><button type="button" onClick={() => setQuantity(product.id,quantity+1)} disabled={quantity>=product.stock} aria-label={`Increase ${product.name} quantity`}><Plus size={12}/></button></div></div>
                  <button className="drawer-remove" type="button" aria-label={`Remove ${product.name}`} onClick={() => removeItem(product.id)}><X size={14}/></button>
                </article>
              ))}
          </div>
          {items.length > 0 && <div className="cart-drawer-footer"><div><span>Subtotal</span><strong>${subtotal.toLocaleString("en-US")}</strong></div><Link href="/checkout" onClick={() => setCartOpen(false)}>Proceed to Checkout</Link><Link className="drawer-view-cart" href="/cart" onClick={() => setCartOpen(false)}>View Cart</Link></div>}
        </motion.aside>
      </>}
    </AnimatePresence>
    </>
  );
}
