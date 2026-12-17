"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Drops in from above and settles with a bounce, like a medal being hung. */
export function MedalDrop({ children, className, delay = 0.25 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -36, rotate: -25, scale: 0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      // Starts partly clipped above its card, so trigger on any visible part.
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 380, damping: 12, delay }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

/** One gold light sweep across its (overflow-hidden) parent when it comes into view. */
export function GoldShimmer({ delay = 0.5 }: { delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ x: "-100%" }}
      whileInView={{ x: "100%" }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.4, ease: "easeInOut", delay }}
      className="gold-shimmer pointer-events-none absolute inset-0 z-[5]"
    />
  );
}
