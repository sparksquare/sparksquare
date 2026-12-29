"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/lib/products";

export function ProductGallery({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasExpanded = useRef(false);

  useEffect(() => {
    if (expanded) {
      wasExpanded.current = true;
      closeButtonRef.current?.focus();
    } else if (wasExpanded.current) {
      wasExpanded.current = false;
      imageButtonRef.current?.focus();
    }
  }, [expanded]);

  useEffect(() => {
    if (!expanded) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [expanded]);

  function keepFocusInLightbox(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "Tab") {
      event.preventDefault();
      closeButtonRef.current?.focus();
    }
  }

  return (
    <>
      <div className="product-gallery">
        <button ref={imageButtonRef} className="detail-gallery" type="button" onClick={() => setExpanded(true)} aria-label={`View larger representative image for ${product.name}`}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 760px) 100vw, 55vw" priority />
          <span className="status available">{product.availability}</span>
          <span className="representative-photo-label">Representative image</span>
          <span className="gallery-expand-hint">View full size</span>
        </button>
        <div className="gallery-thumbnails" aria-label="Product image thumbnails">
          <button type="button" className="gallery-thumbnail active" aria-label="Representative image" aria-current="true" onClick={() => setExpanded(false)}>
            <Image src={product.image} alt="" fill sizes="96px" />
          </button>
          <p>Representative image. Actual product photos have not been supplied.</p>
        </div>
        {(product.category === "Half Beef" || product.category === "Full Beef") && (
          <p className="image-disclaimer">Representative food imagery only; it does not show the actual package, source, processor, or inspection status. Confirm these details for your order.</p>
        )}
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div className="image-lightbox" role="dialog" aria-modal="true" aria-label={`Representative image for ${product.name}`} onKeyDown={keepFocusInLightbox} onClick={() => setExpanded(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
            <motion.div className="image-lightbox-content" onClick={(event) => event.stopPropagation()} initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }} transition={{ duration: reducedMotion ? 0 : 0.22 }}>
              <button ref={closeButtonRef} type="button" className="image-lightbox-close" onClick={() => setExpanded(false)} aria-label="Close full-size image">Close</button>
              <Image src={product.image} alt={product.imageAlt} fill sizes="100vw" priority />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
