import { useMemo } from 'react';

interface RoseRainProps {
  enabled?: boolean;
  density?: 'gentle' | 'lush';
}

export function RoseRain({ enabled = true, density = 'gentle' }: RoseRainProps) {
  const items = useMemo(() => {
    const count = density === 'lush' ? 18 : 12;
    const fills = ['#8F2444', '#A63053', '#5C142D', '#D69AA9', '#BF4A6B'];
    return Array.from({ length: count }, (_, i) => {
      const isMiniRose = i % 5 === 0;
      return {
        id: i,
        isMiniRose,
        left: `${(i * (100 / count) + (i % 3) * 2.4) % 96}%`,
        size: isMiniRose ? 18 + (i % 2) * 4 : 11 + (i % 4) * 3,
        duration: `${10 + (i % 5) * 2.6}s`,
        delay: `${(i * 0.9) % 9}s`,
        driftX: `${(i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 22)}px`,
        fill: fills[i % fills.length],
        opacity: isMiniRose ? 0.62 : 0.45 + (i % 3) * 0.12,
      };
    });
  }, [density]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
    >
      {items.map((item) =>
        item.isMiniRose ? (
          <svg
            key={item.id}
            viewBox="0 0 32 32"
            className="falling-petal"
            style={{
              position: 'absolute',
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
              opacity: item.opacity,
              ['--drift-x' as string]: item.driftX,
            }}
          >
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="16"
                cy="10"
                rx="4.2"
                ry="6.5"
                fill={item.fill}
                transform={`rotate(${deg} 16 16)`}
              />
            ))}
            <circle cx="16" cy="16" r="3.4" fill="#F0C9D1" fillOpacity="0.8" />
          </svg>
        ) : (
          <svg
            key={item.id}
            viewBox="0 0 28 36"
            className="falling-petal"
            style={{
              position: 'absolute',
              left: item.left,
              width: `${item.size}px`,
              height: `${Math.round(item.size * 1.28)}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
              opacity: item.opacity,
              ['--drift-x' as string]: item.driftX,
            }}
          >
            <path
              d="M14 2 C24 6, 27 20, 16 33 C11 29, 3 20, 5 10 C6 5, 10 3, 14 2 Z"
              fill={item.fill}
            />
          </svg>
        )
      )}
    </div>
  );
}
