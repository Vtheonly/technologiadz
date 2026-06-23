import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SPRING } from '../../utils/motion';

/**
 * TiltCard — generic 3D parallax tilt wrapper.
 *
 * Children are wrapped in a perspective container and tilted toward
 * the cursor on hover. A subtle radial light highlight follows the
 * cursor to enhance the "physical interface" feeling.
 *
 * Pattern: "Subtle 3D depth (not gimmicky 3D)" + "Cursor-reactive UI".
 *
 * Note: this is the canonical tilt implementation; the existing
 * GlassCard already has similar logic baked in, but TiltCard is
 * reusable for non-glass surfaces (images, plain divs, etc.).
 */
export const TiltCard = ({
  children,
  maxTilt = 8,
  className = '',
  glare = true,
}) => {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);

  const srx = useSpring(rx, SPRING.gentle);
  const sry = useSpring(ry, SPRING.gentle);

  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);
  const glareBg = useTransform(
    [gx, gy],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.08) 0%, transparent 55%)`
  );

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rx.set((0.5 - y) * maxTilt * 2);
    ry.set((x - 0.5) * maxTilt * 2);
    gx.set(x * 100);
    gy.set(y * 100);
  };

  const reset = () => {
    rx.set(0); ry.set(0); gx.set(50); gy.set(50);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1000,
      }}
      className={`relative ${className}`}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden
          className="absolute inset-0 pointer-events-none rounded-[inherit]"
          style={{ backgroundImage: glareBg }}
        />
      )}
    </motion.div>
  );
};
