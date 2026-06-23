// components/motion/primitives.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Shared motion language for the Cavalier site.
//
// The signature idea: this is a barbershop — the brand is precision.
// Headlines don't just fade in, they get REVEALED, like a clean blade
// pass uncovering a fresh line. That's the one bold motion risk we take
// ("BladeReveal" below). Everything else (fade-up, stagger, hover lift)
// stays quiet and disciplined so the blade reveal keeps its impact.
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { motion, type Variants, type ViewportOptions } from "framer-motion";
import { ReactNode } from "react";

// Standard viewport config: fires once, slightly before fully in view.
export const VIEWPORT = {
  once: true,
  margin: "-80px",
};
// ── Fade up — quiet workhorse for paragraphs, cards, images ────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

// ── Stagger container — wraps groups of cards/columns ───────────────────────
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

// ── Blade Reveal — THE signature element ────────────────────────────────────
// A clip-path wipe that uncovers headline text left-to-right, like a clean
// razor pass. Paired with a thin "edge" bar that sweeps across at the same
// time, suggesting the blade itself. Used once per page-load moment (hero)
// and on major section headlines — never overused, so it keeps meaning.
//
// IMPORTANT: this uses `whileInView`, which only fires once an element
// scrolls INTO the viewport. Content that's already visible on first paint
// (i.e. anything in the hero, above the fold) will not reliably trigger it —
// there's no scroll event to start it. Use BladeRevealOnMount for that case.
export function BladeReveal({
  children,
  delay = 0,
  className,
  viewport = VIEWPORT,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  viewport?: ViewportOptions;
}) {
  return (
    <motion.div
      className={`relative inline-block overflow-hidden ${className ?? ""}`}
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={viewport}
      transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1], delay }}
    >
      {children}

      <motion.span
        aria-hidden
        className="absolute inset-y-0 right-0 w-[3px] bg-cavalier-blue"
        initial={{ opacity: 1 }}
        whileInView={{ opacity: [1, 1, 0] }}
        viewport={viewport}
        transition={{ duration: 0.9, delay, times: [0, 0.85, 1] }}
      />
    </motion.div>
  );
}

// Same visual effect as BladeReveal, but triggers on mount (initial/animate)
// instead of on scroll-into-view. Use this for anything in the hero or any
// other content that's visible immediately on page load.
export function BladeRevealOnMount({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`relative inline-block overflow-hidden ${className ?? ""}`}
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      animate={{ clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1], delay }}
    >
      {children}
      <motion.span
        aria-hidden
        className="absolute inset-y-0 right-0 w-[3px] bg-cavalier-blue"
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 0] }}
        transition={{ duration: 0.9, delay, times: [0, 0.85, 1] }}
      />
    </motion.div>
  );
}

// ── Diagonal Reveal — for image cards (e.g. Services) ───────────────────────
// A distinct motion signature from BladeReveal: instead of a horizontal
// blade pass (used on text headlines), this wipes the image in along a
// diagonal edge — gives photo cards their own identifiable "this just
// arrived" moment without reusing the exact same effect as every headline
// on the page.
//
// The clip-path is a 4-point parallelogram with one slanted edge (using an
// overshoot beyond 100/0 so the slant is visible even at the box's actual
// aspect ratio) that sweeps from fully hidden to fully shown. Framer Motion
// interpolates each polygon point linearly and independently, so the shape
// must keep the same number of points with a consistent slant throughout —
// a naive "collapsed point -> full rectangle" tween does NOT read as a
// diagonal wipe, it reads as the box growing from a corner.
export function DiagonalReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={{
        clipPath: "polygon(-10% 100%, 10% 100%, -10% 120%, -30% 120%)",
      }}
      whileInView={{
        clipPath: "polygon(0% 0%, 110% 0%, 110% 110%, -10% 110%)",
      }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.03, delayChildren: delay },
        },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4, ease: "easeOut" },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

// ── Hover lift — quiet, consistent card interaction ─────────────────────────
export const hoverLift = {
  whileHover: { y: -6, transition: { duration: 0.25, ease: "easeOut" } },
  whileTap: { y: -2 },
};
