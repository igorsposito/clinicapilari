import { FAQ, FAQ_INTRO } from "@/content/faq";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import EscolhaUnidade from "@/components/ui/EscolhaUnidade";
import Acordeao from "./Acordeao";

/** JSON-LD FAQPage gerado a partir de faq.ts */
const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.pergunta,
    acceptedAnswer: { "@type": "Answer", text: f.resposta },
  })),
};

export default function Faq() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-titulo"
      className="bg-areia-50 py-24 sm:py-32 lg:py-40"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdFaq).replace(/</g, "\\u003c"),
        }}
      />
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-[calc(var(--altura-header)+3rem)]">
            <h2
              id="duvidas-titulo"
              className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.025em] text-verde-800"
            >
              {FAQ_INTRO.titulo}
            </h2>
            <p className="mt-6 max-w-[30ch] leading-relaxed text-texto-suave">{FAQ_INTRO.apoio}</p>
            <EscolhaUnidade
              variante="link"
              seta
              rotulo="Falar pelo WhatsApp"
              className="mt-4"
              classeBotao="text-verde-800"
            />
          </Reveal>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <Acordeao itens={FAQ} />
        </Reveal>
      </Container>
    </section>
  );
}
