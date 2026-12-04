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
