import type { CSSProperties } from 'react';
import type { ThemeMode } from '../lib/theme';

interface CloudsProps {
  theme: ThemeMode;
}

function CartoonCloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 96" className={className} fill="none" aria-hidden="true">
      <path
        d="M26 84H194C207.2 84 216 74.6 216 63.2C216 52.8 208 44.2 197.4 42.8C194.8 24.4 179.2 10.4 160.2 10.4C150.2 10.4 141.1 14.3 134.4 20.8C127.6 9.8 115.4 2.4 101.4 2.4C80.1 2.4 62.8 19.3 62.2 40.3C59.8 39.7 57.3 39.4 54.7 39.4C37.6 39.4 23.8 53.1 23.4 70.1C14.8 71.2 8 76.2 8 81.2C8 82.9 16.2 84 26 84Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function Clouds({ theme }: CloudsProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Nuvens suaves no domo azul (apenas tema dia) */}
      {theme === 'day' && (
        <>
          <div
            className="animate-cloud-drift absolute top-[6.5%] left-[6%] w-[24%] max-w-[140px] opacity-65"
            style={{ '--cloud-duration': '15s', '--cloud-delay': '0s' } as CSSProperties}
          >
            <CartoonCloud className="w-full h-auto" />
          </div>
          <div
            className="animate-cloud-drift absolute top-[21%] left-[67%] w-[20%] max-w-[120px] opacity-55"
            style={{ '--cloud-duration': '18s', '--cloud-delay': '-5s' } as CSSProperties}
          >
            <CartoonCloud className="w-full h-auto" />
          </div>
        </>
      )}

      {/* Nuvens brancas nas bordas esquerda e direita (fiel à referência) */}
      {/* Superior direita */}
      <CartoonCloud className="absolute top-[4.8%] -right-[3%] w-[31%] min-w-[115px] max-w-[235px] opacity-95" />

      {/* Superior esquerda */}
      <CartoonCloud className="absolute top-[15.2%] -left-[4%] w-[29%] min-w-[110px] max-w-[225px] opacity-95" />

      {/* Média direita */}
      <CartoonCloud className="absolute top-[34.6%] -right-[4%] w-[24%] min-w-[92px] max-w-[185px] opacity-95" />

      {/* Inferior esquerda */}
      <CartoonCloud className="absolute top-[61.6%] -left-[5%] w-[26%] min-w-[98px] max-w-[200px] opacity-95" />
    </div>
  );
}
