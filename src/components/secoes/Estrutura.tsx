import { ESTRUTURA_INTRO } from "@/content/estrutura";
import { IMAGENS } from "@/content/imagens";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Galeria from "./Galeria";

export default function Estrutura() {
  return (
    <section
      id="estrutura"
      aria-labelledby="estrutura-titulo"
      className="bg-white py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2
              id="estrutura-titulo"
              className="max-w-[16ch] text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-verde-800"
            >
              {ESTRUTURA_INTRO.titulo}
            </h2>
          </Reveal>
          <Reveal
            as="p"
            delay={0.08}
            className="max-w-[40ch] text-lg leading-relaxed text-texto-suave lg:col-span-4 lg:col-start-9"
          >
            {ESTRUTURA_INTRO.apoio}
          </Reveal>
        </div>

        <Galeria fotos={IMAGENS.estrutura} />
      </Container>
    </section>
  );
}
