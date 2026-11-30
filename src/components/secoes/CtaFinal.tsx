import { CTA_FINAL, UNIDADES } from "@/content/site";
import { linkWhatsAppUnidade } from "@/lib/whatsapp";
import Grain from "@/components/marca/Grain";
import MarcaDagua from "@/components/marca/MarcaDagua";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Botao from "@/components/ui/Botao";

export default function CtaFinal() {
  return (
    <section
      aria-labelledby="cta-titulo"
      className="fundo-oliva relative overflow-hidden py-28 text-white sm:py-36 lg:py-44"
    >
      {/* Véu central: garante contraste AA do texto branco sobre o brilho dourado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(90,81,50,0.55), rgba(90,81,50,0.35) 55%, transparent 85%)",
        }}
      />
      <Grain />
      <MarcaDagua
        posicao="direita-baixo"
        cor="#ffffff"
        opacidade={0.07}
        tamanho="clamp(480px, 75vw, 1000px)"
        parallax
      />

      <Container className="relative text-center">
        <Reveal>
          <h2
            id="cta-titulo"
            className="mx-auto max-w-[18ch] text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.03] tracking-[-0.025em] text-white"
          >
            {CTA_FINAL.titulo}
          </h2>
        </Reveal>
        <Reveal as="p" delay={0.08} className="mx-auto mt-6 max-w-[40ch] text-lg text-balance text-white">
          {CTA_FINAL.texto}
        </Reveal>
        <Reveal
          delay={0.16}
          className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          {UNIDADES.map((u) => (
            <Botao
              key={u.id}
              variante="branco"
              href={linkWhatsAppUnidade(u)}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:min-w-56"
            >
              {u.nome}
              <span className="sr-only">: agendar pelo WhatsApp (abre em nova aba)</span>
            </Botao>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
