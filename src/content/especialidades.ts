/**
 * ESPECIALIDADES: todo o conteúdo da seção #especialidades.
 * Textos informativos, sem promessa de resultado (regras do CFO).
 * Use os nomes oficiais das especialidades (ex.: "Harmonização Orofacial").
 */
import { IMAGENS, type Imagem } from "./imagens";

export const ESPECIALIDADES_INTRO = {
  titulo: "Especialidades",
  apoio: "Cada área conduzida por um especialista, com planejamento integrado entre a equipe.",
};

export type AreaDestaque = {
  id: string;
  titulo: string;
  texto: string;
  inclui: string[];
  /** id do profissional em equipe.ts */
  responsavel: string;
  imagem: Imagem;
};

/** Os 3 blocos grandes, na ordem de exibição (foto alterna de lado). */
export const AREAS: AreaDestaque[] = [
  {
    id: "ortodontia",
    titulo: "Ortodontia",
    texto:
      "A ortodontia corrige a posição dos dentes e a relação entre as arcadas, o que influencia a mastigação, a respiração e a estética do sorriso. O tratamento começa com uma avaliação e exames de imagem que orientam o planejamento de cada caso.",
    inclui: [
      "Aparelhos ortodônticos",
      "Alinhadores estéticos",
      "Ortopedia Funcional dos Maxilares",
    ],
    responsavel: "ricardo-calmon",
    imagem: IMAGENS.especialidades.ortodontia,
  },
  {
    id: "implantes",
    titulo: "Implantes",
    texto:
      "O implante dentário substitui a raiz de um dente perdido e serve de base para uma nova coroa. Na Pilari, o planejamento pode ser feito com cirurgia guiada, em que a posição do implante é definida digitalmente antes do procedimento.",
    inclui: ["Implantodontia", "Cirurgia guiada", "Prótese sobre implante"],
    responsavel: "luize-piropo",
    imagem: IMAGENS.especialidades.implantes,
  },
  {
    id: "estetica",
    titulo: "Estética do sorriso e da face",
    texto:
      "Procedimentos que cuidam da harmonia do sorriso e da face, sempre a partir de uma avaliação individual e com indicação definida pelo profissional.",
    inclui: [
      "Lentes de contato dental",
      "Harmonização Orofacial",
      "Toxina botulínica",
      "Lipo de papada",
    ],
    responsavel: "guido-barros",
    imagem: IMAGENS.especialidades.estetica,
  },
];

/** Faixa "Também atendemos" (texto simples, sem ícones). */
export const TAMBEM_ATENDEMOS = {
  titulo: "Também atendemos",
  itens: [
    { nome: "Periodontia", descricao: "Cuidado com a gengiva e os tecidos que sustentam os dentes." },
    { nome: "Endodontia", descricao: "Tratamento de canal." },
    { nome: "Prótese", descricao: "Reabilitação de dentes perdidos ou desgastados." },
    { nome: "Clínica geral", descricao: "Prevenção, limpeza e acompanhamento de rotina." },
  ],
};
