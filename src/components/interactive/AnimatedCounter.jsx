import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * AnimatedCounter — counts from 0 to `value` over `duration` seconds
 * the first time it enters the viewport. Uses an easing curve so the
 * count decelerates naturally toward the target.
 *
 * Pattern: "Animated data visualization" + "Smart loading states"
 * (the count-up provides immediate visual feedback that the page
 * has finished loading).
 *
 * Props:
 *   value     — target number
 *   duration  — seconds (default 1.4)
 *   decimals  — number of decimal places (default 0)
 *   prefix    — string prepended (e.g. "+")
 *   suffix    — string appended (e.g. "x" or "DA")
 *   className — additional Tailwind classes
 */
export const AnimatedCounter = ({
  value,
  duration = 1.4,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const tick = (now) => {
      const elapsed = (now - start) / 1000;
      const t = Math.min(1, elapsed / duration);
      const eased = easeOutExpo(t);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  const formatted = display.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}{formatted}{suffix}
    </span>
  );
};
