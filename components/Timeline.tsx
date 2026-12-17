"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

// The line's leading edge and each dot's "lit" point both sit at this height
// in the viewport, so a dot lights the moment the line reaches it.
const FRONT = "65%";

function TimelineEntry({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${FRONT}`, `start 55%`] });
  const lit = useSpring(scrollYProgress, { stiffness: 300, damping: 30 });
  const dotScale = useTransform(lit, [0, 1], [0.7, 1.15]);
  const dotOpacity = useTransform(lit, [0, 1], [0.35, 1]);
  const dotGlow = useTransform(lit, [0, 1], ["0 0 0 rgba(250,204,21,0)", "0 0 18px rgba(250,204,21,0.9)"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="hover-card reveal-soft relative rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/30"
    >
      <motion.span
        style={{ scale: dotScale, opacity: dotOpacity, boxShadow: dotGlow }}
        className="absolute -left-8 top-6 h-4 w-4 rounded-full bg-yellow-400"
      />
      <p className="text-xs uppercase tracking-[0.3em] text-yellow-400">
        {item.year}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-white">
        {item.title}
      </h3>
      <p className="mt-2 text-sm text-slate-300">{item.description}</p>
    </motion.div>
  );
}

export default function Timeline({ items }: Readonly<TimelineProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${FRONT}`, `end ${FRONT}`] });
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative space-y-8 border-l border-white/10 pl-6">
      <motion.span
        aria-hidden="true"
        style={{ scaleY: fill }}
        className="absolute -left-px top-0 h-full w-[3px] origin-top rounded-full bg-linear-to-b from-yellow-300 via-yellow-400 to-yellow-500 shadow-[0_0_10px_rgba(250,204,21,0.6)]"
      />
      {items.map((item, index) => (
        <TimelineEntry key={`${item.year}-${item.title}`} item={item} index={index} />
      ))}
    </div>
  );
}
