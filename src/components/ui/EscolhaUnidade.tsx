"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { UNIDADES } from "@/content/site";
import { linkWhatsAppUnidade } from "@/lib/whatsapp";
import Botao, { Seta, type VarianteBotao } from "./Botao";

type Props = {
  rotulo?: ReactNode;
  variante?: VarianteBotao;
  seta?: boolean;
  /** Lado em que o popover se alinha ao botão. */
  alinhar?: "inicio" | "fim";
  /** Abre para baixo (padrão) ou para cima (ex.: botão flutuante). */
  direcao?: "baixo" | "cima";
  className?: string;
  /** Classes extras do botão. */
  classeBotao?: string;
  /** Nome acessível do botão, quando o rótulo não for texto (ex.: só ícone). */
  ariaLabel?: string;
};

/**
 * Botão de agendamento: abre um popover para escolher a unidade e segue para
 * o WhatsApp certo com a mensagem padrão. Fecha com Esc, clique fora ou
 * quando o foco sai do componente.
 */
export default function EscolhaUnidade({
  rotulo = "Agendar avaliação",
  variante = "primario",
  seta = false,
  alinhar = "inicio",
  direcao = "baixo",
  className = "",
  classeBotao = "",
  ariaLabel,
}: Props) {
  const [aberto, setAberto] = useState(false);
  const raizRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const primeiraOpcaoRef = useRef<HTMLAnchorElement>(null);
  const idDialogo = useId();
  const idTitulo = useId();

  const fechar = useCallback((devolverFoco: boolean) => {
    setAberto(false);
    if (devolverFoco) botaoRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    primeiraOpcaoRef.current?.focus();

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        fechar(true);
      }
    };
    const aoClicarFora = (e: PointerEvent) => {
      if (!raizRef.current?.contains(e.target as Node)) fechar(false);
    };
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoClicarFora);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoClicarFora);
    };
  }, [aberto, fechar]);

  return (
    <div
      ref={raizRef}
      className={`relative inline-block ${className}`}
      onBlur={(e) => {
        if (aberto && !raizRef.current?.contains(e.relatedTarget as Node | null)) fechar(false);
      }}
    >
      <Botao
        ref={botaoRef}
        variante={variante}
        seta={seta}
        className={classeBotao}
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-controls={aberto ? idDialogo : undefined}
        aria-label={ariaLabel}
        onClick={() => setAberto((v) => !v)}
      >
        {rotulo}
      </Botao>

      <AnimatePresence>
        {aberto && (
          <motion.div
            id={idDialogo}
            role="dialog"
            aria-labelledby={idTitulo}
            initial={{ opacity: 0, y: direcao === "baixo" ? -6 : 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: direcao === "baixo" ? -4 : 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute z-50 w-[min(18rem,calc(100vw-2rem))] rounded-lg border border-linha bg-white p-2 text-left shadow-[0_18px_40px_-12px_rgba(7,36,26,0.28)] ${
              direcao === "baixo" ? "top-full mt-2 origin-top" : "bottom-full mb-2 origin-bottom"
            } ${alinhar === "inicio" ? "left-0" : "right-0"}`}
          >
            <p id={idTitulo} className="px-3 pt-2 pb-1.5 text-sm text-texto-suave">
              Escolha a unidade para o atendimento
            </p>
            <ul>
              {UNIDADES.map((u, i) => (
                <li key={u.id}>
                  <a
                    ref={i === 0 ? primeiraOpcaoRef : undefined}
                    href={linkWhatsAppUnidade(u)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => fechar(false)}
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-md px-3 py-2.5 text-verde-800 transition-colors hover:bg-areia-50"
                  >
                    <span className="flex flex-col">
                      <span className="font-titulo text-lg leading-snug">{u.nome}</span>
                      <span className="text-sm text-texto-suave">
                        WhatsApp {u.telefoneFormatado}
                      </span>
                    </span>
                    <Seta />
                    <span className="sr-only">(abre o WhatsApp em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
