import { useEffect, useState } from 'react';

export function useScrolled(threshold = 40) {
  const [scrollState, setScrollState] = useState({
    isScrolled: false,
    showBackToTop: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollState({
        isScrolled: y > threshold,
        showBackToTop: y > 520,
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrollState;
}
