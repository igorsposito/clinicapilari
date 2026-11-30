import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFlutuante from "@/components/layout/WhatsAppFlutuante";
import Hero from "@/components/secoes/Hero";
import Sobre from "@/components/secoes/Sobre";
import Especialidades from "@/components/secoes/Especialidades";
import Equipe from "@/components/secoes/Equipe";
import Estrutura from "@/components/secoes/Estrutura";
import Depoimentos from "@/components/secoes/Depoimentos";
import Unidades from "@/components/secoes/Unidades";
import Faq from "@/components/secoes/Faq";
import CtaFinal from "@/components/secoes/CtaFinal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Especialidades />
        <Equipe />
        <Estrutura />
        <Depoimentos />
        <Unidades />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </>
  );
}
