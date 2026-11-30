import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

/** Manifesto web: nome e cores ao "adicionar à tela inicial" no celular. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.nome,
    short_name: SITE.nomeCurto,
    description: SITE.descricao,
    start_url: "/",
    display: "browser",
    background_color: "#0F3B2C",
    theme_color: "#0F3B2C",
    lang: "pt-BR",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
