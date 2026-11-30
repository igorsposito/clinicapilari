import { MENSAGEM_PADRAO, type Unidade } from "@/content/site";

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
export function linkWhatsApp(numero: string, mensagem: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

/** Atalho: link da unidade com a mensagem padrão. */
export function linkWhatsAppUnidade(unidade: Unidade): string {
  return linkWhatsApp(unidade.whatsapp, MENSAGEM_PADRAO(unidade.nome));
}
