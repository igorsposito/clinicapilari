import { cacheLife } from "next/cache";

/**
 * Ano atual no rodapé. Com Cache Components, `new Date()` só pode rodar
 * dentro de um escopo cacheado: a página continua estática e o ano é
 * recalculado na revalidação diária.
 */
export default async function AnoAtual() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
