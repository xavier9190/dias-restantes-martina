import { Herd } from './Herd';

const GRASS_TUFTS = [
  { left: '15%', top: '34%' },
  { left: '25%', top: '35%' },
  { left: '37%', top: '16%' },
  { left: '49%', top: '42%' },
  { left: '61%', top: '12%' },
  { left: '78%', top: '31%' },
  { left: '84%', top: '19%' },
  { left: '29%', top: '61%' },
  { left: '74%', top: '60%' },
];

function GrassTuft({ left, top }: { left: string; top: string }) {
  return (
    <svg
      viewBox="0 0 20 14"
      aria-hidden="true"
      className="pointer-events-none absolute h-2.5 w-3.5 text-[#15803D]/55"
      style={{ left, top }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    >
      <path d="M10 12 L10 3" />
      <path d="M8 12 L4 5" />
      <path d="M12 12 L16 5" />
    </svg>
  );
}

interface FieldProps {
  isParty?: boolean;
}

export function Field({ isParty = false }: FieldProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[70.8dvh] bottom-0 z-10 overflow-hidden"
    >
      {/* Morro verde semicircular mais largo que a tela (curvatura de planeta) */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-[145%] w-[142%] border-t-[4px] border-[#BBF7D0]"
        style={{
          borderTopLeftRadius: '50% 42%',
          borderTopRightRadius: '50% 42%',
          background:
            'radial-gradient(68% 48% at 50% 18%, #9AE66E 0%, #86EFAC 38%, #68C964 76%, #4ADE80 100%)',
          boxShadow: 'inset 0 8px 20px rgba(255, 255, 255, 0.25)',
        }}
      />

      {/* Tufos de grama pequenos */}
      <div className="relative mx-auto h-full w-full max-w-[600px]">
        {GRASS_TUFTS.map((tuft, idx) => (
          <GrassTuft key={idx} left={tuft.left} top={tuft.top} />
        ))}
        <Herd isParty={isParty} />
      </div>
    </div>
  );
}
