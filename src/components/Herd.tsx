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

function MiniSheep({ x, y, scale = 1, flip = false }: MiniAnimalProps) {
  const transform = flip
    ? `translate(${x} ${y}) scale(${-scale} ${scale})`
    : `translate(${x} ${y}) scale(${scale})`;

  return (
    <g transform={transform}>
      <ellipse cx="0" cy="14" rx="13" ry="3.4" fill="#166534" opacity="0.22" />
      {/* Perninhas pêssego com casquinhos marrons */}
      <rect x="-9" y="6.5" width="3.6" height="7" rx="1.4" fill="#FED7AA" stroke="#4A332D" strokeWidth="1.1" />
      <rect x="-3" y="7" width="3.6" height="6.8" rx="1.4" fill="#FED7AA" stroke="#4A332D" strokeWidth="1.1" />
      <rect x="4" y="6.5" width="3.6" height="7" rx="1.4" fill="#FED7AA" stroke="#4A332D" strokeWidth="1.1" />
      <rect x="-9" y="11.6" width="3.6" height="2" rx="0.9" fill="#5C4033" />
      <rect x="-3" y="11.8" width="3.6" height="2" rx="0.9" fill="#5C4033" />
      <rect x="4" y="11.6" width="3.6" height="2" rx="0.9" fill="#5C4033" />

      {/* Rabinho fofo */}
      <circle cx="13" cy="1" r="2.6" fill="#FFFDF9" stroke="#4A332D" strokeWidth="1.1" />

      {/* Corpo fofinho de lã */}
      <path
        d="M-11 2 C-13 -2 -10 -7 -5 -7 C-2 -9 4 -9 7 -7 C12 -7 14 -2 12 2 C14 6 10 9 5 8 C2 10 -4 10 -7 8 C-12 9 -14 5 -11 2 Z"
        fill="#FFFDF9"
        stroke="#4A332D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Orelha esquerda */}
      <ellipse
        cx="-11"
        cy="-4.5"
        rx="3.4"
        ry="1.7"
        fill="#FED7AA"
        stroke="#4A332D"
        strokeWidth="1.05"
        transform="rotate(-18 -11 -4.5)"
      />
      <ellipse
        cx="-11"
        cy="-4.3"
        rx="2"
        ry="0.8"
        fill="#FDA4AF"
        transform="rotate(-18 -11 -4.3)"
      />

      {/* Topete de lã da cabeça */}
      <path
        d="M-9 -6 C-10 -11 -5 -14 -1 -12 C2 -14 7 -11 6 -6 Z"
        fill="#FFFDF9"
        stroke="#4A332D"
        strokeWidth="1.15"
      />

      {/* Rostinho */}
      <ellipse cx="-2" cy="-3.5" rx="6.5" ry="5.5" fill="#FFEDD5" stroke="#4A332D" strokeWidth="1.15" />
      {/* Bochechas rosadas */}
      <ellipse cx="-5.8" cy="-2" rx="1.5" ry="0.9" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="1.6" cy="-2" rx="1.5" ry="0.9" fill="#FDA4AF" opacity="0.85" />
      {/* Olhos */}
      <circle cx="-4.3" cy="-4.3" r="1.15" fill="#291D19" />
      <circle cx="0.2" cy="-4.3" r="1.15" fill="#291D19" />
      <circle cx="-4.6" cy="-4.7" r="0.38" fill="#FFFFFF" />
      <circle cx="-0.1" cy="-4.7" r="0.38" fill="#FFFFFF" />
      {/* Narizinho e sorriso */}
      <path d="M-2.8 -2.8 L-2 -2 L-1.2 -2.8" fill="none" stroke="#FB7185" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M-3.3 -1.4 Q-2 -0.4 -0.7 -1.4" fill="none" stroke="#4A332D" strokeWidth="0.85" strokeLinecap="round" />

      {/* Orelha direita */}
      <ellipse
        cx="5.2"
        cy="-4.5"
        rx="3.4"
        ry="1.7"
        fill="#FED7AA"
        stroke="#4A332D"
        strokeWidth="1.05"
        transform="rotate(18 5.2 -4.5)"
      />
      <ellipse
        cx="5.2"
        cy="-4.3"
        rx="2"
        ry="0.8"
        fill="#FDA4AF"
        transform="rotate(18 5.2 -4.3)"
      />

      {/* Franjinha de lã sobre a testa */}
      <path
        d="M-7.5 -7 C-6 -9.5 -3 -8.5 -2 -7.2 C-0.5 -9 2.5 -9 4 -6.8"
        fill="#FFFDF9"
        stroke="#4A332D"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </g>
  );
}

interface HerdProps {
  isParty?: boolean;
}

function PartyImage({
  href,
  x,
  y,
  scale = 1,
  flip = false,
}: MiniAnimalProps & { href: string }) {
  const transform = flip
    ? `translate(${x} ${y}) scale(${-scale} ${scale})`
    : `translate(${x} ${y}) scale(${scale})`;

  return (
    <g transform={transform}>
      <image href={href} x={-24} y={-28} width={48} height={46} />
    </g>
  );
}

export function Herd({ isParty = false }: HerdProps) {
  if (isParty) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 400 130"
        preserveAspectRatio="xMidYMin meet"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-full w-full"
      >
        {/* 4 vaquinhas com chapéu de festa */}
        <PartyImage href="/herd/mini-vaquinha-festa.svg" x={62} y={56} scale={0.94} />
        <PartyImage href="/herd/mini-vaquinha-festa.svg" x={126} y={35} scale={0.92} />
        <PartyImage href="/herd/mini-vaquinha-festa.svg" x={232} y={28} scale={0.9} flip />
        <PartyImage href="/herd/mini-vaquinha-festa.svg" x={338} y={58} scale={0.94} flip />

        {/* 4 cavalinhos com chapéu de festa */}
        <PartyImage href="/herd/mini-cavalo-festa.svg" x={178} y={16} scale={0.86} />
        <PartyImage href="/herd/mini-cavalo-festa.svg" x={278} y={18} scale={0.86} />
        <PartyImage href="/herd/mini-cavalo-festa.svg" x={156} y={76} scale={0.92} />
        <PartyImage href="/herd/mini-cavalo-festa.svg" x={252} y={74} scale={0.92} />

        {/* 4 ovelhinhas com chapéu de festa */}
        <PartyImage href="/herd/mini-ovelha-festa.svg" x={102} y={78} scale={0.92} />
        <PartyImage href="/herd/mini-ovelha-festa.svg" x={204} y={54} scale={0.94} />
        <PartyImage href="/herd/mini-ovelha-festa.svg" x={302} y={42} scale={0.88} flip />
        <PartyImage href="/herd/mini-ovelha-festa.svg" x={296} y={79} scale={0.92} flip />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 130"
      preserveAspectRatio="xMidYMin meet"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-full w-full"
    >
      {/* 4 vaquinhas malhadas pastando */}
      <MiniCow x={62} y={56} scale={0.94} />
      <MiniCow x={126} y={35} scale={0.92} />
      <MiniCow x={232} y={28} scale={0.9} flip />
      <MiniCow x={338} y={58} scale={0.94} flip />

      {/* 4 cavalinhos dourados minúsculos */}
      <MiniHorse x={178} y={16} scale={0.86} />
      <MiniHorse x={278} y={18} scale={0.86} />
      <MiniHorse x={156} y={76} scale={0.92} />
      <MiniHorse x={252} y={74} scale={0.92} />

      {/* 4 ovelhinhas fofas pastando no cercado */}
      <MiniSheep x={102} y={78} scale={0.92} />
      <MiniSheep x={204} y={54} scale={0.94} />
      <MiniSheep x={302} y={42} scale={0.88} flip />
      <MiniSheep x={296} y={79} scale={0.92} flip />
    </svg>
  );
}
