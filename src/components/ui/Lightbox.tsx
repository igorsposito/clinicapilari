"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Imagem } from "@/content/imagens";

type Props = {
  fotos: Imagem[];
  /** Índice da foto aberta, ou null (fechado). */
  aberta: number | null;
  onMudar: (indice: number | null) => void;
  /** Nome acessível do diálogo (ex.: "Galeria de fotos da estrutura"). */
  rotulo: string;
  /** Legenda por foto; padrão: o alt. */
  legendas?: string[];
};

/**
 * Foto ampliada em tela cheia: <dialog> nativo (modal: Esc fecha e o resto
 * da página fica inerte). Setas do teclado e botões navegam; clicar fora da
 * foto fecha. Ao fechar, o foco volta para quem abriu.
 */
export default function Lightbox({ fotos, aberta, onMudar, rotulo, legendas }: Props) {
  const dialogoRef = useRef<HTMLDialogElement>(null);
  const fecharRef = useRef<HTMLButtonElement>(null);
  const origemRef = useRef<HTMLElement | null>(null);

  const estaAberta = aberta !== null;

  // Abre o modal, foca o "fechar" e trava o scroll da página
  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!estaAberta || !dialogo) return;
    origemRef.current = document.activeElement as HTMLElement | null;
    if (!dialogo.open) dialogo.showModal();
    fecharRef.current?.focus();
    const html = document.documentElement;
    const anterior = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = anterior;
    };
  }, [estaAberta]);

  const fechar = () => dialogoRef.current?.close();
  const aoFechar = () => {
    onMudar(null);
    origemRef.current?.focus();
  };
  const navegar = useCallback(
    (passo: number) => {
      if (aberta === null) return;
      onMudar((aberta + passo + fotos.length) % fotos.length);
    },
    [aberta, fotos.length, onMudar],
  );

  const atual = aberta === null ? null : fotos[aberta];
  const varias = fotos.length > 1;

  return (
    <dialog
      ref={dialogoRef}
      aria-label={rotulo}
      onClose={aoFechar}
      onClick={(e) => {
        if (e.target === e.currentTarget) fechar();
      }}
      onKeyDown={(e) => {
        if (!varias) return;
        if (e.key === "ArrowRight") navegar(1);
        if (e.key === "ArrowLeft") navegar(-1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-verde-950/95 p-0 text-white backdrop:bg-transparent open:flex open:flex-col"
    >
      {atual && aberta !== null && (
        <>
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="font-titulo text-lg tabular-nums" aria-live="polite">
              {varias ? `${aberta + 1} / ${fotos.length}` : ""}
            </p>
            <button
              ref={fecharRef}
              type="button"
              onClick={fechar}
              aria-label="Fechar"
              className="inline-flex h-12 w-12 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 4l12 12M16 4 4 16" />
              </svg>
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-24"
            onClick={(e) => {
              if (e.target === e.currentTarget) fechar();
            }}
          >
            <figure className="flex max-h-full flex-col items-center">
              <Image
                key={atual.src}
                src={atual.src}
                alt={atual.alt}
                width={atual.largura}
                height={atual.altura}
                sizes="(min-width: 1024px) 80vw, 100vw"
                className="max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-[4px] object-contain"
              />
              <figcaption className="mt-4 text-center text-sm text-white/75">
                {legendas?.[aberta] ?? atual.alt}
              </figcaption>
            </figure>

            {varias && (
              <>
                <BotaoSeta direcao="anterior" onClick={() => navegar(-1)} />
                <BotaoSeta direcao="proxima" onClick={() => navegar(1)} />
              </>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}

function BotaoSeta({ direcao, onClick }: { direcao: "anterior" | "proxima"; onClick: () => void }) {
  const anterior = direcao === "anterior";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={anterior ? "Foto anterior" : "Próxima foto"}
      className={`absolute bottom-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-dourado-400 hover:text-dourado-300 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 ${
        anterior ? "left-4 sm:left-6" : "right-4 sm:right-6"
      }`}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className={`h-4 w-4 ${anterior ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
      </svg>
    </button>
  );
}
