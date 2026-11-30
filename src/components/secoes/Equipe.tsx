import { EQUIPE, EQUIPE_INTRO } from "@/content/equipe";
import Grain from "@/components/marca/Grain";
import MarcaDagua from "@/components/marca/MarcaDagua";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import EquipeLista from "./EquipeLista";

export default function Equipe() {
  return (
    <section
      id="equipe"
      aria-labelledby="equipe-titulo"
      className="fundo-pilari relative overflow-hidden py-24 text-white sm:py-32 lg:py-40"
    >
      <Grain />
      <MarcaDagua posicao="esquerda-centro" tamanho="clamp(520px, 80vw, 1100px)" parallax />

      <Container className="relative">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <h2
              id="equipe-titulo"
              className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-white"
            >
              {EQUIPE_INTRO.titulo}
            </h2>
          </Reveal>
          <Reveal
            as="p"
            delay={0.08}
            className="text-lg leading-relaxed text-white/75 lg:col-span-5 lg:col-start-8"
          >
            {EQUIPE_INTRO.apoio}
          </Reveal>
        </div>

        <EquipeLista profissionais={EQUIPE} />
      </Container>
    </section>
  );
}
