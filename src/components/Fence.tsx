const PICKETS = [12, 62, 112, 162, 212, 262, 312, 362];

export function Fence() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[13.5dvh] min-h-[78px] max-h-[188px]"
    >
      <svg
        viewBox="0 0 400 104"
        preserveAspectRatio="none"
        className="h-full w-full drop-shadow-[0_-2px_6px_rgba(66,32,6,0.18)]"
      >
        {/* Duas travessas horizontais marrons */}
        <g stroke="#422006" strokeWidth="2.2">
          <rect x="-4" y="34" width="408" height="12" fill="#854D0E" />
          <rect x="-4" y="72" width="408" height="12" fill="#854D0E" />
        </g>
        <line x1="0" y1="37" x2="400" y2="37" stroke="#A16207" strokeWidth="2" opacity="0.7" />
        <line x1="0" y1="75" x2="400" y2="75" stroke="#A16207" strokeWidth="2" opacity="0.7" />

        {/* Estacas verticais com ponta triangular, textura e pregos */}
        {PICKETS.map((x) => (
          <g key={x}>
            <path
              d={`M${x} 18 L${x + 13} 4 L${x + 26} 18 L${x + 26} 106 L${x} 106 Z`}
              fill="#A16207"
              stroke="#422006"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Chanfro lateral mais escuro para profundidade cartoon */}
            <path
              d={`M${x + 18} 10 L${x + 25} 18 L${x + 25} 105 L${x + 18} 105 Z`}
              fill="#854D0E"
              opacity="0.7"
            />
            {/* Linhas sutis de textura de madeira */}
            <line
              x1={x + 8}
              y1="22"
              x2={x + 8}
              y2="100"
              stroke="#713F12"
              strokeWidth="1.2"
              opacity="0.45"
            />
            <line
              x1={x + 15}
              y1="15"
              x2={x + 15}
              y2="98"
              stroke="#713F12"
              strokeWidth="1.1"
              opacity="0.35"
            />
            {/* Pregos nas travessas */}
            <circle cx={x + 13} cy="40" r="2.6" fill="#422006" />
            <circle cx={x + 13} cy="78" r="2.6" fill="#422006" />
            <circle cx={x + 12.4} cy="39.4" r="0.8" fill="#A16207" opacity="0.7" />
            <circle cx={x + 12.4} cy="77.4" r="0.8" fill="#A16207" opacity="0.7" />
          </g>
        ))}
      </svg>
    </div>
  );
}
