import { mapaEmbed, type Unidade } from "@/content/site";

/**
 * Mapa do Google (sem API key) visível de cara. `loading="lazy"`: o
 * navegador só carrega o iframe quando ele se aproxima da tela, então não
 * pesa no carregamento inicial da página.
 */
export default function MapaUnidade({ unidade }: { unidade: Unidade }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-verde-800">
      <iframe
        src={mapaEmbed(unidade)}
        title={`Mapa da unidade ${unidade.nome}: ${unidade.rua}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0 [filter:grayscale(0.4)] transition-[filter] duration-500 hover:[filter:none] focus:[filter:none]"
      />
    </div>
  );
}
