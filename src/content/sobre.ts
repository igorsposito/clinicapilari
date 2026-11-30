/**
 * SOBRE: conteúdo da seção #sobre.
 */
import { IMAGENS } from "./imagens";

export const SOBRE = {
  titulo: "De Odontoclipho a Pilari.",
  paragrafos: [
    "A clínica que Vitória da Conquista conheceu como Odontoclipho agora se chama Pilari. O nome mudou para traduzir o que sempre guiou o nosso trabalho: cuidar de cada sorriso a partir de uma base sólida.",
    "Pilar é aquilo que sustenta. Para nós, isso significa diagnóstico cuidadoso, planejamento claro e acompanhamento próximo em cada etapa do tratamento.",
    "A Pilari nasceu de um sonho da nossa equipe e hoje é a nossa segunda casa. É aqui que recebemos cada paciente com atenção, segurança e confiança.",
  ],
  imagem: IMAGENS.sobre.recepcao,
  /** Os três pilares do atendimento. [PLACEHOLDER: validar com a clínica] */
  pilares: [
    {
      titulo: "Escuta",
      texto: "Entender sua história e o que você espera antes de qualquer indicação.",
    },
    {
      titulo: "Planejamento",
      texto: "Exames, opções de tratamento e etapas explicadas com clareza.",
    },
    {
      titulo: "Acompanhamento",
      texto: "A mesma equipe com você do início ao fim do tratamento.",
    },
  ],
};
