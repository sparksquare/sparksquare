"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/lib/products";
import { useCart } from "@/components/cart-provider";
import { ranchMotion } from "@/components/motion-system";

export function AddToCart({ product, label }: { product: Product; label?: string }) {
  const { addItem } = useCart();
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
  }, []);

  function handleAdd() {
    addItem(product);
    setNotice(`${product.name} added to cart`);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 2600);
  }

  return (
    <div className="add-cart-wrap">
      <motion.button className="add-cart-button" type="button" disabled={product.availability !== "Available"} whileHover={product.availability === "Available" ? { y: -1 } : undefined} whileTap={product.availability === "Available" ? ranchMotion.tap : undefined} onClick={handleAdd}>
        {label || "ADD TO CART"}
      </motion.button>
      <AnimatePresence>
        {notice && <motion.div className="cart-toast" role="status" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>{notice}</motion.div>}
      </AnimatePresence>
    </div>
  );
}
