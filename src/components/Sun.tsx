export function Sun() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
      style={{ top: 'max(0.85rem, 2.2dvh, env(safe-area-inset-top))' }}
    >
      <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center">
        <div
          className="absolute inset-[-38%] rounded-full opacity-75 blur-md"
          style={{
            background:
              'radial-gradient(circle, rgba(254,240,138,0.95) 0%, rgba(253,224,71,0.45) 55%, rgba(253,224,71,0) 75%)',
          }}
        />
        <svg
          viewBox="0 0 80 80"
          className="relative h-full w-full drop-shadow-[0_2px_10px_rgba(250,204,21,0.6)]"
          fill="none"
        >
          <g stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" opacity="0.9">
            <line x1="40" y1="6" x2="40" y2="14" />
            <line x1="40" y1="66" x2="40" y2="74" />
            <line x1="6" y1="40" x2="14" y2="40" />
            <line x1="66" y1="40" x2="74" y2="40" />
            <line x1="16" y1="16" x2="21.5" y2="21.5" />
            <line x1="58.5" y1="58.5" x2="64" y2="64" />
            <line x1="64" y1="16" x2="58.5" y2="21.5" />
            <line x1="21.5" y1="58.5" x2="16" y2="64" />
          </g>
          <circle cx="40" cy="40" r="20" fill="#FDE047" />
          <circle cx="40" cy="40" r="16" fill="#FEF08A" opacity="0.7" />
          <circle cx="34" cy="34" r="4" fill="#FFFFFF" opacity="0.65" />
        </svg>
      </div>
    </div>
  );
}
