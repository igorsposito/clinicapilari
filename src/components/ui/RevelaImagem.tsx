"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "-15% 0px" } as const;

/**
 * Revela o conteúdo (foto) com clip-path ao entrar na tela, uma vez:
 * o recorte abre da direita para a esquerda em 0.9s, com um leve
 * assentamento de escala na imagem. Com reduced motion, aparece direto.
 */
export default function RevelaImagem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduzir = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 0 100%)" }}
      whileInView={{ clipPath: "inset(0 0 0 0%)" }}
      viewport={VIEWPORT}
      transition={reduzir ? { duration: 0 } : { duration: 0.9, ease: EASE }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={reduzir ? { duration: 0 } : { duration: 1.3, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
