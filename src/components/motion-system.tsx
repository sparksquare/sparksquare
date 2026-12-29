"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

export const ranchMotion = {
  reveal: {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0 },
  },
  hover: { y: -3, transition: { duration: 0.2, ease: "easeOut" as const } },
  tap: { scale: 0.985, transition: { duration: 0.12 } },
};

export function RanchMotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function MotionReveal({ children, className, delay = 0, onView = true }: { children: ReactNode; className?: string; delay?: number; onView?: boolean }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      {...(onView ? { whileInView: "visible", viewport: { once: true, amount: 0.14 } } : { animate: "visible" })}
      variants={ranchMotion.reveal}
      transition={{ duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
