/*
 * Avaliações do Google: título + resumo do Google (nota, total, botões) à
 * esquerda; uma avaliação por vez à direita.
 * Textos e links em src/content/depoimentos.ts.
 */
import { AVALIACOES, AVALIACOES_GOOGLE } from "@/content/depoimentos";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Botao from "@/components/ui/Botao";
import { Estrelas, LogoGoogle } from "@/components/marca/Google";
import CarrosselDepoimentos from "./CarrosselDepoimentos";

const BOTAO_DELICADO = "min-h-10! px-5! text-[0.875rem]!";

export default function Depoimentos() {
  const g = AVALIACOES_GOOGLE;

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-titulo"
      className="bg-areia-50 py-24 sm:py-32 lg:py-40"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h2
            id="depoimentos-titulo"
            className="max-w-[12ch] text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-verde-800"
          >
            {g.titulo}
          </h2>

          {/* Resumo do Google */}
          <div className="mt-8 flex items-center gap-4">
            <LogoGoogle className="h-10 w-10 shrink-0" />
            <div>
              <p className="flex items-center gap-2.5">
                <span className="font-titulo text-[2.25rem] leading-none text-verde-800">
                  {g.nota}
                </span>
                <Estrelas className="text-[1.15rem]" />
              </p>
              <p className="mt-1 text-sm text-texto-suave">
                {g.total} avaliações no Google
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Botao
              href={g.urlVerTodas}
              target="_blank"
              rel="noopener noreferrer"
              variante="contorno-verde"
              seta
              className={BOTAO_DELICADO}
            >
              Ver todas no Google
            </Botao>
            <Botao
              href={g.urlAvaliar}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BOTAO_DELICADO} shadow-[0_6px_16px_-8px_rgba(143,106,31,0.55)]`}
            >
              Avaliar no Google
            </Botao>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <CarrosselDepoimentos avaliacoes={AVALIACOES} />
        </Reveal>
      </Container>
    </section>
  );
}
