"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Imagem } from "@/content/imagens";

/**
 * Foto da hero com o "pilar" dourado deslocado atrás e parallax vertical
 * leve (até 40px). A entrada (scale 1.04 → 1) é CSS (.hero-foto).
 */
export default function HeroFoto({ imagem }: { imagem: Imagem }) {
  const reduzir = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 40], { clamp: true });

  return (
    <motion.div
      className="relative mr-4 mb-4 sm:mx-auto sm:max-w-md lg:mx-0 lg:max-w-none"
      style={reduzir ? undefined : { y }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-[4px] bg-dourado-500"
      />
      {/* Proporção vem da própria imagem (vertical ou horizontal), sem cortar ninguém. */}
      <div
        className="relative overflow-hidden rounded-[4px] bg-verde-700"
        style={{ aspectRatio: `${imagem.largura} / ${imagem.altura}` }}
      >
        <Image
          src={imagem.src}
          alt={imagem.alt}
          width={imagem.largura}
          height={imagem.altura}
          // Next 16: `priority` foi substituído. Como o LCP muda conforme a tela
          // (H1 no mobile, foto no desktop), a doc recomenda eager + fetchPriority.
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1280px) 460px, (min-width: 1024px) 36vw, (min-width: 640px) 448px, 92vw"
          className="hero-foto h-full w-full object-cover"
        />
      </div>
    </motion.div>
  );
}
