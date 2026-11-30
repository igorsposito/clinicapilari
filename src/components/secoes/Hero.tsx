import type { CSSProperties } from "react";
import Image from "next/image";
import { SITE } from "@/content/site";
import { IMAGENS } from "@/content/imagens";
import Container from "@/components/ui/Container";
import EscolhaUnidade from "@/components/ui/EscolhaUnidade";
import Botao from "@/components/ui/Botao";

/**
 * Entrada da hero em CSS (classes .hero-*), que roda já na primeira pintura,
 * sem esperar o JavaScript. O H1 anima só transform: fica visível no SSR e
 * não atrasa o LCP.
 */
const atraso = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

const fundo = IMAGENS.hero.fundo;

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative flex min-h-svh flex-col overflow-hidden bg-verde-800 pt-(--altura-header) text-white"
    >
      {/* Foto de fundo. A equipe ocupa ~58% da direita da arte (16:9), por
          isso o enquadramento ancora sempre à direita.
          - Celular: faixa no topo (atrás do header transparente) com 125vw de
            altura, então a arte fica ~222vw de largura. O recorte em 91%
            mostra de ~50% a ~95% da arte: os três rostos inteiros e
            centralizados; só os braços das pontas ficam de fora.
          - Tablet (sm): 80vw de altura, ancorado à direita (cabe mais arte).
          - Desktop: tela cheia, saindo 10% pela esquerda para a equipe andar
            um pouco para a esquerda sem abrir faixa vazia na direita. */}
      <div className="absolute inset-x-0 top-0 h-[125vw] sm:h-[80vw] lg:inset-y-0 lg:-left-[10%] lg:h-auto">
        <Image
          src={fundo.src}
          alt={fundo.alt}
          fill
          // Next 16: `priority` foi substituído por eager + fetchPriority.
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 110vw, (min-width: 640px) 145vw, 225vw"
          className="object-cover object-[91%_top] sm:object-right"
        />

        {/* Mobile/tablet: sombra embaixo, onde o texto entra por cima. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-transparent from-45% via-verde-800/85 via-80% to-verde-800 lg:hidden"
        />
      </div>

      {/* Desktop: véu leve à esquerda, onde a arte já é escura. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-verde-900/60 via-verde-900/15 to-transparent lg:block"
      />

      {/* Mobile/tablet: o texto começa sobre a sombra, na altura do tronco
          dos doutores (76vw / 52vw a partir do topo da tela; o padding da
          seção já conta a altura do header). */}
      <Container className="relative grid flex-1 content-start items-center pt-[calc(76vw-var(--altura-header))] pb-10 sm:pt-[calc(52vw-var(--altura-header))] sm:pb-12 lg:grid-cols-12 lg:content-center lg:py-14">
        <div className="lg:col-span-6 lg:-ml-6 2xl:-ml-12">
          <h1
            id="hero-titulo"
            className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.025em] text-white"
          >
            <span className="hero-linha block" style={atraso(0.05)}>
              Um sorriso começa
            </span>
            <span className="hero-linha block" style={atraso(0.13)}>
              pela <span className="text-dourado-400">base</span>.
            </span>
          </h1>

          <p
            className="hero-entra mt-7 max-w-[46ch] text-lg leading-relaxed text-white/85 sm:text-[1.15rem]"
            style={atraso(0.3)}
          >
            Ortodontia, implantes e estética do sorriso com uma equipe de especialistas em
            Vitória da Conquista e Belo Campo. {SITE.assinatura}.
          </p>

          {/* Botões sem animação de entrada: ficam estáveis desde a primeira
              pintura (clique imediato e auditoria de contraste confiável). */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <EscolhaUnidade seta />
            <Botao variante="link" href="#especialidades" className="text-white">
              Conhecer as especialidades
            </Botao>
          </div>
        </div>
      </Container>

      <div className="relative">
        <Container>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-dourado-500/20 py-5 text-[0.8rem] tracking-[0.06em] text-white/75">
            <span>Vitória da Conquista</span>
            <span aria-hidden="true" className="text-dourado-500/70">·</span>
            <span>Belo Campo</span>
            <span aria-hidden="true" className="text-dourado-500/70">·</span>
            <a
              href={SITE.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-dourado-300"
            >
              {SITE.instagram.usuario}
            </a>
          </p>
        </Container>
      </div>

      {/* Linha dourada de 10px fechando a hero. */}
      <div aria-hidden="true" className="relative h-[10px] w-full bg-dourado-500" />
    </section>
  );
}
