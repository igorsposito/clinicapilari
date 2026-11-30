"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Pergunta } from "@/content/faq";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Acordeão acessível: um item aberto por vez, altura animada. */
export default function Acordeao({ itens }: { itens: Pergunta[] }) {
  const [aberto, setAberto] = useState<number | null>(null);
  const base = useId();

  return (
    <div className="border-b border-linha">
      {itens.map((item, i) => {
        const estaAberto = aberto === i;
        const idBotao = `${base}-p${i}`;
        const idPainel = `${base}-r${i}`;
        return (
          <div key={item.pergunta} className="border-t border-linha">
            <h3>
              <button
                id={idBotao}
                type="button"
                aria-expanded={estaAberto}
                aria-controls={idPainel}
                onClick={() => setAberto(estaAberto ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left font-titulo text-[1.2rem] leading-snug font-medium text-verde-800 sm:text-[1.35rem]"
              >
                <span className="transition-colors group-hover:text-verde-600">{item.pergunta}</span>
                {/* + que gira para x */}
                <span
                  aria-hidden="true"
                  className={`relative mt-1.5 h-4 w-4 shrink-0 text-dourado-700 transition-transform duration-300 ease-out ${
                    estaAberto ? "rotate-45" : ""
                  }`}
                >
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-current" />
                  <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-current" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {estaAberto && (
                <motion.div
                  id={idPainel}
                  role="region"
                  aria-labelledby={idBotao}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pr-10 pb-7 leading-relaxed text-texto">{item.resposta}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
