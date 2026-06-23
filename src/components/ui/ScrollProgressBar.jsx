import React from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * ScrollProgressBar — a 2px gradient bar pinned to the very top of
 * the viewport that fills in lockstep with page scroll.
 *
 * Pattern: "Scroll-based storytelling" (provides continuous
 * orientation feedback).
 *
 * Sits above the sticky header (z-index 60) so it is always visible.
 * Uses a plain div + CSS transform for cheap, jank-free updates
 * (no React re-render per scroll frame).
 */
export const ScrollProgressBar = () => {
  const progress = useScrollProgress();
  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};