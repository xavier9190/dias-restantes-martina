import type { CSSProperties } from 'react';

const FALLING_CONFETTI = [
  { left: '6%', color: '#F472B6', delay: '0s', duration: '4.1s', shape: 'rect' },
  { left: '13%', color: '#FDE047', delay: '-1.5s', duration: '4.6s', shape: 'dot' },
  { left: '21%', color: '#60A5FA', delay: '-2.8s', duration: '3.9s', shape: 'rect' },
  { left: '29%', color: '#4ADE80', delay: '-0.7s', duration: '4.9s', shape: 'rect' },
  { left: '37%', color: '#C084FC', delay: '-3.1s', duration: '4.3s', shape: 'dot' },
  { left: '46%', color: '#FB7185', delay: '-1.9s', duration: '4.5s', shape: 'rect' },
  { left: '54%', color: '#FDE047', delay: '-0.4s', duration: '4.0s', shape: 'rect' },
  { left: '62%', color: '#38BDF8', delay: '-2.3s', duration: '4.8s', shape: 'dot' },
  { left: '70%', color: '#F472B6', delay: '-3.6s', duration: '4.2s', shape: 'rect' },
  { left: '78%', color: '#34D399', delay: '-1.1s', duration: '4.7s', shape: 'rect' },
  { left: '86%', color: '#A78BFA', delay: '-2.0s', duration: '4.4s', shape: 'dot' },
  { left: '93%', color: '#FBBF24', delay: '-0.9s', duration: '4.0s', shape: 'rect' },
] as const;

const POP_BURSTS = [
  { left: '18%', top: '44%', color: '#F472B6', dx: '-46px', dy: '-95px', delay: '0s', duration: '2.2s' },
  { left: '22%', top: '46%', color: '#FDE047', dx: '32px', dy: '-105px', delay: '-0.6s', duration: '2.4s' },
  { left: '24%', top: '42%', color: '#60A5FA', dx: '-22px', dy: '-85px', delay: '-1.2s', duration: '2.1s' },
  { left: '48%', top: '40%', color: '#A78BFA', dx: '-48px', dy: '-110px', delay: '-0.3s', duration: '2.5s' },
  { left: '50%', top: '41%', color: '#FB7185', dx: '45px', dy: '-108px', delay: '-1.0s', duration: '2.3s' },
  { left: '52%', top: '39%', color: '#4ADE80', dx: '8px', dy: '-118px', delay: '-1.7s', duration: '2.2s' },
  { left: '76%', top: '45%', color: '#FDE047', dx: '-36px', dy: '-98px', delay: '-0.5s', duration: '2.4s' },
  { left: '80%', top: '43%', color: '#38BDF8', dx: '42px', dy: '-96px', delay: '-1.4s', duration: '2.1s' },
  { left: '82%', top: '47%', color: '#F472B6', dx: '-14px', dy: '-88px', delay: '-2.0s', duration: '2.3s' },
  { left: '34%', top: '26%', color: '#FBBF24', dx: '-44px', dy: '-70px', delay: '-0.8s', duration: '2.4s' },
  { left: '66%', top: '26%', color: '#34D399', dx: '44px', dy: '-72px', delay: '-1.5s', duration: '2.4s' },
] as const;

export function Confetti() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-25 overflow-hidden"
    >
      {/* Cascata contínua de confetes */}
      {FALLING_CONFETTI.map((piece, idx) => (
        <span
          key={`fall-${idx}`}
          className={`animate-confetti absolute top-0 ${
            piece.shape === 'dot' ? 'h-2.5 w-2.5 rounded-full' : 'h-3.5 w-2 rounded-xs'
          }`}
          style={
            {
              left: piece.left,
              backgroundColor: piece.color,
              '--confetti-delay': piece.delay,
              '--confetti-duration': piece.duration,
            } as CSSProperties
          }
        />
      ))}

      {/* Rajadas popando em volta dos mascotes e título */}
      {POP_BURSTS.map((burst, idx) => (
        <span
          key={`pop-${idx}`}
          className="animate-confetti-pop absolute h-2.5 w-2.5 rounded-xs"
          style={
            {
              left: burst.left,
              top: burst.top,
              backgroundColor: burst.color,
              '--pop-x': burst.dx,
              '--pop-y': burst.dy,
              '--pop-delay': burst.delay,
              '--pop-duration': burst.duration,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
