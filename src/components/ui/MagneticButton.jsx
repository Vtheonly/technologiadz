import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SPRING } from '../../utils/motion';

/**
 * MagneticButton — a button that subtly attracts toward the cursor
 * when hovered (pattern: "Cursor-reactive UI" + "Physics-based
 * micro-interactions").
 *
 * It wraps children in a motion.button that translates by a few
 * pixels in the direction of the cursor. The translation is driven
 * by spring physics so it eases in and out naturally.
 *
 * All visual styling is delegated to the existing Button component
 * (this wrapper only adds the magnetic motion). Use it like:
 *
 *   <MagneticButton>
 *     <Button variant="primary">Click me</Button>
 *   </MagneticButton>
 */
export const MagneticButton = ({
  children,
  strength = 18,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
}) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING.gentle);
  const sy = useSpring(y, SPRING.gentle);

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy, background: 'transparent', border: 'none', padding: 0, cursor: disabled ? 'not-allowed' : 'pointer' }}
      className={className}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
};
