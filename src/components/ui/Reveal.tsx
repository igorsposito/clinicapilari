"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  figure: motion.figure,
  p: motion.p,
};

type Props = {
  children: ReactNode;
  /** Atraso em segundos (para escalonar itens). */
  delay?: number;
  as?: keyof typeof TAGS;
  className?: string;
};

/**
 * Entrada no scroll: fade + leve subida, uma única vez.
 * Com prefers-reduced-motion, o MotionProvider (layout) remove o
 * deslocamento e mantém só o fade.
 */
export default function Reveal({ children, delay = 0, as = "div", className }: Props) {
  const Tag = TAGS[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Tag>
  );
}
