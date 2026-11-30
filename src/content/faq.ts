/**
 * DÚVIDAS FREQUENTES: seção #duvidas e JSON-LD FAQPage.
 * Respostas informativas, sem preço, condição de pagamento ou promessa de resultado.
 */
export type Pergunta = { pergunta: string; resposta: string };

export const FAQ_INTRO = {
  titulo: "Dúvidas frequentes",
  apoio: "Não encontrou sua dúvida? Fale com a gente pelo WhatsApp.",
};

export const FAQ: Pergunta[] = [
  {
    pergunta: "Como funciona a primeira avaliação?",
    resposta:
      "Na primeira consulta, o especialista conversa sobre sua queixa e seu histórico, faz o exame clínico e, se necessário, solicita exames de imagem. Com isso, apresenta as opções de tratamento e as etapas de cada uma.",
  },
  {
    pergunta: "Quem pode fazer implante dentário?",
    resposta:
      "A indicação depende da avaliação da saúde geral, da gengiva e da quantidade de osso disponível. Por isso, o implante é sempre planejado depois da consulta e dos exames de imagem.",
  },
  {
    pergunta: "O que é cirurgia guiada?",
    resposta:
      "É uma técnica em que a posição do implante é planejada digitalmente, a partir de exames de imagem, antes do procedimento. O planejamento orienta a instalação durante a cirurgia.",
  },
  {
    pergunta: "Alinhador transparente ou aparelho fixo: qual é indicado para mim?",
    resposta:
      "Os dois corrigem a posição dos dentes, e a escolha depende do tipo de correção, da rotina e da avaliação do ortodontista. Os alinhadores são removíveis e precisam ser usados pelo tempo diário indicado.",
  },
  {
    pergunta: "Quanto tempo dura um tratamento?",
    resposta:
      "Varia de acordo com cada caso e com o tipo de tratamento. Na avaliação, o especialista apresenta uma estimativa de prazo e as etapas previstas.",
  },
  {
    pergunta: "Vocês atendem nas duas cidades?",
    // [PLACEHOLDER: confirmar quais especialidades atendem em Belo Campo]
    resposta:
      "Sim. A Pilari tem unidades em Vitória da Conquista e em Belo Campo. O agendamento é feito pelo WhatsApp de cada unidade.",
  },
];
