import React, { useMemo } from 'react';

const BackgroundHearts = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      // Start randomly across a wider width so they still cover the screen when moving left
      left: `${Math.random() * 150}vw`,
      top: `${100 + Math.random() * 20}vh`,
      animationDuration: `${15 + Math.random() * 20}s`,
      animationDelay: `${Math.random() * 10}s`,
      size: `${10 + Math.random() * 40}px`,
      opacity: 0.1 + Math.random() * 0.3
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="absolute text-red-500"
          style={{
            left: heart.left,
            top: heart.top,
            width: heart.size,
            height: heart.size,
            opacity: heart.opacity,
            animation: `float-heart ${heart.animationDuration} linear ${heart.animationDelay} infinite`
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
};

export default BackgroundHearts;
