/**
 * Motion language — shared spring presets and easing curves.
 *
 * Centralizing these values guarantees every animated element in the
 * app speaks the same motion language (pattern #4: "Motion that
 * encodes meaning"). Ad-hoc durations or easings are forbidden —
 * always import from here.
 */

export const EASE = {
  /** Snappy ease-out for entrance animations. */
  outExpo: [0.16, 1, 0.3, 1],
  /** Soft ease-in-out for state transitions. */
  inOutSoft: [0.65, 0, 0.35, 1],
  /** Spring-like ease for physical micro-interactions. */
  springy: [0.34, 1.56, 0.64, 1],
  /** Linear (rare; only for ambient loops). */
  linear: [0, 0, 1, 1],
};

export const DURATION = {
  fast: 0.18,
  base: 0.3,
  slow: 0.6,
  slower: 0.9,
};

export const SPRING = {
  /** Gentle spring — buttons, toggles, small UI elements. */
  gentle: { type: 'spring', stiffness: 220, damping: 22, mass: 0.8 },
  /** Snappy spring — page transitions, modal entries. */
  snappy: { type: 'spring', stiffness: 380, damping: 30, mass: 0.6 },
  /** Bouncy spring — playful interactions (cards settling). */
  bouncy: { type: 'spring', stiffness: 280, damping: 14, mass: 0.9 },
  /** Slow spring — large element transitions. */
  slow: { type: 'spring', stiffness: 120, damping: 18, mass: 1.2 },
};

/**
 * Standard variants for scroll-reveal animations.
 * Usage: <motion.div variants={revealVariants} initial="hidden" whileInView="show">
 */
export const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE.outExpo },
  },
};

/** Stagger container — children reveal in sequence. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0.1) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});
