import React from 'react';
import { motion } from 'framer-motion';
import { revealVariants } from '../../utils/motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

/**
 * SectionHeading — consistent section header with:
 *   - mono prefix label (e.g. "// Module: Academic Processing")
 *   - large bold title
 *   - optional muted subtitle
 *   - scroll-reveal entrance (fade + translate-up)
 *
 * Pattern: "Strong typography hierarchy" + "Grid-based spacing
 * discipline" — every section gets the same vertical rhythm.
 */
export const SectionHeading = ({
  prefix,
  title,
  subtitle,
  isRtl = false,
  align = 'left',
  className = '',
}) => {
  const [ref, visible] = useScrollReveal({ threshold: 0.2 });

  const alignment =
    align === 'center'
      ? 'text-center mx-auto'
      : align === 'right'
      ? 'text-right ml-auto'
      : 'text-left';

  return (
    <motion.div
      ref={ref}
      variants={revealVariants}
      initial="hidden"
      animate={visible ? 'show' : 'hidden'}
      className={`space-y-4 ${alignment} ${className}`}
    >
      {prefix && (
        <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono">
          {prefix}
        </span>
      )}
      <h2
        className={`text-3xl md:text-5xl font-black text-white tracking-tight ${
          isRtl ? 'font-arabic' : 'font-latin'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-xs md:text-sm max-w-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
