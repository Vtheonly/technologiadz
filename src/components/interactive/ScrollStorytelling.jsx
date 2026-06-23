import React from 'react';
import { motion } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * ScrollStorytelling — a sticky scene that morphs content based on
 * overall scroll progress.
 *
 * Pattern: "Scroll-based storytelling (very high impact)" + "Visual
 * rhythm systems".
 *
 * It renders a sequence of "chapters" — each chapter is shown for a
 * slice of the scroll range. As the user scrolls, the active chapter
 * cross-fades. The container is sticky so the visual stays pinned
 * while the surrounding page scrolls past.
 *
 * Props:
 *   chapters — [{ id, title, body, accent }]
 *   height   — total scroll height in vh (default 300)
 */
export const ScrollStorytelling = ({
  chapters = [],
  height = 300,
}) => {
  const progress = useScrollProgress();
  const segCount = chapters.length || 1;
  const seg = Math.min(segCount - 1, Math.floor(progress * segCount));
  const active = chapters[seg] || chapters[0];

  if (!active) return null;

  return (
    <div style={{ height: `${height}vh` }} className="relative">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Background ambient layer reacts to scroll */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-30 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${active.accent || 'rgba(0,242,254,0.15)'} 0%, transparent 60%)`,
          }}
        />

        {/* Progress dots — visual rhythm marker */}
        <div className="absolute top-1/2 right-8 -translate-y-1/2 hidden md:flex flex-col gap-3 z-10">
          {chapters.map((c, i) => (
            <div
              key={c.id}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                i === seg ? 'bg-teal-400 scale-150' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Active chapter content */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono mb-6">
            // Chapter {seg + 1} of {chapters.length}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-6 leading-[1.1]">
            {active.title}
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            {active.body}
          </p>
        </motion.div>
      </div>
    </div>
  );
};
