// src\components\ScrollToTopButton.tsx

import React, { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="
        fixed bottom-5 right-5 z-50
        inline-flex items-center justify-center
        size-12 rounded-full
        bg-[hsl(var(--stt-bg))]
        text-[hsl(var(--stt-fg))]
        hover:bg-[hsl(var(--stt-bg-hover))]
        shadow-(--stt-shadow)
        transition-colors
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]
        focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))]
        active:scale-95 active:opacity-90
      "
    >
      <FaArrowUp className="text-base" />
    </button>
  );
};

export default ScrollToTopButton;
