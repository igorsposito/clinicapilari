import type { ComponentPropsWithoutRef, ElementType } from "react";

type Props<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** Largura máxima e respiro lateral padrão do site. */
export default function Container<T extends ElementType = "div">({
  as,
  className = "",
  ...props
}: Props<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={`mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 ${className}`}
      {...props}
    />
  );
}
