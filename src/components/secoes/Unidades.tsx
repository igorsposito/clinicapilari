import { UNIDADES, UNIDADES_INTRO } from "@/content/site";
import BotaoRota from "@/components/ui/BotaoRota";
import { linkWhatsAppUnidade } from "@/lib/whatsapp";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Botao from "@/components/ui/Botao";
import MapaUnidade from "./MapaUnidade";

export default function Unidades() {
  return (
    <section
      id="unidades"
      aria-labelledby="unidades-titulo"
      className="bg-white py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <Reveal>
          <h2
            id="unidades-titulo"
            className="max-w-[18ch] text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-verde-800"
          >
            {UNIDADES_INTRO.titulo}
          </h2>
        </Reveal>

        {/* Desktop: os dois cards dividem as mesmas 4 linhas (subgrid), então
            título, informações, mapa e botões ficam alinhados e com a mesma
            altura, mesmo com endereços de tamanhos diferentes. */}
        <div className="mt-14 grid gap-20 sm:mt-16 lg:mt-20 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)] lg:gap-x-12 lg:gap-y-0 xl:gap-x-20">
          {UNIDADES.map((u, i) => (
            <Reveal
              as="article"
              key={u.id}
              delay={i * 0.08}
              className="lg:row-span-4 lg:grid lg:grid-rows-subgrid"
            >
              <header className="flex items-baseline gap-4 border-b border-linha pb-5">
                <span
                  aria-hidden="true"
                  className="font-titulo text-lg font-normal tabular-nums text-dourado-700"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] tracking-[-0.02em] text-verde-800">
                  {u.nome}
                </h3>
              </header>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-verde-800">
                    Endereço
                  </p>
                  <address className="mt-1.5 leading-relaxed text-texto not-italic">
                    {u.endereco.map((linha) => (
                      <span key={linha} className="block">
                        {linha}
                      </span>
                    ))}
                    {u.referencia && (
                      <span className="mt-1 block text-texto-suave">
                        {u.referencia}
                      </span>
                    )}
                  </address>
                </div>
                <div>
                  <p className="text-sm font-semibold text-verde-800">
                    Horário
                  </p>
                  <p className="mt-1.5 leading-relaxed text-texto">
                    {u.horario}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-verde-800">
                    WhatsApp
                  </p>
                  <p className="mt-1.5 text-texto">{u.telefoneFormatado}</p>
                </div>
              </div>

              <div className="mt-8">
                <MapaUnidade unidade={u} />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Botao
                  href={linkWhatsAppUnidade(u)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar nesta unidade
                  <span className="sr-only"> ({u.nome}, abre o WhatsApp)</span>
                </Botao>
                <BotaoRota unidade={u} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
