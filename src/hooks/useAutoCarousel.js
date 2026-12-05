import { useEffect, useState } from 'react';

export function useAutoCarousel(itemCount, intervalMs = 3500) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (itemCount <= 1) {
      return undefined;
    }

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % itemCount);
    }, intervalMs);

    return () => window.clearInterval(timerId);
  }, [itemCount, intervalMs]);

  return activeIndex;
}
