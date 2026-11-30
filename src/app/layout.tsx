import type { Metadata, Viewport } from "next";
import { Jost, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { INDEXAR, SITE } from "@/content/site";
import { IMAGENS } from "@/content/imagens";
import { jsonLdSite } from "@/lib/seo";
import MotionProvider from "@/components/ui/MotionProvider";
import Rastreamento from "@/components/analytics/Rastreamento";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

// Título com os termos que as pessoas buscam + as duas cidades (≈60 caracteres
// aparecem inteiros no Google).
const TITULO =
  "Pilari Odontologia | Dentista em Vitória da Conquista e Belo Campo";

/*
 * Verificações de propriedade (variáveis de ambiente na Vercel):
 *   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION  Google Search Console (só o "content")
 *   NEXT_PUBLIC_META_DOMAIN_VERIFICATION  Meta Business (facebook-domain-verification)
 *   NEXT_PUBLIC_BING_SITE_VERIFICATION    Bing Webmaster Tools (msvalidate.01)
 */
const VERIF_GOOGLE = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const VERIF_META = process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION;
const VERIF_BING = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

const outrasVerificacoes: Record<string, string> = {
  ...(VERIF_META ? { "facebook-domain-verification": VERIF_META } : {}),
  ...(VERIF_BING ? { "msvalidate.01": VERIF_BING } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITULO, template: `%s | ${SITE.nomeCurto}` },
  description: SITE.descricao,
  applicationName: SITE.nome,
  authors: [{ name: SITE.nome, url: SITE.url }],
  creator: SITE.credito.nome,
  publisher: SITE.nome,
  category: "health",
  keywords: [
    // cidade + "dentista"
    "dentista Vitória da Conquista",
    "dentista em Vitória da Conquista",
    "clínica odontológica Vitória da Conquista",
    "dentista Belo Campo",
    "dentista em Belo Campo BA",
    "odontologia Vitória da Conquista",
    // serviços
    "implante dentário Vitória da Conquista",
    "implantodontia",
    "cirurgia guiada implante",
    "prótese sobre implante",
    "ortodontia Vitória da Conquista",
    "aparelho ortodôntico",
    "alinhador transparente",
    "ortopedia funcional dos maxilares",
    "lentes de contato dental",
    "harmonização orofacial Vitória da Conquista",
    "toxina botulínica",
    "lipo de papada",
    "tratamento de canal",
    "periodontia",
    "clínica geral odontológica",
    // marca e nome antigo
    "Pilari",
    "Clínica Pilari",
    "Pilari Odontologia",
    "Odontoclipho",
  ],
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.nome,
    title: TITULO,
    description: SITE.descricao,
    images: [
      {
        url: IMAGENS.og.src,
        width: IMAGENS.og.largura,
        height: IMAGENS.og.altura,
        alt: IMAGENS.og.alt,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: SITE.descricao,
    images: [{ url: IMAGENS.og.src, alt: IMAGENS.og.alt }],
  },
  // Produção: indexa com prévias grandes de imagem/texto. Previews: noindex.
  robots: INDEXAR
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  verification: {
    ...(VERIF_GOOGLE ? { google: VERIF_GOOGLE } : {}),
    ...(Object.keys(outrasVerificacoes).length
      ? { other: outrasVerificacoes }
      : {}),
  },
  other: {
    // SEO local (cidade principal)
    "geo.region": "BR-BA",
    "geo.placename": "Vitória da Conquista",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F3B2C",
  width: "device-width",
  initialScale: 1,
  // permite usar env(safe-area-inset-*) no botão flutuante
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${jost.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdSite).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
        <Rastreamento />
        {/* Scripts da Vercel só existem no ambiente da Vercel (VERCEL=1 no
            build); localmente dariam 404 no console. Ative "Analytics" e
            "Speed Insights" no painel do projeto na Vercel. */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
