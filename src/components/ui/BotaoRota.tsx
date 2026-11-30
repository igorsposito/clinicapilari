"use client";

import type { MouseEvent } from "react";
import type { Unidade } from "@/content/site";
import { rotaAndroid, rotaGoogle, rotaIos } from "@/content/site";
import Botao from "./Botao";

/**
 * "Traçar rota" até a unidade, abrindo o app de mapas do aparelho:
 * - iPhone/iPad: Apple Maps já com a rota.
 * - Android: link geo: → o sistema oferece os apps instalados (Google Maps,
 *   Waze...).
 * - Computador (e fallback sem JS): rota no Google Maps, em nova aba.
 */
export default function BotaoRota({
  unidade,
  className = "",
}: {
  unidade: Unidade;
  className?: string;
}) {
  const aoClicar = (e: MouseEvent<HTMLAnchorElement>) => {
    const ua = navigator.userAgent;
    // iPadOS se apresenta como Mac, mas tem toque
    const ios =
      /iPhone|iPad|iPod/i.test(ua) ||
      (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(ua);
    if (!ios && !android) return; // computador: segue o href (Google Maps)
    e.preventDefault();
    window.location.href = ios ? rotaIos(unidade) : rotaAndroid(unidade);
  };

  return (
    <Botao
      variante="contorno-verde"
      href={rotaGoogle(unidade)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={aoClicar}
      className={className}
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="mr-2 -mt-0.5 inline-block h-4 w-4 align-middle"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.5 2.5 2.5 9l6.2 2.3L11 17.5l6.5-15Z" />
      </svg>
      Traçar rota
      <span className="sr-only">
        {" "}
        até a unidade {unidade.nome} (abre o app de mapas)
      </span>
    </Botao>
  );
}
