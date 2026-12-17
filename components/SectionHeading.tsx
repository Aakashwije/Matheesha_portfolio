"use client";

import { motion, type Variants } from "framer-motion";
import { Fragment, type ReactNode } from "react";
import ScrambleText from "./ScrambleText";

const titleVariants: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(6px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: "easeOut" } },
};

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: Readonly<SectionHeadingProps>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
    >
      <div>
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">
            {eyebrow}
          </p>
        ) : null}
        <motion.h2
          variants={titleVariants}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true }}
          aria-label={title}
          className="text-3xl font-semibold text-white md:text-4xl"
        >
          {/* Words rise in one after another, each scrambling as it lands. */}
          {title.split(" ").map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <motion.span variants={wordVariants} aria-hidden="true" className="inline-block">
                <ScrambleText text={word} />
              </motion.span>{" "}
            </Fragment>
          ))}
        </motion.h2>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-base text-slate-300">{subtitle}</p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </motion.div>
  );
}
