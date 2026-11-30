import Image from "next/image";

/**
 * LOGO OFICIAL (PNG branco com fundo transparente).
 * - Original: /public/imagens/marca/logo-pilari.png (4096x1024, 4,7 MB).
 * - Usada no site: logo-pilari-web.png, recortada e reduzida (1000x238).
 *   Se trocar a logo, gere de novo a versão web e ajuste LARGURA/ALTURA.
 *
 * Variantes:
 * - "branca": a imagem como ela é (fundos escuros: footer, header na hero).
 * - "verde": a mesma imagem usada como máscara e pintada de verde-800
 *   (fundos claros, ex.: header depois de rolar). Não precisa de outro arquivo.
 */
const SRC = "/imagens/marca/logo-pilari-web.png";
const LARGURA = 1000;
const ALTURA = 238;
const NOME = "Pilari Odontologia Especializada";

type Props = {
  variante?: "branca" | "verde";
  /** Altura da logo (classes h-*); a largura segue a proporção. */
  className?: string;
  /** Carregar com prioridade (logo visível na primeira dobra). */
  preload?: boolean;
  /** Esconde do leitor de tela (quando outra cópia já tem o nome). */
  decorativa?: boolean;
};

export default function LogoPilari({
  variante = "branca",
  className = "h-10",
  preload = false,
  decorativa = false,
}: Props) {
  const base = `block w-auto ${className}`;
  const proporcao = { aspectRatio: `${LARGURA} / ${ALTURA}` };

  if (variante === "branca") {
    return (
      <Image
        src={SRC}
        alt={decorativa ? "" : NOME}
        width={LARGURA}
        height={ALTURA}
        preload={preload}
        className={base}
        style={proporcao}
      />
    );
  }

  return (
    <span
      role={decorativa ? undefined : "img"}
      aria-label={decorativa ? undefined : NOME}
      aria-hidden={decorativa || undefined}
      className={`${base} bg-verde-800`}
      style={{
        ...proporcao,
        maskImage: `url(${SRC})`,
        WebkitMaskImage: `url(${SRC})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}
