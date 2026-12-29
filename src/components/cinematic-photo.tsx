"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function CinematicPhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 28]);
  return (
    <motion.div ref={ref} className="hero-photo" style={{ y }}>
      <motion.div className="hero-photo-scale" animate={{ scale: [1.02, 1.075, 1.02] }} transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}>
        <Image src={src} alt={alt} fill priority sizes="100vw" />
      </motion.div>
    </motion.div>
  );
}
