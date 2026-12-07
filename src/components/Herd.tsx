interface MiniAnimalProps {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}

function MiniCow({ x, y, scale = 1, flip = false }: MiniAnimalProps) {
  const transform = flip
    ? `translate(${x} ${y}) scale(${-scale} ${scale})`
    : `translate(${x} ${y}) scale(${scale})`;

  return (
    <g transform={transform}>
      <ellipse cx="0" cy="14" rx="15" ry="3.6" fill="#166534" opacity="0.22" />
      {/* Pernas traseiras e dianteiras */}
      <rect x="-11" y="6" width="4" height="8" rx="1.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
      <rect x="-3" y="7" width="4" height="7" rx="1.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
      <rect x="4" y="6" width="4" height="8" rx="1.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
      <rect x="-11" y="12" width="4" height="2" rx="1" fill="#334155" />
      <rect x="-3" y="12" width="4" height="2" rx="1" fill="#334155" />
      <rect x="4" y="12" width="4" height="2" rx="1" fill="#334155" />

      {/* Cauda */}
      <path d="M-13 0 Q-18 -2 -16 4" fill="none" stroke="#1E293B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="-16" cy="5" r="1.4" fill="#334155" />

      {/* Corpo */}
      <ellipse cx="-2" cy="2" rx="12" ry="7.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
      {/* Manchas */}
      <path d="M-9 -2 Q-4 -4 -3 0 Q-6 3 -10 1 Z" fill="#334155" />
      <path d="M0 3 Q4 1 5 5 Q1 7 -1 4 Z" fill="#334155" />

      {/* Cabeça */}
      <circle cx="9.5" cy="-3" r="6.4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.3" />
      {/* Manchinha na cabeça */}
      <path d="M6 -8 Q10 -9 12 -5 Q8 -4 6 -6 Z" fill="#334155" />
      {/* Orelhas e chifres */}
      <ellipse cx="4" cy="-6" rx="2.6" ry="1.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" transform="rotate(-20 4 -6)" />
      <ellipse cx="14.5" cy="-5.5" rx="2.5" ry="1.4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" transform="rotate(20 14.5 -5.5)" />
      <path d="M6.5 -9 L5.5 -12 L8 -10 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth="0.9" />
      <path d="M11.8 -9 L13 -12 L10.2 -10 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth="0.9" />
      {/* Olhos */}
      <circle cx="7.6" cy="-4" r="1.1" fill="#0F172A" />
      <circle cx="11.6" cy="-3.8" r="1.1" fill="#0F172A" />
      {/* Focinho rosa */}
      <ellipse cx="10.2" cy="0.2" rx="4.7" ry="3.2" fill="#FDA4AF" stroke="#1E293B" strokeWidth="1.1" />
      <circle cx="8.6" cy="-0.4" r="0.6" fill="#9F1239" />
      <circle cx="11.6" cy="-0.4" r="0.6" fill="#9F1239" />
      <path d="M8.8 1.2 Q10.2 2.3 11.6 1.2" fill="none" stroke="#1E293B" strokeWidth="0.8" strokeLinecap="round" />
    </g>
  );
}

function MiniHorse({ x, y, scale = 1, flip = false }: MiniAnimalProps) {
  const transform = flip
    ? `translate(${x} ${y}) scale(${-scale} ${scale})`
    : `translate(${x} ${y}) scale(${scale})`;

  return (
    <g transform={transform}>
      <ellipse cx="0" cy="14" rx="13" ry="3.3" fill="#166534" opacity="0.22" />
      {/* Cauda avermelhada */}
      <path d="M10 -1 Q17 -4 15 4 Q12 4 10 1 Z" fill="#991B1B" stroke="#1E293B" strokeWidth="1.1" />

      {/* Pernas */}
      <rect x="-8" y="6" width="3.5" height="8" rx="1.4" fill="#CA8A04" stroke="#1E293B" strokeWidth="1.15" />
      <rect x="-2" y="6.5" width="3.5" height="7.5" rx="1.4" fill="#CA8A04" stroke="#1E293B" strokeWidth="1.15" />
      <rect x="5" y="6" width="3.5" height="8" rx="1.4" fill="#CA8A04" stroke="#1E293B" strokeWidth="1.15" />
      <rect x="-8" y="12" width="3.5" height="2" rx="1" fill="#7F1D1D" />
      <rect x="-2" y="12" width="3.5" height="2" rx="1" fill="#7F1D1D" />
      <rect x="5" y="12" width="3.5" height="2" rx="1" fill="#7F1D1D" />

      {/* Corpo + pescoço */}
      <path
        d="M-9 -9 L-3 -9 L-3 -1 L10 -1 C12 -1 13 2 11 6.5 L-9 6.5 Z"
        fill="#D97706"
        stroke="#1E293B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <ellipse cx="1" cy="2.8" rx="9" ry="4.6" fill="#EAB308" opacity="0.55" />

      {/* Crina */}
      <path
        d="M-3 -12 Q2 -10 1 -6 Q3 -4 1 -1 L-3 -1 Z"
        fill="#991B1B"
        stroke="#1E293B"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />

      {/* Cabeça e focinho */}
      <rect x="-12" y="-12" width="9.5" height="8.5" rx="3" fill="#D97706" stroke="#1E293B" strokeWidth="1.2" />
      <ellipse cx="-12.5" cy="-7.2" rx="3.4" ry="3.2" fill="#FDE2E4" stroke="#1E293B" strokeWidth="1.1" />
      <circle cx="-13.6" cy="-8" r="0.6" fill="#1E293B" />
      <circle cx="-11.6" cy="-8" r="0.6" fill="#1E293B" />
      <line x1="-15.5" y1="-6.6" x2="-9.4" y2="-6.6" stroke="#1E293B" strokeWidth="0.9" />
      {/* Olho e orelha */}
      <circle cx="-7.2" cy="-8.6" r="1.2" fill="#0F172A" />
      <circle cx="-7.5" cy="-9" r="0.38" fill="#FFFFFF" />
      <path d="M-5 -12 L-3.6 -15.5 L-2.2 -12 Z" fill="#D97706" stroke="#1E293B" strokeWidth="1" />
    </g>
  );
}

export function Herd() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 130"
      preserveAspectRatio="xMidYMin meet"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-full w-full"
    >
      {/* 4 vaquinhas malhadas pastando */}
      <MiniCow x={68} y={63} scale={0.98} />
      <MiniCow x={128} y={40} scale={0.96} />
      <MiniCow x={228} y={32} scale={0.94} flip />
      <MiniCow x={332} y={62} scale={0.98} flip />

      {/* 4 cavalinhos dourados minúsculos */}
      <MiniHorse x={178} y={18} scale={0.9} />
      <MiniHorse x={274} y={20} scale={0.9} />
      <MiniHorse x={162} y={76} scale={0.96} />
      <MiniHorse x={252} y={73} scale={0.96} />
    </svg>
  );
}
