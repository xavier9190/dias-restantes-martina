interface MascotsProps {
  isParty?: boolean;
}

export function Mascots({ isParty = false }: MascotsProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[41.5dvh] z-20 h-[26.5dvh]"
    >
      {/* Cavalo à esquerda */}
      <div className="animate-mascot-horse absolute left-[2%] top-[2%] flex h-[80%] w-[34%] items-center justify-center">
        <img
          src={isParty ? '/cavalo-festa.png' : '/cavalo.png'}
          alt="Cavalinho mascote"
          draggable={false}
          fetchPriority="high"
          className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(15,23,42,0.18)]"
        />
      </div>

      {/* Ovelha no centro, levemente à frente */}
      <div className="animate-mascot-sheep absolute left-1/2 -translate-x-1/2 top-[17%] z-10 flex h-[82%] w-[36%] items-center justify-center">
        <img
          src={isParty ? '/ovelha-festa.png' : '/ovelha.png'}
          alt="Ovelhinha mascote"
          draggable={false}
          fetchPriority="high"
          className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(15,23,42,0.18)]"
        />
      </div>

      {/* Vaquinha à direita */}
      <div className="animate-mascot-cow absolute right-[1.5%] top-[5%] flex h-[78%] w-[37%] items-center justify-center">
        <img
          src={isParty ? '/vaquinha-festa.png' : '/vaquinha.png'}
          alt="Vaquinha mascote"
          draggable={false}
          fetchPriority="high"
          className={`h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(15,23,42,0.18)] ${
            isParty ? '' : 'scale-[1.24]'
          }`}
        />
      </div>
    </div>
  );
}
