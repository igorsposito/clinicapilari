import { useId } from "react";

/**
 * Símbolo Pilari (provisório, até chegar o vetor oficial).
 * Círculo preenchido com o dente e o pilar VAZADOS via mask: funciona
 * sobre qualquer fundo. A cor vem de currentColor (use text-*).
 */
export default function SimboloPilari({
  className,
  titulo,
}: {
  className?: string;
  /** Se informado, o símbolo deixa de ser decorativo e ganha nome acessível. */
  titulo?: string;
}) {
  const maskId = `pilari-mask-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      {...(titulo ? { role: "img", "aria-label": titulo } : { "aria-hidden": true })}
      focusable="false"
    >
      <defs>
        <mask id={maskId}>
          <rect width="200" height="200" fill="#fff" />
          <g fill="#000">
            <path d="M72 40C58 40 50 52 52 68C54 82 60 92 64 100H136C140 92 146 82 148 68C150 52 142 40 128 40C116 40 110 47 100 47C90 47 84 40 72 40Z" />
            <rect x="60" y="106" width="80" height="9" rx="1.5" />
            <rect x="68" y="121" width="13" height="34" rx="1" />
            <rect x="93.5" y="121" width="13" height="34" rx="1" />
            <rect x="119" y="121" width="13" height="34" rx="1" />
            <rect x="56" y="161" width="88" height="9" rx="1.5" />
          </g>
        </mask>
      </defs>
      <circle cx="100" cy="100" r="96" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}
