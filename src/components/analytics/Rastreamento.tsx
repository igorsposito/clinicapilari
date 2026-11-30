"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { registrarEvento } from "@/lib/rastreio";

/**
 * Ferramentas de medição. Cada uma só carrega se o ID estiver definido nas
 * variáveis de ambiente da Vercel (Settings → Environment Variables):
 *
 *   NEXT_PUBLIC_GA_ID          Google Analytics 4   (ex.: G-XXXXXXXXXX)
 *   NEXT_PUBLIC_GTM_ID         Google Tag Manager   (ex.: GTM-XXXXXXX)
 *   NEXT_PUBLIC_META_PIXEL_ID  Pixel da Meta        (ex.: 123456789012345)
 *
 * Use GA4 direto OU via Tag Manager (não os dois, para não contar em dobro).
 *
 * Também registra, em todas elas, os cliques que importam (sem precisar
 * mexer em cada botão): WhatsApp, traçar rota, Instagram e avaliações.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
// só dígitos: o ID vai dentro do script inline
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.replace(/\D/g, "");

/** "...na unidade de Belo Campo." → "Belo Campo" */
function unidadeDoWhatsApp(href: string) {
  try {
    const texto = new URL(href).searchParams.get("text") ?? "";
    return texto.match(/unidade de ([^.]+)/)?.[1]?.trim() ?? "";
  } catch {
    return "";
  }
}

function useCliquesRastreados() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!link || !href) return;

      if (href.startsWith("https://wa.me/")) {
        registrarEvento("contato_whatsapp", {
          unidade: unidadeDoWhatsApp(href),
        });
      } else if (
        href.includes("google.com/maps/dir") ||
        href.startsWith("https://maps.apple.com") ||
        href.startsWith("geo:")
      ) {
        registrarEvento("tracar_rota", {
          destino: link.textContent?.trim() ?? "",
        });
      } else if (href.includes("instagram.com")) {
        registrarEvento("abrir_instagram");
      } else if (href.includes("google.com/maps/search")) {
        registrarEvento("ver_avaliacoes_google");
      }
    };
    // captura: registra antes de qualquer preventDefault (ex.: botão de rota)
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);
}

export default function Rastreamento() {
  useCliquesRastreados();

  return (
    <>
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
