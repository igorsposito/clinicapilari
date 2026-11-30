import type { ReactNode } from "react";

/**
 * Moldura dourada só de linha, deslocada para trás da foto (direita/baixo):
 * a foto esconde o canto de cima/esquerda dela e dá a sensação de
 * profundidade. A margem à direita/embaixo reserva o espaço do
 * deslocamento. Elementos `absolute` passados em `children` (ex.: o ímã de
 * dente do Sobre) se posicionam em relação à foto.
 */
export default function FotoMoldura({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative mr-5 mb-5 sm:mr-6 sm:mb-6 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-5 translate-y-5 rounded-[4px] border-2 border-dourado-500 sm:translate-x-6 sm:translate-y-6"
      />
      <div className="relative rounded-[4px] shadow-[0_24px_50px_-20px_rgba(7,36,26,0.35)]">
        {children}
      </div>
    </div>
  );
}
