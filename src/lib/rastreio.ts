/**
 * Eventos de conversão, enviados para todas as ferramentas ativas:
 * Vercel Analytics, Google Analytics 4 (gtag), Google Tag Manager
 * (dataLayer) e Pixel da Meta (fbq). As que não estiverem configuradas
 * são simplesmente ignoradas.
 */
import { track } from "@vercel/analytics";

type Dados = Record<string, string>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

/** Evento padrão da Meta correspondente (para campanhas e públicos). */
const META: Record<string, string> = {
  contato_whatsapp: "Contact",
  tracar_rota: "FindLocation",
};

export function registrarEvento(nome: string, dados: Dados = {}) {
  if (typeof window === "undefined") return;
  try {
    track(nome, dados);
  } catch {
    /* Vercel Analytics indisponível (ex.: localhost) */
  }
  window.gtag?.("event", nome, dados);
  window.dataLayer?.push({ event: nome, ...dados });
  if (window.fbq) {
    if (META[nome]) window.fbq("track", META[nome], dados);
    else window.fbq("trackCustom", nome, dados);
  }
}
