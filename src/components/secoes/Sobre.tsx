import Image from "next/image";
import { SOBRE } from "@/content/sobre";
import MarcaDagua from "@/components/marca/MarcaDagua";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import FotoMoldura from "@/components/ui/FotoMoldura";

/**
 * Dentinho estilo ímã de geladeira, "grudado" no canto da foto: branco,
 * contorno verde, brilho, faísca dourada, sombra curta e leve inclinação.
 * No hover ele endireita um pouco, como se fosse mexido.
 */
function ImaDente({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`z-10 rotate-[-12deg] drop-shadow-[0_8px_10px_rgba(7,36,26,0.28)] transition-transform duration-300 ease-out hover:rotate-[-4deg] hover:scale-105 ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-auto w-full overflow-visible">
        {/* corpo do dente */}
        <path
          d="M32 14C26 8 14 8 11 18c-3 10 2 18 4 26 2 8 3 14 8 14s4-12 9-12 4 12 9 12 6-6 8-14 7-16 4-26C50 8 38 8 32 14Z"
          fill="#ffffff"
          stroke="var(--color-verde-800)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* volume: sombra interna à direita */}
        <path
          d="M45 18c2.5 6 1.5 12-0.5 18"
          fill="none"
          stroke="var(--color-areia-100)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* brilho */}
        <path
          d="M17 22c0-4 3-7 7-7"
          fill="none"
          stroke="var(--color-dourado-300)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* faísca dourada */}
        <path
          d="M54 4l1.6 4.4L60 10l-4.4 1.6L54 16l-1.6-4.4L48 10l4.4-1.6Z"
          fill="var(--color-dourado-500)"
        />
      </svg>
    </div>
  );
}

export default function Sobre() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="relative overflow-hidden bg-white py-24 sm:py-32 lg:py-40"
    >
      <MarcaDagua
        tom="claro"
        opacidade={0.04}
        posicao="esquerda-centro"
        tamanho="clamp(480px, 70vw, 1000px)"
      />

      <Container className="relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Foto (no mobile vem depois do título e do texto) */}
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <FotoMoldura>
            <div className="relative aspect-square overflow-hidden rounded-[4px] bg-areia-100">
              <Image
                src={SOBRE.imagem.src}
                alt={SOBRE.imagem.alt}
                width={SOBRE.imagem.largura}
                height={SOBRE.imagem.altura}
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>

            <ImaDente className="absolute -right-6 -bottom-8 w-28 sm:-right-9 sm:-bottom-10 sm:w-32 lg:w-36" />
          </FotoMoldura>
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7 lg:pl-6 xl:pl-10">
          <Reveal>
            <h2
              id="sobre-titulo"
              className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-verde-800"
            >
              {SOBRE.titulo}
            </h2>
          </Reveal>

          <div className="mt-8 max-w-[60ch] space-y-5 text-[1.075rem] leading-relaxed text-texto">
            {SOBRE.paragrafos.map((p, i) => (
              <Reveal as="p" key={i} delay={0.06 * (i + 1)}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        {/* Pilares em faixa horizontal, ocupando a largura toda abaixo da
            foto e do texto (empilhados no celular). */}
        <ol
          className="order-3 mt-4 grid gap-x-10 border-b border-linha sm:border-b-0 sm:grid-cols-3 lg:col-span-12 lg:mt-16 xl:gap-x-14"
          aria-label="Os pilares do nosso atendimento"
        >
          {SOBRE.pilares.map((pilar, i) => (
            <Reveal
              as="li"
              key={pilar.titulo}
              delay={0.08 * i}
              className="grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 border-t border-linha py-6 sm:block sm:pt-8 sm:pb-0"
            >
              <span
                aria-hidden="true"
                className="font-titulo text-[2.75rem] leading-none font-normal tracking-[-0.02em] text-dourado-700 sm:block sm:text-5xl lg:text-6xl"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="sm:mt-5">
                <h3 className="text-xl text-verde-800 sm:text-[1.35rem]">{pilar.titulo}</h3>
                <p className="mt-1.5 text-texto-suave sm:mt-2">{pilar.texto}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
