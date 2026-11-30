"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Profissional } from "@/content/equipe";
import { useIndiceCarrossel } from "@/lib/useIndiceCarrossel";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

/**
 * Desktop: três colunas iguais, todos com o mesmo tamanho e alinhamento
 * (ninguém em destaque).
 * Mobile: carrossel horizontal com scroll-snap e contador (1/3).
 */
export default function EquipeLista({
  profissionais,
}: {
  profissionais: Profissional[];
}) {
  const listaRef = useRef<HTMLUListElement>(null);
  const indice = useIndiceCarrossel(listaRef);
  const [aberta, setAberta] = useState<number | null>(null);

  return (
    <div className="mt-14 sm:mt-16 lg:mt-24">
      <ul
        ref={listaRef}
        tabIndex={0}
        aria-label="Especialistas da Pilari"
        className="sem-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-10 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:items-start lg:gap-10 lg:overflow-visible lg:px-0 lg:pb-0 xl:gap-14"
      >
        {profissionais.map((p, i) => (
          <Reveal
            as="li"
            key={p.id}
            delay={0.08 * i}
            className="w-[80%] shrink-0 snap-start sm:w-[52%] lg:w-auto"
          >
            <article className="group">
              {/* Foto clicável (abre ampliada). A sombra solta a foto do
                  fundo verde da seção. */}
              <button
                type="button"
                onClick={() => setAberta(i)}
                aria-label={`Ampliar foto: ${p.nome}`}
                className="relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-[4px] bg-verde-700 shadow-[0_22px_45px_-18px_rgba(0,0,0,0.6),0_8px_16px_-10px_rgba(0,0,0,0.4)]"
              >
                <Image
                  src={p.foto.src}
                  alt=""
                  width={p.foto.largura}
                  height={p.foto.altura}
                  loading="lazy"
                  sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 52vw, 80vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-dourado-500 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                {/* Ícone de ampliar: aparece no hover/foco (sempre visível no toque). */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-verde-950/55 text-white backdrop-blur-sm transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="h-[18px] w-[18px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  >
                    <circle cx="8.5" cy="8.5" r="5.5" />
                    <path d="M12.5 12.5 17 17M8.5 6v5M6 8.5h5" />
                  </svg>
                </span>
              </button>

              <h3 className="mt-6 text-[1.6rem] leading-tight tracking-[-0.015em] text-white">
                {p.nome}
              </h3>
              {/* dourado-300: mantém AA mesmo sobre o brilho claro do fundo */}
              <p className="mt-1.5 text-[0.95rem] font-medium text-dourado-300">
                {p.especialidades.join(" · ")}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/12 pt-5 text-[0.95rem] leading-snug text-white/75">
                {p.trajetoria.map((linha) => (
                  <li key={linha}>{linha}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs tracking-[0.02em] text-white/70">
                {p.cro}
              </p>
            </article>
          </Reveal>
        ))}
      </ul>

      <p
        className="flex items-center gap-3 text-sm text-white/70 lg:hidden"
        aria-hidden="true"
      >
        <span className="font-titulo text-base text-white tabular-nums">
          {indice + 1} / {profissionais.length}
        </span>
        <span className="relative h-px w-24 bg-white/20">
          <span
            className="absolute inset-y-0 left-0 bg-dourado-500 transition-[width] duration-300"
            style={{ width: `${((indice + 1) / profissionais.length) * 100}%` }}
          />
        </span>
      </p>

      <Lightbox
        fotos={profissionais.map((p) => p.foto)}
        aberta={aberta}
        onMudar={setAberta}
        rotulo="Fotos da equipe"
        legendas={profissionais.map((p) => `${p.nome} · ${p.cro}`)}
      />
    </div>
  );
}
