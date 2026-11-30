/**
 * IMAGENS DO SITE: todas em um único objeto.
 * ------------------------------------------------------------------
 * Os arquivos ficam em /public/imagens/<secao>/.
 * Hoje são placeholders SVG da marca ("Foto: ... - substituir").
 *
 * Para trocar: coloque a foto real na pasta (ex.: hero/equipe.jpg),
 * mude o `src` aqui e ajuste `largura`/`altura` para as dimensões reais.
 * Nenhum componente precisa ser alterado.
 *
 * Regras do CFO: foto de paciente e antes/depois só com autorização por
 * escrito do paciente e apresentação sem apelo comercial (Res. CFO 196/2019).
 * As fotos de especialidades usam casos clínicos: a clínica confirma as
 * autorizações.
 */
export type Imagem = { src: string; alt: string; largura: number; altura: number };

export const IMAGENS = {
  hero: {
    // Fundo da hero (tela cheia): arte com a equipe à direita, espaço livre
    // à esquerda para o texto.
    fundo: {
      src: "/imagens/hero/bghero.png",
      alt: "Dra. Luize Pirôpo, Dr. Guido Barros e Dr. Ricardo Calmon com o uniforme da clínica Pilari",
      largura: 2730,
      altura: 1536,
    },
  },
  sobre: {
    // Os três especialistas em frente à logo da clínica. Quadrada (1:1).
    recepcao: {
      src: "/imagens/sobre/about.webp",
      alt: "Dra. Luize Pirôpo, Dr. Guido Barros e Dr. Ricardo Calmon sorrindo em frente à logo da clínica Pilari",
      largura: 510,
      altura: 510,
    },
  },
  especialidades: {
    // Casos clínicos (antes e depois), em proporções diferentes: o bloco
    // respeita a proporção de cada foto, sem cortar.
    // ATENÇÃO: publicar só com autorização por escrito de cada paciente
    // (responsabilidade da clínica; ver regra do CFO no topo do arquivo).
    // Obs.: os arquivos são JPEG com extensão .webp (o Next converte igual).
    ortodontia: {
      src: "/imagens/especialidades/ortodontia.webp",
      alt: "Sorriso com aparelho ortodôntico e, abaixo, o mesmo sorriso após o tratamento, com os dentes alinhados",
      largura: 892,
      altura: 1580,
    },
    implantes: {
      src: "/imagens/especialidades/implantes.webp",
      alt: "Antes: espaço sem um dente durante o tratamento. Depois: sorriso completo com o dente reposto",
      largura: 1350,
      altura: 1688,
    },
    estetica: {
      src: "/imagens/especialidades/estetica.webp",
      alt: "Sorriso com dentes amarelados e, abaixo, o mesmo sorriso com facetas brancas e uniformes",
      largura: 2048,
      altura: 2048,
    },
  },
  equipe: {
    // Retratos oficiais 4:5 (1440x1800). Obs.: JPEG com extensão .webp.
    luize: {
      src: "/imagens/equipe/luize-piropo.webp",
      alt: "Retrato da Dra. Luize Pirôpo",
      largura: 1440,
      altura: 1800,
    },
    guido: {
      src: "/imagens/equipe/guido-barros.webp",
      alt: "Retrato do Dr. Guido Barros",
      largura: 1440,
      altura: 1800,
    },
    ricardo: {
      src: "/imagens/equipe/ricardo-calmon.webp",
      alt: "Retrato do Dr. Ricardo Calmon",
      largura: 1440,
      altura: 1800,
    },
  },
  /**
   * Galeria da estrutura: 5 fotos, nesta ordem no mosaico (desktop):
   *   [0 0 1 2]
   *   [0 0 3 4]
   * 0 = grande 2x2 (a horizontal) · 1 a 4 = quadradas.
   */
  estrutura: [
    { src: "/imagens/estrutura/espaco1.webp", alt: "Consultório com mesa de atendimento em madeira, armários escuros e cadeira odontológica", largura: 631, altura: 510 },
    { src: "/imagens/estrutura/espaco2.webp", alt: "Corredor com painel ripado de madeira, jardim vertical e portas de vidro dos consultórios", largura: 510, altura: 510 },
    { src: "/imagens/estrutura/espaco3.webp", alt: "Consultório claro com painel de madeira e cadeira odontológica", largura: 510, altura: 510 },
    { src: "/imagens/estrutura/espaco4.webp", alt: "Sala de espera com poltronas, espelhos decorativos e frigobar", largura: 510, altura: 510 },
    { src: "/imagens/estrutura/espaco5.webp", alt: "Consultório com cadeira odontológica e armários brancos com nichos de madeira", largura: 510, altura: 510 },
  ],
  og: {
    // Imagem de compartilhamento (WhatsApp, Instagram, Facebook, LinkedIn).
    // Gerada a partir de og-pilari.png em 1200x630 JPG (~85 KB): o WhatsApp
    // não mostra prévia com imagem acima de ~300 KB.
    src: "/imagens/og/og-pilari.jpg",
    alt: "Dr. Guido Barros, Dra. Luize Pirôpo e Dr. Ricardo Calmon, da Pilari Odontologia Especializada",
    largura: 1200,
    altura: 630,
  },
} satisfies Record<string, Imagem | Imagem[] | Record<string, Imagem>>;
