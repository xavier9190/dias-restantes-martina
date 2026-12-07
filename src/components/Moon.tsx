export function Moon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
      style={{ top: 'max(0.85rem, 2.2dvh, env(safe-area-inset-top))' }}
    >
      <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center">
        <div
          className="absolute inset-[-42%] rounded-full opacity-65 blur-md"
          style={{
            background:
              'radial-gradient(circle, rgba(254,240,138,0.75) 0%, rgba(253,224,71,0.28) 55%, rgba(253,224,71,0) 78%)',
          }}
        />
        <svg
          viewBox="0 0 64 64"
          className="relative h-full w-full drop-shadow-[0_2px_10px_rgba(254,240,138,0.45)]"
          fill="none"
        >
          <path
            d="M42.5 11.5C34.2 12.2 27.6 19.2 27.6 27.7C27.6 36.7 34.9 44 43.9 44C46.5 44 49 43.4 51.2 42.3C48.1 48.6 41.6 53 34 53C23.5 53 15 44.5 15 34C15 23.5 23.5 15 34 15C37 15 39.9 15.7 42.5 17V11.5Z"
            fill="#FEF08A"
          />
          <circle cx="25" cy="28" r="2" fill="#FDE047" opacity="0.6" />
          <circle cx="30" cy="41" r="1.4" fill="#FDE047" opacity="0.55" />
        </svg>
      </div>
    </div>
  );
}
