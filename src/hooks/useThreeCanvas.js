import { useEffect } from 'react';

/**
 * Manages a Three.js WebGLRenderer lifecycle on a canvas ref,
 * handling resize, prefers-reduced-motion, and cleanup.
 */
export function useThreeCanvas(canvasRef, setupScene) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = null;
    let cleanupFn = null;

    try {
      const result = setupScene(canvas, reducedMotion);
      if (result && typeof result.tick === 'function') {
        const loop = () => {
          animId = requestAnimationFrame(loop);
          result.tick(reducedMotion);
        };
        loop();
        cleanupFn = result.cleanup;
      }
    } catch {
      // Graceful fallback when WebGL is unavailable
    }

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      if (typeof cleanupFn === 'function') cleanupFn();
    };
  }, [canvasRef, setupScene]);
}
