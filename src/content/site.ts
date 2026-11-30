/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * ------------------------------------------------------------------
 * Esta é a ÚNICA fonte destes dados no site. Header, rodapé, botões de
 * WhatsApp, JSON-LD (SEO) e seção de unidades leem tudo daqui.
 *
 * Números de WhatsApp: apenas dígitos, com DDI (55) + DDD + número.
 * Para trocar um número, altere só aqui.
 *
 * Itens pendentes estão marcados com "[PLACEHOLDER: ...]".
 * Busque por "PLACEHOLDER" no projeto para encontrar todos.
 */
/**
 * As duas unidades usam o mesmo número. Cada botão já envia a mensagem com o
 * nome da unidade escolhida (MENSAGEM_PADRAO), então a recepção sabe a cidade.
 */
export const WHATSAPP = {
  vitoriaDaConquista: "5577999922143",
  beloCampo: "5577999922143",
};

/** Mensagem pré-preenchida ao abrir o WhatsApp. */
export const MENSAGEM_PADRAO = (unidade: string) =>
  `Olá! Vim pelo site da Pilari e gostaria de agendar uma avaliação na unidade de ${unidade}.`;

export type IdUnidade = "vitoria-da-conquista" | "belo-campo";

export type Unidade = {
  id: IdUnidade;
  /** Nome curto exibido em botões e títulos. */
  nome: string;
  cidade: string;
  uf: string;
  /** Endereço em linhas, na ordem de exibição. */
  endereco: string[];
  /** Ponto de referência (opcional). */
  referencia?: string;
  rua: string;
  bairro?: string;
  cep?: string;
  whatsapp: string;
  telefoneFormatado: string;
  /**
   * Texto usado para buscar o local no Google Maps (mapa e "Traçar rota").
   * Comece pelo nome do perfil no Google para ele achar a clínica.
   */
  consultaMaps: string;
  horario: string;
};

/** Mapa incorporado (sem API key). */
export const mapaEmbed = (u: Unidade) =>
  `https://www.google.com/maps?q=${encodeURIComponent(u.consultaMaps)}&output=embed`;

/** Rota até a unidade (usado pelo botão "Traçar rota"). */
const destino = (u: Unidade) => encodeURIComponent(u.consultaMaps);
/** Computador (e fallback): rota no Google Maps. */
export const rotaGoogle = (u: Unidade) =>
  `https://www.google.com/maps/dir/?api=1&destination=${destino(u)}`;
/** iPhone/iPad: abre o Apple Maps com a rota de carro. */
export const rotaIos = (u: Unidade) =>
  `https://maps.apple.com/?daddr=${destino(u)}&dirflg=d`;
/** Android: o sistema oferece os apps de mapa instalados (Google Maps, Waze...). */
export const rotaAndroid = (u: Unidade) => `geo:0,0?q=${destino(u)}`;

/**
 * Horário das duas unidades. `texto` aparece no site; o resto vai para os
 * dados estruturados (Google). Se uma unidade mudar, crie um horário próprio.
 */
export const HORARIO = {
  texto: "Segunda a sexta, das 8h às 18h. Sábado e domingo: fechado.",
  dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  abre: "08:00",
  fecha: "18:00",
};

export const UNIDADES: Unidade[] = [
  {
    id: "vitoria-da-conquista",
    nome: "Vitória da Conquista",
    cidade: "Vitória da Conquista",
    uf: "BA",
    endereco: [
      "Praça Santo Antônio, Av. São Geraldo, 68",
      "Recreio, Vitória da Conquista, BA, 45020-170",
    ],
    referencia: "Clínica Maria Maria, ao lado da Biofisio",
    rua: "Av. São Geraldo, 68, Praça Santo Antônio",
    bairro: "Recreio",
    cep: "45020-170",
    whatsapp: WHATSAPP.vitoriaDaConquista,
    telefoneFormatado: "(77) 99992-2143",
    // Nome exato do perfil no Google Maps + endereço: sem o nome, o Google
    // marca a Praça Santo Antônio (mesmo endereço) em vez da clínica.
    consultaMaps:
      "Pilari - Clínica Odontológica em Vitória da Conquista, Av. São Geraldo, 68 - Recreio, Vitória da Conquista - BA, 45020-170",
    horario: HORARIO.texto,
  },
  {
    id: "belo-campo",
    nome: "Belo Campo",
    cidade: "Belo Campo",
    uf: "BA",
    endereco: ["Rua Filomeno Viana, 172", "Belo Campo, BA, 45160-000"],
    rua: "Rua Filomeno Viana, 172",
    cep: "45160-000",
    whatsapp: WHATSAPP.beloCampo,
    telefoneFormatado: "(77) 99992-2143",
    consultaMaps: "Rua Filomeno Viana, 172, Belo Campo, BA, 45160-000",
    horario: HORARIO.texto,
  },
];

export const SITE = {
  nome: "Pilari Odontologia Especializada",
  nomeCurto: "Pilari",
  nomeAnterior: "Odontoclipho",
  assinatura: "Tratamentos completos para você sorrir mais",
  descricao:
    "Clínica odontológica em Vitória da Conquista e Belo Campo (BA). Implante dentário, ortodontia (aparelho e alinhador), lentes de contato dental, harmonização orofacial e clínica geral com especialistas. Agende sua avaliação.",
  /**
   * URL final do site (SEO, Open Graph, sitemap). Defina NEXT_PUBLIC_SITE_URL
   * na Vercel quando o domínio oficial estiver no ar (ex.: https://clinicapilari.com.br).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://pilari-previa.vercel.app").replace(/\/$/, ""),
  instagram: {
    url: "https://www.instagram.com/clinicapilari/",
    usuario: "@clinicapilari",
  },
  /** Dados legais exibidos no rodapé (exigência do CFO). */
  responsavelTecnico: {
    nome: "[PLACEHOLDER: Nome]",
    /** Só o número; o rodapé já escreve "CRO-BA". */
    cro: "[PLACEHOLDER]",
  },
  /** Inscrição da clínica no CRO-BA. */
  croClinica: "[PLACEHOLDER]",
  cnpj: "[PLACEHOLDER]",
  credito: {
    nome: "Ágave Lab",
    url: "https://agavelab.com.br",
    logo: "/imagens/marca/logo-agave.png",
  },
};

/**
 * Indexação no Google: só no deploy de PRODUÇÃO da Vercel. Previews e
 * localhost ficam com noindex (não competem com o site oficial).
 * Para forçar: NEXT_PUBLIC_INDEXAR=true ou false.
 */
export const INDEXAR =
  process.env.NEXT_PUBLIC_INDEXAR !== undefined
    ? process.env.NEXT_PUBLIC_INDEXAR === "true"
    : process.env.VERCEL_ENV === "production";

export const UNIDADES_INTRO = {
  titulo: "Duas unidades, o mesmo cuidado.",
};

export const CTA_FINAL = {
  titulo: "Vamos cuidar da base do seu sorriso?",
  texto: "Agende sua avaliação na unidade mais próxima de você.",
};

/**
 * Menu do header. `id` = id da seção na página.
 * A altura do header fica em --altura-header (globals.css).
 */
export const MENU = [
  { id: "sobre", rotulo: "Sobre" },
  { id: "especialidades", rotulo: "Especialidades" },
  { id: "equipe", rotulo: "Equipe" },
  { id: "unidades", rotulo: "Unidades" },
  { id: "duvidas", rotulo: "Dúvidas" },
];
