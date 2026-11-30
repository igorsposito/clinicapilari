import Image from "next/image";
import { MENU, SITE, UNIDADES } from "@/content/site";
import { linkWhatsAppUnidade } from "@/lib/whatsapp";
import LogoPilari from "@/components/marca/LogoPilari";
import Container from "@/components/ui/Container";
import AnoAtual from "./AnoAtual";

function IconeInstagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const TITULO_COLUNA = "font-titulo text-base font-medium text-white";
const LINK = "transition-colors hover:text-dourado-300";

export default function Footer() {
  const { responsavelTecnico: rt, credito } = SITE;

  return (
    // pb maior: o botão flutuante de WhatsApp não cobre a faixa legal
    <footer className="bg-verde-950 pt-20 pb-28 text-white/70 lg:pt-24">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <LogoPilari variante="branca" className="h-12 sm:h-14" />
            <p className="mt-6 max-w-[28ch] leading-relaxed">
              {SITE.assinatura}.
            </p>
          </div>

          <nav aria-label="Rodapé" className="hidden lg:col-span-2 lg:block">
            <p className={TITULO_COLUNA}>Navegação</p>
            <ul className="mt-4 space-y-2.5">
              {MENU.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={LINK}>
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className={TITULO_COLUNA}>Unidades</p>
            <ul className="mt-4 space-y-6">
              {UNIDADES.map((u) => (
                <li key={u.id}>
                  <p className="font-medium text-white/90">{u.nome}</p>
                  <p className="mt-1 text-sm leading-relaxed">{u.rua}</p>
                  <a
                    href={linkWhatsAppUnidade(u)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-1 inline-block text-sm ${LINK}`}
                  >
                    WhatsApp {u.telefoneFormatado}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className={TITULO_COLUNA}>Redes</p>
            <a
              href={SITE.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-4 inline-flex items-center gap-2.5 ${LINK}`}
            >
              <IconeInstagram />
              {SITE.instagram.usuario}
              <span className="sr-only"> no Instagram (abre em nova aba)</span>
            </a>
          </div>
        </div>

        {/* Dados legais (CFO) */}
        <div className="mt-16 space-y-3 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/60">
          <p>
            Responsável técnico: {rt.nome} · CRO-BA {rt.cro} · Inscrição da
            clínica no CRO-BA: {SITE.croClinica} · CNPJ {SITE.cnpj}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <AnoAtual /> {SITE.nome}
            </p>
            <p className="flex items-center gap-2.5">
              <span>Desenvolvido por</span>
              <a
                href={credito.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100"
              >
                <Image
                  src={credito.logo}
                  alt={`${credito.nome} (abre o site em nova aba)`}
                  width={491}
                  height={126}
                  className="h-6 w-auto"
                />
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
