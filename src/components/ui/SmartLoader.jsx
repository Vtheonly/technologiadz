import React, { useEffect, useState } from 'react';

/**
 * SmartLoader — wraps children in a skeleton-while-loading pattern.
 *
 * Pattern: "Smart loading states (huge UX win)" — instead of showing
 * a spinner, this renders the Skeleton component shaped like the
 * final content for `delayMs` milliseconds, then cross-fades to the
 * real content. The delay is artificial but it makes the loading
 * feel intentional rather than abrupt.
 *
 * Respects prefers-reduced-motion: when reduced, skips the skeleton
 * phase entirely.
 */
import { Skeleton } from '../ui/Skeleton';

export const SmartLoader = ({
  children,
  delayMs = 600,
  skeletonCount = 3,
  skeletonClassName = '',
  show = true,
}) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !show) {
      setReady(true);
      return;
    }
    const t = setTimeout(() => setReady(true), delayMs);
    return () => clearTimeout(t);
  }, [delayMs, show]);

  if (!ready) {
    return <Skeleton className={skeletonClassName} count={skeletonCount} />;
  }
  return <>{children}</>;
};
