import { useCallback } from 'react';

/**
 * Returns mousemove and mouseleave handlers for 3D perspective tilt cards,
 * respecting prefers-reduced-motion.
 */
export function useTiltHandlers() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const onMouseMove = useCallback(
    (e) => {
      if (prefersReduced) return;
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1200px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
    },
    [prefersReduced]
  );

  const onMouseLeave = useCallback(
    (e) => {
      if (prefersReduced) return;
      e.currentTarget.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    },
    [prefersReduced]
  );

  return { onMouseMove, onMouseLeave };
}
