import type { CSSProperties } from "react";

/**
 * Silhueta de dente (só o contorno) para fundo de seção. A linha tem
 * espessura fixa em px mesmo com o desenho enorme (non-scaling-stroke).
 * A seção-pai precisa de `relative overflow-hidden`.
 */
export default function DenteSilhueta({
  className = "",
  style,
  espessura = 1.5,
}: {
  className?: string;
  style?: CSSProperties;
  /** Espessura da linha em px. */
  espessura?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth={espessura}
      strokeLinejoin="round"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M32 14C26 8 14 8 11 18c-3 10 2 18 4 26 2 8 3 14 8 14s4-12 9-12 4 12 9 12 6-6 8-14 7-16 4-26C50 8 38 8 32 14Z"
      />
    </svg>
  );
}
