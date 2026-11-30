"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import SimboloPilari from "./SimboloPilari";

type Posicao = "direita-baixo" | "esquerda-centro" | "direita-topo";

type Props = {
  posicao?: Posicao;
  /** Diâmetro do símbolo (qualquer valor CSS). */
  tamanho?: string;
  /** Fundo da seção: define opacidade e cor padrão. */
  tom?: "verde" | "claro";
  /** Padrão: 0.08 no verde, 0.05 no claro. */
  opacidade?: number;
  /** Padrão: dourado-500 no verde, verde-800 no claro. */
  cor?: string;
  parallax?: boolean;
  /** Duas barras horizontais saindo do círculo em direção à borda (post "Nossos serviços"). */
  comBarras?: boolean;
  className?: string;
};

/**
 * Posição do círculo: ancorado num canto e deslocado para fora, de modo que
 * a borda da seção o corte. A seção-pai precisa de `relative overflow-hidden`.
 */
const POSICOES: Record<Posicao, CSSProperties> = {
  "direita-baixo": { right: 0, bottom: 0, transform: "translate(30%, 28%)" },
  "esquerda-centro": { left: 0, top: "50%", transform: "translate(-42%, -50%)" },
  "direita-topo": { right: 0, top: 0, transform: "translate(32%, -26%)" },
};

/*
 * Barras alinhadas às placas horizontais do pilar (y 106–115 e 161–170 no
 * viewBox 200). Começam na borda do círculo naquela altura (com leve
 * sobreposição) para não preencher os vazados.
 */
const BARRAS = [
  { topo: 106 / 200, inicio: 0.03 },
  { topo: 161 / 200, inicio: 0.155 },
];

function useTelaPequena() {
  const [pequena, setPequena] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const atualizar = () => setPequena(mq.matches);
    atualizar();
    mq.addEventListener("change", atualizar);
    return () => mq.removeEventListener("change", atualizar);
  }, []);
  return pequena;
}

export default function MarcaDagua({
  posicao = "direita-baixo",
  tamanho = "clamp(420px, 70vw, 980px)",
  tom = "verde",
  opacidade,
  cor,
  parallax = false,
  comBarras = false,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const telaPequena = useTelaPequena();
  const ativo = parallax && !reduzir;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const desloc = telaPequena ? 20 : 60;
  const y = useTransform(scrollYProgress, [0, 1], [-desloc, desloc]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  const corFinal = cor ?? (tom === "verde" ? "var(--color-dourado-500)" : "var(--color-verde-800)");
  const opacidadeFinal = opacidade ?? (tom === "verde" ? 0.08 : 0.05);
  const barrasParaEsquerda = posicao !== "esquerda-centro";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
      style={{
        ...POSICOES[posicao],
        width: tamanho,
        height: tamanho,
        color: corFinal,
        // opacidade no grupo: barras e círculo não somam transparência
        opacity: opacidadeFinal,
      }}
    >
      <motion.div
        className="relative h-full w-full"
        style={ativo ? { y, rotate: telaPequena ? 0 : rotate } : undefined}
      >
        <SimboloPilari className="h-full w-full" />
        {comBarras &&
          BARRAS.map((b) => (
            <span
              key={b.topo}
              className="absolute block bg-current"
              style={{
                top: `${b.topo * 100}%`,
                height: `${(9 / 200) * 100}%`,
                width: "200vw",
                ...(barrasParaEsquerda
                  ? { right: `${(1 - b.inicio) * 100}%` }
                  : { left: `${(1 - b.inicio) * 100}%` }),
              }}
            />
          ))}
      </motion.div>
    </div>
  );
}
