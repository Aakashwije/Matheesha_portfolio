"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

// Wall hits across the whole page — roughly one per home-page section.
const BOUNCES = 8;
// Distance (vw) the ball stays from each side of the viewport.
const MARGIN = 2;
// How close to a wall (fraction of a leg) the impact squash and flash start.
const IMPACT = 0.04;

function flight(progress: number) {
  const phase = Math.min(Math.max(progress, 0), 1) * BOUNCES;
  const leg = Math.min(Math.floor(phase), BOUNCES - 1);
  const t = phase - leg;
  const across = leg % 2 === 0 ? t : 1 - t;
  return { across, t };
}

const xAt = (p: number) => `calc(${MARGIN + flight(p).across * (100 - 2 * MARGIN)}vw - 50%)`;
// Each leg is an arc: low at the walls, highest mid-court.
const yAt = (p: number) => `${64 - Math.sin(flight(p).t * Math.PI) * 24}vh`;
const impactAt = (p: number, wall: "left" | "right") => {
  const { across } = flight(p);
  const distance = wall === "left" ? across : 1 - across;
  return Math.max(0, 1 - distance / IMPACT);
};

function Ghost({ progress, size, opacity }: { progress: MotionValue<number>; size: number; opacity: number }) {
  const x = useTransform(progress, xAt);
  const y = useTransform(progress, yAt);

  return (
    <motion.span
      style={{ x, y, width: size, height: size, opacity }}
      className="absolute left-0 top-0 rounded-full bg-yellow-400 blur-[2px]"
    />
  );
}

function WallFlash({ progress, wall }: { progress: MotionValue<number>; wall: "left" | "right" }) {
  const y = useTransform(progress, yAt);
  const opacity = useTransform(progress, (p) => impactAt(p, wall));
  const scale = useTransform(opacity, [0, 1], [0.4, 1]);

  return (
    <motion.span
      style={{ y, opacity, scale }}
      className={`absolute top-0 -mt-10 h-24 w-3 rounded-full bg-yellow-400/70 blur-md ${
        wall === "left" ? "left-0" : "right-0"
      }`}
    />
  );
}

/**
 * A squash ball that rallies wall to wall as the page scrolls, squashing on
 * each impact and leaving a short glowing trail. Decorative only.
 */
export default function SquashBallFlight() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.0005 });
  const trail1 = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const trail2 = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const trail3 = useSpring(scrollYProgress, { stiffness: 45, damping: 20 });

  const x = useTransform(progress, xAt);
  const y = useTransform(progress, yAt);
  const squash = useTransform(progress, (p) => Math.max(impactAt(p, "left"), impactAt(p, "right")));
  const scaleX = useTransform(squash, [0, 1], [1, 0.62]);
  const scaleY = useTransform(squash, [0, 1], [1, 1.3]);
  const spin = useTransform(progress, [0, 1], [0, 2880]);
  // Stays out of the hero and the footer.
  const opacity = useTransform(scrollYProgress, [0, 0.04, 0.95, 1], [0, 1, 1, 0]);

  if (reduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none fixed inset-0 z-20 hidden overflow-hidden md:block"
    >
      <WallFlash progress={progress} wall="left" />
      <WallFlash progress={progress} wall="right" />
      <Ghost progress={trail3} size={10} opacity={0.12} />
      <Ghost progress={trail2} size={14} opacity={0.22} />
      <Ghost progress={trail1} size={17} opacity={0.35} />
      <motion.span style={{ x, y }} className="absolute left-0 top-0 block h-5 w-5">
        <motion.span
          style={{ scaleX, scaleY, rotate: spin }}
          className="relative block h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#3a3a3a,#0a0a0a_70%)] shadow-[0_0_14px_rgba(250,204,21,0.75)] ring-1 ring-yellow-400/60"
        >
          {/* The two yellow dots of a pro squash ball. */}
          <span className="absolute left-1 top-1.5 h-1.5 w-1.5 rounded-full bg-yellow-400" />
          <span className="absolute right-1 top-1.5 h-1.5 w-1.5 rounded-full bg-yellow-400" />
        </motion.span>
      </motion.span>
    </motion.div>
  );
}
