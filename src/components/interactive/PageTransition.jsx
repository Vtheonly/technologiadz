import React from 'react';
import { motion } from 'framer-motion';
import { SPRING, EASE } from '../../utils/motion';

/**
 * PageTransition — wraps page-level children with a smooth enter
 * transition (fade + slight vertical translate).
 *
 * Pattern: "Intelligent UI transitions (very important)" + "Motion
 * with purpose (not decoration)".
 *
 * The wrapper deliberately does NOT animate on exit — it preserves
 * the user's context rather than wiping the screen on every change.
 */
export const PageTransition = ({ children, k, delay = 0 }) => {
  return (
    <motion.div
      key={k}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, ease: EASE.outExpo, delay }}
    >
      {children}
    </motion.div>
  );
};

/**
 * SectionTransition — finer-grained variant for individual sections.
 * Uses a spring so it feels more physical (cards settling into place).
 */
export const SectionTransition = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ ...SPRING.gentle, delay }}
    >
      {children}
    </motion.div>
  );
};
