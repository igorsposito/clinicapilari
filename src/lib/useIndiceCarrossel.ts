"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Índice do item visível num carrossel com scroll-snap (sem biblioteca).
 * Considera a ordem visual (offsetLeft), então funciona com `order-*`.
 */
export function useIndiceCarrossel(ref: RefObject<HTMLElement | null>) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    const calcular = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        const itens = Array.from(
          el.children as HTMLCollectionOf<HTMLElement>,
        ).sort((a, b) => a.offsetLeft - b.offsetLeft);
        const inicio = el.scrollLeft + itens[0].offsetLeft;
        let melhor = 0;
        let menor = Infinity;
        itens.forEach((item, i) => {
          const d = Math.abs(item.offsetLeft - inicio);
          if (d < menor) {
            menor = d;
            melhor = i;
          }
        });
        // no fim da rolagem, o último item pode não alinhar no início
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
          melhor = itens.length - 1;
        setIndice(melhor);
      });
    };
    el.addEventListener("scroll", calcular, { passive: true });
    return () => {
      el.removeEventListener("scroll", calcular);
      cancelAnimationFrame(quadro);
    };
  }, [ref]);

  return indice;
}
