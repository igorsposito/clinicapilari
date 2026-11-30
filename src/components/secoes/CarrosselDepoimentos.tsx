"use client";

import { useState } from "react";
import type { Avaliacao } from "@/content/depoimentos";
import { Estrelas, LogoGoogle } from "@/components/marca/Google";

function Seta({ invertida = false }: { invertida?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`h-4 w-4 ${invertida ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

const BOTAO_SETA =
  "inline-flex h-12 w-12 items-center justify-center rounded-full border border-verde-800/25 text-verde-800 transition-colors hover:border-verde-800 hover:bg-verde-800 hover:text-white";

/** Uma avaliação por vez, com crossfade. Setas e bolinhas acessíveis. */
export default function CarrosselDepoimentos({
  avaliacoes,
}: {
  avaliacoes: Avaliacao[];
}) {
  const [atual, setAtual] = useState(0);
  const total = avaliacoes.length;
  const ir = (i: number) => setAtual((i + total) % total);

  return (
    <div
      role="group"
      aria-roledescription="carrossel"
      aria-label="Avaliações no Google"
    >
      <span
        aria-hidden="true"
        // glifo serifado só neste elemento gráfico: as aspas da Jost parecem barras
        className="block h-16 font-[Georgia,'Times_New_Roman',serif] text-[8rem] leading-[0.95] text-dourado-600 select-none sm:h-20 sm:text-[10rem]"
      >
        &ldquo;
      </span>

      {/* Todos ocupam a mesma célula: troca com crossfade, sem pulo de altura */}
      <div className="mt-4 grid" aria-live="polite">
        {avaliacoes.map((a, i) => {
          const ativo = i === atual;
          return (
            <figure
              key={a.autor}
              aria-roledescription="avaliação"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={!ativo}
              inert={!ativo}
              className={`[grid-area:1/1] transition-opacity duration-500 ease-out ${
                ativo ? "opacity-100" : "opacity-0"
              }`}
            >
              <blockquote className="font-titulo text-[clamp(1.25rem,2.2vw,1.5rem)] leading-[1.4] font-normal tracking-[-0.01em] text-verde-800">
                <p>{a.texto}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="flex flex-col">
                  <span className="font-semibold text-texto">{a.autor}</span>
                  <span className="mt-1 flex items-center gap-2 text-sm text-texto-suave">
                    <Estrelas className="text-[0.85rem]" />
                    <span>no Google</span>
                  </span>
                </span>
                <LogoGoogle className="ml-auto h-6 w-6 shrink-0" />
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-linha pt-6">
        <div className="flex items-center">
          {avaliacoes.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ir para a avaliação ${i + 1}`}
              aria-current={i === atual ? "true" : undefined}
              className="group inline-flex h-12 w-12 items-center justify-center first:-ml-4"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === atual
                    ? "w-6 bg-verde-800"
                    : "w-2 bg-verde-800/25 group-hover:bg-verde-800/50"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => ir(atual - 1)}
            aria-label="Avaliação anterior"
            className={BOTAO_SETA}
          >
            <Seta invertida />
          </button>
          <button
            type="button"
            onClick={() => ir(atual + 1)}
            aria-label="Próxima avaliação"
            className={BOTAO_SETA}
          >
            <Seta />
          </button>
        </div>
      </div>
    </div>
  );
}
