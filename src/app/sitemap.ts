import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { IMAGENS } from "@/content/imagens";
import { EQUIPE } from "@/content/equipe";

/**
 * Site de página única: só a home, com as imagens principais (ajuda a
 * aparecer no Google Imagens). A URL vem de site.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (caminho: string) => `${SITE.url}${caminho}`;
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        abs(IMAGENS.og.src),
        abs(IMAGENS.sobre.recepcao.src),
        ...EQUIPE.map((p) => abs(p.foto.src)),
        ...IMAGENS.estrutura.map((f) => abs(f.src)),
      ],
    },
  ];
}
