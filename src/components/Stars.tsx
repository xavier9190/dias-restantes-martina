import type { CSSProperties } from 'react';

interface StarPoint {
  x: number;
  y: number;
  r: number;
  color: string;
  duration: string;
  delay: string;
}

const STARS: StarPoint[] = [
  { x: 6, y: 12, r: 1.5, color: '#FEF9C3', duration: '3.2s', delay: '0.1s' },
  { x: 11, y: 24, r: 1.9, color: '#FFFFFF', duration: '2.7s', delay: '0.8s' },
  { x: 16, y: 14, r: 1.3, color: '#FDE047', duration: '3.6s', delay: '1.4s' },
  { x: 21, y: 31, r: 1.6, color: '#FFFFFF', duration: '2.9s', delay: '0.3s' },
  { x: 24, y: 10, r: 2.0, color: '#FEF08A', duration: '3.4s', delay: '1.9s' },
  { x: 29, y: 22, r: 1.2, color: '#FFFFFF', duration: '2.5s', delay: '0.6s' },
  { x: 34, y: 14, r: 1.5, color: '#FEF9C3', duration: '3.8s', delay: '2.1s' },
  { x: 37, y: 34, r: 1.4, color: '#FFFFFF', duration: '3.1s', delay: '1.1s' },
  { x: 42, y: 9, r: 1.3, color: '#FEF08A', duration: '2.8s', delay: '0.4s' },
  { x: 58, y: 11, r: 1.4, color: '#FFFFFF', duration: '3.5s', delay: '1.6s' },
  { x: 63, y: 21, r: 1.8, color: '#FEF08A', duration: '2.6s', delay: '0.2s' },
  { x: 68, y: 13, r: 1.3, color: '#FFFFFF', duration: '3.9s', delay: '2.4s' },
  { x: 73, y: 29, r: 1.6, color: '#FEF9C3', duration: '3.0s', delay: '0.9s' },
  { x: 77, y: 16, r: 2.1, color: '#FDE047', duration: '3.3s', delay: '1.7s' },
  { x: 82, y: 26, r: 1.4, color: '#FFFFFF', duration: '2.9s', delay: '0.5s' },
  { x: 87, y: 11, r: 1.7, color: '#FEF08A', duration: '3.7s', delay: '1.3s' },
  { x: 92, y: 22, r: 1.5, color: '#FFFFFF', duration: '2.4s', delay: '2.0s' },
  { x: 95, y: 35, r: 1.3, color: '#FEF9C3', duration: '3.2s', delay: '0.7s' },
  { x: 8, y: 42, r: 1.4, color: '#FFFFFF', duration: '3.5s', delay: '1.2s' },
  { x: 14, y: 52, r: 1.8, color: '#FEF08A', duration: '2.8s', delay: '2.3s' },
  { x: 19, y: 45, r: 1.2, color: '#FFFFFF', duration: '3.6s', delay: '0.4s' },
  { x: 26, y: 58, r: 1.5, color: '#FEF9C3', duration: '3.1s', delay: '1.5s' },
  { x: 32, y: 48, r: 1.3, color: '#FFFFFF', duration: '2.7s', delay: '0.9s' },
  { x: 40, y: 63, r: 1.6, color: '#FEF08A', duration: '3.4s', delay: '2.2s' },
  { x: 48, y: 52, r: 1.2, color: '#FFFFFF', duration: '2.9s', delay: '1.0s' },
  { x: 56, y: 60, r: 1.5, color: '#FEF9C3', duration: '3.8s', delay: '0.3s' },
  { x: 64, y: 46, r: 1.4, color: '#FFFFFF', duration: '2.6s', delay: '1.8s' },
  { x: 70, y: 56, r: 1.9, color: '#FDE047', duration: '3.3s', delay: '0.7s' },
  { x: 78, y: 44, r: 1.3, color: '#FFFFFF', duration: '3.0s', delay: '1.4s' },
  { x: 85, y: 52, r: 1.6, color: '#FEF08A', duration: '2.5s', delay: '2.1s' },
  { x: 91, y: 42, r: 1.4, color: '#FFFFFF', duration: '3.7s', delay: '0.6s' },
  { x: 12, y: 68, r: 1.2, color: '#FEF9C3', duration: '3.1s', delay: '1.9s' },
  { x: 22, y: 74, r: 1.5, color: '#FFFFFF', duration: '2.8s', delay: '0.2s' },
  { x: 76, y: 72, r: 1.4, color: '#FEF08A', duration: '3.4s', delay: '1.1s' },
  { x: 88, y: 66, r: 1.3, color: '#FFFFFF', duration: '2.9s', delay: '1.6s' },
];

const CONSTELLATION_LINES: Array<[number, number, number, number]> = [
  [11, 24, 16, 14],
  [16, 14, 24, 10],
  [24, 10, 29, 22],
  [29, 22, 21, 31],
  [63, 21, 68, 13],
  [68, 13, 77, 16],
  [77, 16, 82, 26],
  [82, 26, 73, 29],
  [14, 52, 19, 45],
  [19, 45, 32, 48],
];

export function Stars() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g stroke="#CBD5E1" strokeWidth="0.22" opacity="0.35" strokeLinecap="round">
        {CONSTELLATION_LINES.map(([x1, y1, x2, y2], idx) => (
          <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      {STARS.map((star, idx) => {
        const style = {
          '--twinkle-duration': star.duration,
          '--twinkle-delay': star.delay,
          transformOrigin: `${star.x}px ${star.y}px`,
        } as CSSProperties;
        return (
          <circle
            key={idx}
            cx={star.x}
            cy={star.y}
            r={star.r * 0.34}
            fill={star.color}
            className="animate-twinkle"
            style={style}
          />
        );
      })}
    </svg>
  );
}
