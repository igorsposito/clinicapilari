import type { MetadataRoute } from "next";
import { INDEXAR, SITE } from "@/content/site";

/**
 * Produção: libera tudo para buscadores (inclusive os de IA, que hoje
 * também trazem pacientes) e aponta o sitemap. Previews: bloqueia.
 * A regra fica em INDEXAR (src/content/site.ts).
 */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXAR) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
