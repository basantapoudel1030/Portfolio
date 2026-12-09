
'use client';

import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

const GoToTop = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleGoToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!showTop) return null;

  return (
    <button
      onClick={handleGoToTop}
      aria-label="Go to top"
      className="fixed bottom-8 right-8 z-50 p-3
      bg-cyan-500 text-white rounded-full shadow-lg
      hover:bg-cyan-600 hover:scale-110
      transition-all duration-300 cursor-pointer"
    >
      <FaArrowUp size={20} />
    </button>
  );
};

export default GoToTop;
