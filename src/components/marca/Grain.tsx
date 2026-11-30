/**
 * Textura granulada (grain) das peças da marca.
 * SVG feTurbulence estático em data URI: sem canvas, sem animação.
 * A seção-pai precisa de `relative`.
 */
const RUIDO = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -0.2'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>`,
)}")`;

export default function Grain({
  opacidade = 0.08,
  className = "",
}: {
  /** Entre 0.06 e 0.1. */
  opacidade?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 mix-blend-overlay ${className}`}
      style={{ backgroundImage: RUIDO, backgroundSize: "240px 240px", opacity: opacidade }}
    />
  );
}
