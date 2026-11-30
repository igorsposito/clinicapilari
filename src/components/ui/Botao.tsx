"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

/** "livre": só a base (foco, toque, transições); o visual vem do className. */
export type VarianteBotao =
  | "primario"
  | "branco"
  | "contorno-claro"
  | "contorno-verde"
  | "link"
  | "livre";

const BASE =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 font-texto text-[0.95rem] font-semibold leading-tight transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const VARIANTES: Record<VarianteBotao, string> = {
  primario: "rounded-md bg-dourado-500 px-6 text-verde-950 hover:bg-dourado-400",
  branco: "rounded-md bg-white px-6 text-verde-900 hover:bg-areia-100",
  "contorno-claro":
    "rounded-md border border-white/30 px-6 text-white hover:border-white/60 hover:bg-white/5",
  "contorno-verde":
    "rounded-md border border-verde-800/35 px-6 text-verde-800 hover:border-verde-800 hover:bg-verde-800 hover:text-white",
  link: "link-sublinhado px-0.5",
  livre: "",
};

type Comum = {
  variante?: VarianteBotao;
  /** Seta discreta que desliza 4px no hover. */
  seta?: boolean;
  children: ReactNode;
  className?: string;
};

type ComoLink = Comum & { href: string } & Omit<HTMLMotionProps<"a">, "children" | "className">;
type ComoBotao = Comum & { href?: undefined } & Omit<
    HTMLMotionProps<"button">,
    "children" | "className"
  >;

export type BotaoProps = ComoLink | ComoBotao;

export function Seta() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

export default function Botao(props: BotaoProps) {
  const { variante = "primario", seta = false, children, className = "", ...resto } = props;
  const classes = `${BASE} ${VARIANTES[variante]} ${className}`;
  const conteudo = (
    <>
      <span>{children}</span>
      {seta && <Seta />}
    </>
  );
  const tap = variante === "link" ? undefined : { scale: 0.98 };

  if (resto.href !== undefined) {
    return (
      <motion.a whileTap={tap} className={classes} {...(resto as HTMLMotionProps<"a">)}>
        {conteudo}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      whileTap={tap}
      className={classes}
      {...(resto as HTMLMotionProps<"button">)}
    >
      {conteudo}
    </motion.button>
  );
}
