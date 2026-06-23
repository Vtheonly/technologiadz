import React, { useEffect, useState } from 'react';

/**
 * AmbientBackground — slow-drifting gradient blobs + noise overlay.
 *
 * Sits behind everything (z-index -10) and never intercepts pointer
 * events. Pattern: "Ambient background motion" — creates "depth
 * without effort".
 *
 * The blobs positions react subtly to the global mouse position to
 * give the page a "physical" feel without being distracting.
 */
export const AmbientBackground = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let raf = 0;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    const tick = () => {
      current.x += (target.x - current.x) * 0.04;
      current.y += (target.y - current.y) * 0.04;
      setOffset(current);
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      target = {
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {/* Base radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,242,254,0.04),_transparent_50%)]" />
      {/* Teal blob — drifts with cursor */}
      <div
        className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] rounded-full blur-[150px] opacity-30 transition-transform duration-1000"
        style={{
          background: 'radial-gradient(circle, rgba(0,242,254,0.4) 0%, transparent 70%)',
          transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      />
      {/* Purple blob — drifts opposite */}
      <div
        className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] rounded-full blur-[150px] opacity-25 transition-transform duration-1000"
        style={{
          background: 'radial-gradient(circle, rgba(171,29,254,0.4) 0%, transparent 70%)',
          transform: `translate(${-offset.x}px, ${-offset.y}px)`,
        }}
      />
      {/* Noise grain — barely visible, gives "film" texture */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
};
