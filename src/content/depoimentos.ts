/**
 * AVALIAÇÕES DO GOOGLE
 * ------------------------------------------------------------------
 * Avaliações públicas do perfil da clínica no Google, transcritas como
 * foram escritas (só ajustes mínimos de pontuação). Nota e total são uma
 * foto do momento: atualizar de tempos em tempos.
 *
 * ATENÇÃO (CFO): sem foto de paciente e sem promessa de resultado. Conferir
 * com a clínica antes de publicar.
 */
export type Avaliacao = { autor: string; texto: string };

/** Ex.: busque a clínica no Google Maps e copie o link "Compartilhar". */
const BUSCA_MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Pilari - Clínica Odontológica em Vitória da Conquista",
)}`;

export const AVALIACOES_GOOGLE = {
  titulo: "Quem já passou por aqui.",
  nota: "5,0",
  total: 97,
  /** Abre o perfil com todas as avaliações. */
  urlVerTodas: BUSCA_MAPS,
  /**
   * Abre direto a janela "Escrever avaliação". Precisa do Place ID da
   * clínica: https://search.google.com/local/writereview?placeid=SEU_PLACE_ID
   * (Place ID: developers.google.com/maps/documentation/places/web-service/place-id).
   * Enquanto não houver, abre o perfil, onde também há o botão de avaliar.
   */
  urlAvaliar: BUSCA_MAPS,
};

/** As 5 exibidas no site (ordem de exibição). */
export const AVALIACOES: Avaliacao[] = [
  {
    autor: "Zan Ferreira",
    texto:
      "Muito satisfeita com o atendimento da Pilari, da recepção aos dentistas, tudo é feito com muita leveza. Meus filhos e eu somos muito bem cuidados por Dra Luize. A clínica é linda, os dentistas super preparados para encontrar a solução perfeita para cada caso. Super recomendo.",
  },
  {
    autor: "Rosimar Teixeira",
    texto:
      "Lugar excelente, equipe maravilhosa e tratamento de altíssima qualidade. Tive a oportunidade de ser tratado por Dr Guido, Drª Luíza e Dr Ricardo, tratamento multidisciplinar com profissionais impecáveis no que fazem. Recomendo!",
  },
  {
    autor: "Luciane Tavares",
    texto:
      "Fomos bem atendidos desde o primeiro contato pelo WhatsApp até a avaliação com os especialistas. A clínica oferece um atendimento impecável, humanizado e extremamente profissional.",
  },
  {
    autor: "Gustavo Santos Moitinho",
    texto:
      "Equipe de profissionais altamente capacitados, excelente atendimento, ótimo tratamento com os pacientes, e uma prestatividade maravilhosa com os pacientes no pós operatório. Recomendo de mais todo tipo de tratamento odontológico com eles!",
  },
  {
    autor: "Edson Alves",
    texto:
      "Minha primeira experiência foi incrível, um ótimo atendimento, com dentistas muito simpáticos e eficientes. Recomendo muito, parabéns!!!",
  },
];
