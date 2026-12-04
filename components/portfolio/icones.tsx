import type { ReactNode } from "react";

type Props = { className?: string };

function Traco({ children, className = "" }: Props & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export function IconePessoa(props: Props) {
  return (
    <Traco {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20c0-3.4 3.1-5.5 7-5.5s7 2.1 7 5.5" />
    </Traco>
  );
}

export function IconePastas(props: Props) {
  return (
    <Traco {...props}>
      <rect x="3.5" y="4.5" width="7" height="6" />
      <rect x="13.5" y="4.5" width="7" height="6" />
      <rect x="3.5" y="13.5" width="7" height="6" />
      <rect x="13.5" y="13.5" width="7" height="6" />
    </Traco>
  );
}

export function IconeRelogio(props: Props) {
  return (
    <Traco {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </Traco>
  );
}

export function IconeEnvelope(props: Props) {
  return (
    <Traco {...props}>
      <rect x="3" y="5.5" width="18" height="13" />
      <path d="m3.5 6 8.5 6.5L20.5 6" />
    </Traco>
  );
}

export function IconeDocumento(props: Props) {
  return (
    <Traco {...props}>
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5v4h4M9 12h6M9 16h6" />
    </Traco>
  );
}

export function IconeLivro(props: Props) {
  return (
    <Traco {...props}>
      <path d="M12 6c-2.6-1.7-5.4-2-8.5-1v13c3.1-1 5.9-.7 8.5 1 2.6-1.7 5.4-2 8.5-1V5c-3.1-1-5.9-.7-8.5 1Z" />
      <path d="M12 6v13" />
    </Traco>
  );
}

export function IconeCodigo(props: Props) {
  return (
    <Traco {...props}>
      <path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4" />
    </Traco>
  );
}

export function IconeTerminal(props: Props) {
  return (
    <Traco {...props}>
      <rect x="3" y="4.5" width="18" height="15" />
      <path d="m7 10 2.5 2L7 14M12.5 14H17" />
    </Traco>
  );
}

export function IconeEscudo(props: Props) {
  return (
    <Traco {...props}>
      <path d="M12 3.5 5 6v5.5c0 4.2 2.9 7.5 7 9 4.1-1.5 7-4.8 7-9V6l-7-2.5Z" />
      <path d="m9 12 2 2 4-4" />
    </Traco>
  );
}

export function IconeAnterior(props: Props) {
  return (
    <Traco {...props}>
      <path d="m14.5 18-6-6 6-6" />
    </Traco>
  );
}

export function IconeProximo(props: Props) {
  return (
    <Traco {...props}>
      <path d="m9.5 18 6-6-6-6" />
    </Traco>
  );
}

export function IconeExterno(props: Props) {
  return (
    <Traco {...props}>
      <path d="M13.5 5H19v5.5M19 5l-8 8" />
      <path d="M18 14v5H5V6h5" />
    </Traco>
  );
}

export function IconeTypeScript(props: Props) {
  return (
    <Traco {...props}>
      <path d="M2 19.5V11l10-7 10 7v8.5L12 14.5Z" />
      <path d="M12 14.5V8.5M7 11l5 3.5 5-3.5M12 8.5l0-5" />
    </Traco>
  );
}

export function IconeCpp(props: Props) {
  return (
    <Traco {...props}>
      <path d="M9 7v10c0 2 7 2 7 0V7c0-2-7-2-7 0Z" />
      <path d="M15 7v10c0 2-7 2-7 0V7c0-2 7-2 7 0Z" />
    </Traco>
  );
}

export function IconeJava(props: Props) {
  return (
    <Traco {...props}>
      <path d="M6.5 8h7v6.5H6.5z" />
      <path d="M13.5 10h1.8c1.5 0 2.7 1.2 2.7 2.7s-1.2 2.7-2.7 2.7H13.5" />
      <path d="M8.8 10.5c0-1 .8-1.8 1.6-1.8s1.6.8 1.6 1.8M11.2 10.5c0-1 .8-1.8 1.6-1.8s1.6.8 1.6 1.8" />
    </Traco>
  );
}

export function IconeBanco(props: Props) {
  return (
    <Traco {...props}>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3.5" />
      <path d="M4.5 5.5v13c0 1.6 3.3 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13c0-1.6-3.3-2.8-7.5-2.8s-7.5 1.2-7.5 2.8z" />
    </Traco>
  );
}

export function IconePostgres(props: Props) {
  return (
    <Traco {...props}>
      <ellipse cx="12" cy="15.5" rx="7" ry="4" />
      <path d="M12 15.5c-3 0-5.5-2.4-5.5-5.5S9 4.5 12 4.5s5.5 2.4 5.5 5.5-2.4 5.5-5.5 5.5" />
      <path d="M8.5 11h7" />
    </Traco>
  );
}

export function IconeNode(props: Props) {
  return (
    <Traco {...props}>
      <path d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5S7.3 20.5 12 20.5 20.5 16.7 20.5 12 16.7 3.5 12 3.5Z" />
      <path d="M7 12s-2 5 5 5M17 12s2 5-5 5" />
    </Traco>
  );
}

export function IconeSupabase(props: Props) {
  return (
    <Traco {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M8 7l2 3 4-5M4 12l4-3 4 5" />
    </Traco>
  );
}

export function IconeGsap(props: Props) {
  return (
    <Traco {...props}>
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </Traco>
  );
}

export function IconeCss(props: Props) {
  return (
    <Traco {...props}>
      <circle cx="8" cy="8" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="16" cy="8" r="3.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17" r="3.4" fill="currentColor" stroke="none" />
    </Traco>
  );
}

export function IconeTailwind(props: Props) {
  return (
    <Traco {...props}>
      <path d="M2 18L8.5 9l4 4L20 4" />
    </Traco>
  );
}

export function IconeHtml(props: Props) {
  return (
    <Traco {...props}>
      <path d="M12 3.5 2 15h20L12 3.5ZM12 7.5l5 7.5-5 7.5-5-7.5Z" />
    </Traco>
  );
}

export function IconeLogica(props: Props) {
  return (
    <Traco {...props}>
      <circle cx="12" cy="10.5" r="5.5" />
      <path d="M12 15v3.5M8.5 19h7" />
    </Traco>
  );
}

export function IconeAlgoritmo(props: Props) {
  return (
    <Traco {...props}>
      <rect x="3" y="4" width="7" height="6" rx="1" />
      <rect x="14" y="4" width="7" height="6" rx="1" />
      <path d="M10 7h4M7 10v6M17 10v6" />
    </Traco>
  );
}
