import { IMAGENS, type Imagem } from "./imagens";

/**
 * EQUIPE: dados fornecidos pela clínica. Não acrescentar nada sem aprovação.
 */
export type Profissional = {
  id: string;
  nome: string;
  /** Especialidades exibidas em dourado (nomes oficiais). */
  especialidades: string[];
  /** 2 ou 3 linhas curtas. */
  trajetoria: string[];
  cro: string;
  /** Retrato: definido em imagens.ts */
  foto: Imagem;
};

export const EQUIPE_INTRO = {
  titulo: "Nosso pilar.",
  apoio: "Três especialistas, um planejamento em conjunto.",
};

/** Ordem de exibição (desktop: esquerda → direita; mobile: carrossel). */
export const EQUIPE: Profissional[] = [
  {
    id: "guido-barros",
    nome: "Dr. Guido Barros",
    especialidades: ["Harmonização Orofacial"],
    trajetoria: [
      "Cirurgião-dentista há 11 anos",
      "Especialista em Harmonização Orofacial há 8 anos",
      "Realiza lipo de papada",
    ],
    cro: "CRO-BA 15127",
    foto: IMAGENS.equipe.guido,
  },
  {
    id: "luize-piropo",
    nome: "Dra. Luize Pirôpo",
    especialidades: ["Implantodontia"],
    trajetoria: [
      "Cirurgiã-dentista há 14 anos",
      "Especialista em Implantodontia há 10 anos",
      "Atua com cirurgia guiada",
    ],
    cro: "CRO-BA 12420",
    foto: IMAGENS.equipe.luize,
  },
  {
    id: "ricardo-calmon",
    nome: "Dr. Ricardo Calmon",
    especialidades: [
      "Ortodontia e Ortopedia Funcional dos Maxilares",
      "Radiologia e Imaginologia Odontológica",
    ],
    trajetoria: [
      "Cirurgião-dentista desde 2006",
      "Especialista em Ortodontia e Ortopedia Funcional dos Maxilares",
      "Especialista em Radiologia e Imaginologia Odontológica",
    ],
    cro: "CRO-BA 9416",
    foto: IMAGENS.equipe.ricardo,
  },
];
