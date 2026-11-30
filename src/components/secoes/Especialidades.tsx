import Image from "next/image";
import {
  AREAS,
  ESPECIALIDADES_INTRO,
  TAMBEM_ATENDEMOS,
} from "@/content/especialidades";
import { EQUIPE } from "@/content/equipe";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import DenteSilhueta from "@/components/marca/DenteSilhueta";
import RevelaImagem from "@/components/ui/RevelaImagem";
import FotoMoldura from "@/components/ui/FotoMoldura";
import EscolhaUnidade from "@/components/ui/EscolhaUnidade";

const nomeDe = (id: string) => EQUIPE.find((p) => p.id === id)?.nome ?? "";

/** Variação compacta do botão primário (dourado): 40px de altura, texto menor. */
const BOTAO_DELICADO =
  "min-h-10! px-5! text-[0.875rem]! font-semibold shadow-[0_6px_16px_-8px_rgba(143,106,31,0.55)]";

export default function Especialidades() {
  return (
    <section
      id="especialidades"
      aria-labelledby="especialidades-titulo"
      className="relative overflow-hidden bg-areia-50 py-24 sm:py-32 lg:py-40"
    >
      {/* Silhuetas de dente (só contorno) no fundo, alternando os lados e
          saindo pela borda da seção */}
      <DenteSilhueta className="top-[4%] -right-[10%] w-[clamp(300px,42vw,620px)] rotate-[14deg] text-verde-800 opacity-[0.12]" />
      <DenteSilhueta className="top-[38%] -left-[12%] w-[clamp(280px,38vw,560px)] -rotate-[12deg] text-verde-800 opacity-[0.1]" />
      <DenteSilhueta className="bottom-[6%] -right-[8%] w-[clamp(260px,34vw,500px)] rotate-[8deg] text-dourado-600 opacity-[0.16]" />

      <Container className="relative">
        {/* Cabeçalho assimétrico */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <h2
              id="especialidades-titulo"
              className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-verde-800"
            >
              {ESPECIALIDADES_INTRO.titulo}
            </h2>
          </Reveal>
          <Reveal
            delay={0.08}
            as="p"
            className="max-w-[44ch] text-lg leading-relaxed text-texto-suave lg:col-span-5 lg:col-start-8"
          >
            {ESPECIALIDADES_INTRO.apoio}
          </Reveal>
        </div>

        {/* Três blocos grandes alternados */}
        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-24 lg:mt-24 lg:space-y-28">
          {AREAS.map((area, i) => {
            const invertido = i % 2 === 1;
            const idTitulo = `area-${area.id}`;
            return (
              <article
                key={area.id}
                aria-labelledby={idTitulo}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8"
              >
                {/* Foto na proporção original (sem cortar o antes/depois).
                    Largura limitada para a altura não passar de ~40rem
                    (a de ortodontia é bem vertical). No desktop a foto
                    encosta no lado do texto, sem vão no meio. */}
                <div
                  className={`lg:col-span-5 ${invertido ? "lg:order-2 lg:col-start-8" : ""}`}
                >
                  <div
                    className={`mx-auto ${invertido ? "lg:mr-auto lg:ml-0" : "lg:mr-0 lg:ml-auto"}`}
                    style={{
                      width: `min(100%, ${(40 * area.imagem.largura) / area.imagem.altura + 1.5}rem)`,
                    }}
                  >
                    <FotoMoldura>
                      <RevelaImagem className="overflow-hidden rounded-[4px] bg-areia-100">
                        <Image
                          src={area.imagem.src}
                          alt={area.imagem.alt}
                          width={area.imagem.largura}
                          height={area.imagem.altura}
                          sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 92vw"
                          className="block h-auto w-full"
                        />
                      </RevelaImagem>
                    </FotoMoldura>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 lg:max-w-xl ${
                    invertido
                      ? "lg:order-1 lg:col-start-1 lg:justify-self-end"
                      : "lg:col-start-6"
                  }`}
                >
                  <Reveal>
                    <h3
                      id={idTitulo}
                      className="text-[clamp(1.85rem,3.2vw,2.6rem)] leading-[1.08] tracking-[-0.02em] text-verde-800"
                    >
                      {area.titulo}
                    </h3>
                  </Reveal>
                  <Reveal
                    delay={0.06}
                    as="p"
                    className="mt-5 leading-relaxed text-texto"
                  >
                    {area.texto}
                  </Reveal>

                  <Reveal delay={0.12}>
                    <ul
                      className="mt-7 space-y-2.5"
                      aria-label={`O que inclui: ${area.titulo}`}
                    >
                      {area.inclui.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3.5 text-texto"
                        >
                          <span
                            aria-hidden="true"
                            className="h-px w-4 shrink-0 bg-dourado-600"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal
                    delay={0.18}
                    className="mt-8 border-t border-linha pt-6"
                  >
                    <p className="text-sm text-texto-suave">
                      Responsável:{" "}
                      <span className="font-semibold text-verde-800">
                        {nomeDe(area.responsavel)}
                      </span>
                    </p>
                    {/* Botão dourado delicado: mais baixo e fino que o padrão. */}
                    <EscolhaUnidade
                      seta
                      className="mt-4"
                      classeBotao={BOTAO_DELICADO}
                    />
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>

        {/* Também atendemos */}
        <div className="mt-24 grid gap-10 border-t border-linha pt-12 sm:mt-32 lg:mt-40 lg:grid-cols-12 lg:pt-16">
          <Reveal className="lg:col-span-4">
            <h3 className="text-[1.75rem] leading-tight tracking-[-0.015em] text-verde-800">
              {TAMBEM_ATENDEMOS.titulo}
            </h3>
            {/* CTA desta parte (no mobile aparece depois da lista). */}
            <div className="mt-6 hidden lg:block">
              <p className="max-w-[30ch] leading-relaxed text-texto-suave">
                Não sabe qual tratamento precisa? A avaliação começa por aí.
              </p>
              <EscolhaUnidade
                seta
                className="mt-5"
                classeBotao={BOTAO_DELICADO}
              />
            </div>
          </Reveal>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {TAMBEM_ATENDEMOS.itens.map((item, i) => (
              <Reveal key={item.nome} delay={0.05 * i}>
                <dt className="font-titulo text-xl font-medium text-verde-800">
                  {item.nome}
                </dt>
                <dd className="mt-1.5 leading-relaxed text-texto-suave">
                  {item.descricao}
                </dd>
              </Reveal>
            ))}
          </dl>
          <Reveal className="lg:hidden">
            <p className="leading-relaxed text-texto-suave">
              Não sabe qual tratamento precisa? A avaliação começa por aí.
            </p>
            <EscolhaUnidade
              seta
              className="mt-5"
              classeBotao={BOTAO_DELICADO}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
