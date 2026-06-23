import React, { useEffect, useState } from 'react';

/**
 * CursorGlow — a soft radial glow that follows the cursor across the
 * entire viewport. Pattern: "Cursor-reactive UI" + "Ambient
 * background motion".
 *
 * The glow is intentionally subtle (opacity ~3.5%) so it never
 * competes with content. It fades out when the cursor leaves the
 * window and disables entirely on touch devices.
 */
export const CursorGlow = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [opacity, setOpacity] = useState(0);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch devices — skip the glow entirely.
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
      setIsTouch(true);
      return;
    }

    let raf = 0;
    let target = { x: -100, y: -100 };
    let current = { x: -100, y: -100 };

    const tick = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      setPos({ x: current.x, y: current.y });
      raf = requestAnimationFrame(tick);
    };

    const updatePos = (e) => {
      target = { x: e.clientX, y: e.clientY };
      setOpacity(1);
    };
    const handleMouseLeave = () => setOpacity(0);

    window.addEventListener('mousemove', updatePos, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', updatePos);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (isTouch) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-500"
      style={{
        opacity,
        background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(0, 242, 254, 0.04), transparent 70%)`,
      }}
    />
  );
};
