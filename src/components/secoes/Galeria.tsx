"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Imagem } from "@/content/imagens";
import { useIndiceCarrossel } from "@/lib/useIndiceCarrossel";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

/**
 * Mosaico (desktop, 4 colunas x 2 linhas):
 *   [0 0 1 2]
 *   [0 0 3 4]
 * 0 = grande 2x2 · 1 a 4 = quadradas
 */
const AREAS = ["col-span-2 row-span-2", "", "", "", ""];
const SIZES = [
  "(min-width: 1280px) 620px, 50vw",
  "(min-width: 1280px) 300px, 25vw",
  "(min-width: 1280px) 300px, 25vw",
  "(min-width: 1280px) 300px, 25vw",
  "(min-width: 1280px) 300px, 25vw",
];

function Miniatura({
  foto,
  sizes,
  onAbrir,
  className = "",
}: {
  foto: Imagem;
  sizes: string;
  onAbrir: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onAbrir}
      aria-label={`Ampliar foto: ${foto.alt}`}
      className={`group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[4px] bg-areia-100 ${className}`}
    >
      <Image
        src={foto.src}
        alt=""
        width={foto.largura}
        height={foto.altura}
        loading="lazy"
        sizes={sizes}
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    </button>
  );
}

export default function Galeria({ fotos }: { fotos: Imagem[] }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const carrosselRef = useRef<HTMLUListElement>(null);
  const indiceCarrossel = useIndiceCarrossel(carrosselRef);
  const abrir = (i: number) => setAberta(i);

  const [primeira, ...demais] = fotos;

  return (
    <>
      {/* Desktop: mosaico */}
      <Reveal className="mt-14 hidden auto-rows-[13rem] grid-cols-4 gap-4 lg:mt-20 lg:grid xl:auto-rows-[15.5rem] xl:gap-5">
        {fotos.map((foto, i) => (
          <div key={foto.src} className={AREAS[i] ?? ""}>
            <Miniatura foto={foto} sizes={SIZES[i] ?? "25vw"} onAbrir={() => abrir(i)} />
          </div>
        ))}
      </Reveal>

      {/* Mobile: 1 grande + carrossel */}
      <div className="mt-12 lg:hidden">
        <Reveal className="aspect-[4/3]">
          <Miniatura foto={primeira} sizes="92vw" onAbrir={() => abrir(0)} />
        </Reveal>
        <ul
          ref={carrosselRef}
          tabIndex={0}
          aria-label="Mais fotos da estrutura"
          className="sem-scrollbar -mx-6 mt-4 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {demais.map((foto, i) => (
            <li key={foto.src} className="aspect-square w-[68%] shrink-0 snap-start sm:w-[40%]">
              <Miniatura foto={foto} sizes="(min-width: 640px) 40vw, 68vw" onAbrir={() => abrir(i + 1)} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-texto-suave tabular-nums" aria-hidden="true">
          {indiceCarrossel + 2} / {fotos.length}
        </p>
      </div>

      <Lightbox
        fotos={fotos}
        aberta={aberta}
        onMudar={setAberta}
        rotulo="Galeria de fotos da estrutura"
      />
    </>
  );
}
