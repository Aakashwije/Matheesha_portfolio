"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Thin gold bar along the bottom edge of the navbar that fills with page scroll.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-linear-to-r from-yellow-500 via-yellow-400 to-yellow-200 shadow-[0_0_8px_rgba(250,204,21,0.6)]"
    />
  );
}
