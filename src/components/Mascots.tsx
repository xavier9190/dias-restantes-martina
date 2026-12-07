export function Mascots() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[43dvh] z-20 h-[23dvh]"
    >
      {/* Cavalo à esquerda (~9% a ~47% da largura) */}
      <div className="animate-mascot-horse absolute left-[7%] top-[4%] flex h-[92%] w-[41%] items-center justify-center">
        <img
          src="/cavalo.png"
          alt="Cavalinho mascote"
          draggable={false}
          fetchPriority="high"
          className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(15,23,42,0.18)]"
        />
      </div>

      {/* Vaquinha à direita (~51% a ~95% da largura) */}
      <div className="animate-mascot-cow absolute right-[4.5%] top-[8%] flex h-[86%] w-[45.5%] items-center justify-center">
        <img
          src="/vaquinha.png"
          alt="Vaquinha mascote"
          draggable={false}
          fetchPriority="high"
          className="h-full w-full scale-[1.24] object-contain drop-shadow-[0_8px_14px_rgba(15,23,42,0.18)]"
        />
      </div>
    </div>
  );
}
