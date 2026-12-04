"use client";

import type { SVGProps } from "react";
import { boxIconsSvg } from "./box-icons-data";

type Pack = "basic" | "brands" | "filled";

export type { Pack };

interface BoxIconProps extends SVGProps<SVGSVGElement> {
  /** Nome do ícone Boxicons (ex: "javascript", "typescript", "code") */
  nome: string;
  /** Pack do ícone: basic (outline), brands (marcas), filled (sólido) */
  pack?: Pack;
  className?: string;
}

/**
 * Renderiza um ícone Boxicons como SVG inline para permitir animação GSAP.
 * Segue o padrão Boxicons: viewBox 0 0 24 24, stroke="currentColor", sem width/height hardcoded.
 */
export function BoxIcon({ nome, pack = "basic", className, ...props }: BoxIconProps) {
  const conteudo = boxIconsSvg[nome];

  if (!conteudo) {
    // Fallback silencioso: renderiza um círculo vazio para não quebrar o layout
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <circle cx="12" cy="12" r="10" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      dangerouslySetInnerHTML={{ __html: conteudo }}
    />
  );
}
