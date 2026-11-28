import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  type: 'heart' | 'petal' | 'sparkle';
  opacity: number;
}

export const FloatingParticles: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate gentle background particles
    const items: Particle[] = [];
    const count = 18; // Low density for smooth performance and clean aesthetics

    for (let i = 0; i < count; i++) {
      items.push({
        id: i,
        left: Math.random() * 96 + 2, // 2% to 98%
        top: Math.random() * 95,
        size: Math.floor(Math.random() * 12) + 12, // 12px to 24px
        duration: Math.floor(Math.random() * 10) + 14, // 14s to 24s slow drift
        delay: Math.random() * 10,
        type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'sparkle',
        opacity: Math.random() * 0.35 + 0.25,
      });
    }

    setParticles(items);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {particles.map((p) => {
        return (
          <div
            key={p.id}
            className="absolute transition-transform will-change-transform"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              opacity: p.opacity,
              animation: `floatUpward ${p.duration}s linear infinite`,
              animationDelay: `${p.delay}s`,
            }}
          >
            {p.type === 'heart' && (
              <svg
                width={p.size}
                height={p.size}
                viewBox="0 0 24 24"
                fill="#D9A7AE"
                className="opacity-70 filter drop-shadow-sm"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}
            {p.type === 'petal' && (
              <svg
                width={p.size + 4}
                height={p.size + 4}
                viewBox="0 0 32 32"
                fill="#E8D5C4"
                className="opacity-60 transform rotate-45 filter drop-shadow-sm"
              >
                <path
                  d="M16 2 C24 8, 30 16, 26 24 C22 30, 14 30, 8 26 C2 20, 4 10, 16 2 Z"
                  fill="#D9A7AE"
                  fillOpacity="0.4"
                  stroke="#C6A58A"
                  strokeWidth="0.5"
                />
              </svg>
            )}
            {p.type === 'sparkle' && (
              <svg
                width={p.size - 2}
                height={p.size - 2}
                viewBox="0 0 24 24"
                fill="#C6A58A"
                className="opacity-65"
              >
                <polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5" />
              </svg>
            )}
          </div>
        );
      })}

      <style>{`
        @keyframes floatUpward {
          0% {
            transform: translateY(100vh) rotate(0deg) scale(0.9);
          }
          50% {
            transform: translateY(50vh) rotate(180deg) scale(1.05);
          }
          100% {
            transform: translateY(-10vh) rotate(360deg) scale(0.9);
          }
        }
      `}</style>
    </div>
  );
};
