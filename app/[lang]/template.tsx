"use client";

import { MotionConfig, motion } from "framer-motion";

export default function Template({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    // "user" skips transform/layout animations for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
