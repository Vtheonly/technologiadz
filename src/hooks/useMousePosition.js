import { useEffect, useState } from 'react';

/**
 * Tracks the global mouse position with optional smoothing.
 * Returns `{ x, y, normalizedX, normalizedY }` where normalized
 * values are in [-0.5, 0.5] relative to viewport center — useful
 * for parallax / tilt effects.
 *
 * The hook throttles state updates to animation frames so it
 * never causes React re-render storms on mouse move.
 */
export function useMousePosition(smooth = true) {
  const [pos, setPos] = useState({ x: 0, y: 0, normalizedX: 0, normalizedY: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let raf = 0;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };

    const tick = () => {
      if (smooth) {
        current.x += (target.x - current.x) * 0.12;
        current.y += (target.y - current.y) * 0.12;
      } else {
        current = { ...target };
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      setPos({
        x: current.x,
        y: current.y,
        normalizedX: (current.x / w) - 0.5,
        normalizedY: (current.y / h) - 0.5,
      });
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => { target = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [smooth]);

  return pos;
}
