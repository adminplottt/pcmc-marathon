import { useEffect, useState } from 'react';

export function useScrollProgress(targetRef, expandFraction = 0.72) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = null;

    const updateProgress = () => {
      frameId = null;
      const element = targetRef.current;
      if (!element) {
        return;
      }

      if (
        window.innerWidth <= 1024 ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ) {
        setProgress(0);
        return;
      }

      const rect = element.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) {
        setProgress(0);
        return;
      }

      const activeDistance = scrollableDistance * expandFraction;
      const raw = -rect.top / activeDistance;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [targetRef, expandFraction]);

  return progress;
}
