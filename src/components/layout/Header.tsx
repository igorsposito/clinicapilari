"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MENU, SITE } from "@/content/site";
import LogoPilari from "@/components/marca/LogoPilari";
import MarcaDagua from "@/components/marca/MarcaDagua";
import Grain from "@/components/marca/Grain";
import EscolhaUnidade from "@/components/ui/EscolhaUnidade";

const LIMITE_ROLAGEM = 40;
const IDS_MENU = new Set(MENU.map((m) => m.id));

/** Seção visível no momento (faixa central da tela). */
function useSecaoAtiva() {
  const [ativa, setAtiva] = useState<string | null>(null);
  useEffect(() => {
    const secoes = document.querySelectorAll<HTMLElement>("main section[id]");
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setAtiva(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    secoes.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return ativa;
}

export default function Header() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const ativa = useSecaoAtiva();
  const reduzir = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const botaoMenuRef = useRef<HTMLButtonElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > LIMITE_ROLAGEM);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  const fecharMenu = useCallback((devolverFoco = true) => {
    setAberto(false);
    if (devolverFoco) botaoMenuRef.current?.focus();
  }, []);

  // Menu mobile: trava o scroll, foco no primeiro link, Esc fecha, Tab circula
  useEffect(() => {
    if (!aberto) return;
    const html = document.documentElement;
    const overflowAnterior = html.style.overflow;
    html.style.overflow = "hidden";
    painelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // o popover de agendamento trata o próprio Esc
        if (document.querySelector("[role=dialog][aria-labelledby]")) return;
        fecharMenu();
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const focaveis = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ),
      ).filter((el) => el.offsetParent !== null);
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    const aoRedimensionar = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) fecharMenu(false);
    };
    document.addEventListener("keydown", aoTeclar);
    window.addEventListener("resize", aoRedimensionar);
    return () => {
      html.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("resize", aoRedimensionar);
    };
  }, [aberto, fecharMenu]);

  const irPara = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setAberto(false);
    requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduzir ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  // Escuro = sobre a hero (transparente) ou com o menu mobile aberto
  const escuro = !rolou || aberto;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 h-(--altura-header) border-b transition-[background-color,border-color] duration-300 ${
        escuro
          ? "border-transparent bg-transparent"
          : "border-linha bg-white/90 backdrop-blur-md"
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only z-20 rounded-md bg-dourado-500 px-4 py-3 font-semibold text-verde-950 focus:not-sr-only focus:absolute focus:top-3 focus:left-4"
      >
        Pular para o conteúdo
      </a>

      {/* Painel mobile (fica atrás da barra) */}
      <AnimatePresence>
        {aberto && (
          <motion.div
            id="menu-mobile"
            ref={painelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fundo-pilari fixed inset-0 flex flex-col overflow-hidden pt-(--altura-header) lg:hidden"
          >
            <Grain />
            <MarcaDagua
              posicao="direita-baixo"
              tamanho="clamp(420px, 120vw, 720px)"
              comBarras
            />
            <nav
              aria-label="Principal"
              className="relative flex-1 overflow-y-auto px-6 pt-10 sm:px-8"
            >
              <ul className="space-y-1">
                {MENU.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + i * 0.05,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => irPara(e, item.id)}
                      aria-current={ativa === item.id ? "location" : undefined}
                      className={`block py-2 font-titulo text-[2.5rem] leading-tight font-normal tracking-[-0.01em] transition-colors ${
                        ativa === item.id
                          ? "text-dourado-400"
                          : "text-white hover:text-dourado-300"
                      }`}
                    >
                      {item.rotulo}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="relative border-t border-dourado-500/20 px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-8">
              <EscolhaUnidade
                seta
                direcao="cima"
                className="w-full"
                classeBotao="w-full justify-between"
              />
              <p className="mt-5 text-sm text-white/70">
                Vitória da Conquista · Belo Campo ·{" "}
                <a
                  href={SITE.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-sublinhado"
                >
                  {SITE.instagram.usuario}
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barra */}
      <div className="relative mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-6 px-6 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          onClick={(e) => irPara(e, "inicio")}
          // o nome acessível vem da própria logo ("Pilari Odontologia Especializada")
          title="Voltar ao início"
          className="shrink-0"
        >
          {/* Branca sobre a hero/menu; verde quando o header fica branco.
              As duas ficam sobrepostas e trocam com fade. */}
          <span className="relative block">
            <LogoPilari
              variante="branca"
              preload
              className={`h-9 transition-opacity duration-300 lg:h-11 ${escuro ? "opacity-100" : "opacity-0"}`}
            />
            <LogoPilari
              variante="verde"
              decorativa
              className={`absolute inset-0 h-9 transition-opacity duration-300 lg:h-11 ${escuro ? "opacity-0" : "opacity-100"}`}
            />
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {MENU.map((item) => {
              const atual = ativa === item.id && IDS_MENU.has(ativa);
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => irPara(e, item.id)}
                    aria-current={atual ? "location" : undefined}
                    className={`relative inline-flex min-h-12 items-center text-[0.95rem] font-medium transition-colors duration-300 ${
                      escuro
                        ? "text-white/85 hover:text-white"
                        : "text-texto hover:text-verde-800"
                    }`}
                  >
                    {item.rotulo}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-2.5 h-px origin-left bg-dourado-500 transition-transform duration-300 ease-out ${
                        atual ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            {/* Versão compacta no header (o padrão tem 48px de altura). */}
            <EscolhaUnidade
              alinhar="fim"
              classeBotao="min-h-10! px-5! text-[0.875rem]!"
            />
          </div>

          <button
            ref={botaoMenuRef}
            type="button"
            onClick={() => (aberto ? fecharMenu() : setAberto(true))}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className={`-mr-3 inline-flex h-12 w-12 items-center justify-center rounded-md transition-colors lg:hidden ${
              escuro ? "text-white" : "text-verde-800"
            }`}
          >
            <span aria-hidden="true" className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 block h-[1.5px] w-6 bg-current transition-transform duration-300 ${
                  aberto ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] bg-current transition-all duration-300 ${
                  aberto ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
