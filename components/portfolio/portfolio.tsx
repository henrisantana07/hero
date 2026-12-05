"use client";

import { useCallback, useRef, useState, type ComponentType, type FormEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import FundoVorticeNeural from "@/components/integra/fundo-vortice-neural";
import {
  IconeAlgoritmo,
  IconeAnterior,
  IconeBanco,
  IconeCodigo,
  IconeCpp,
  IconeCss,
  IconeDocumento,
  IconeEnvelope,
  IconeEscudo,
  IconeExterno,
  IconeGsap,
  IconeHtml,
  IconeJava,
  IconeLogica,
  IconeLivro,
  IconeNode,
  IconePastas,
  IconePessoa,
  IconePostgres,
  IconeProximo,
  IconeRelogio,
  IconeSupabase,
  IconeTerminal,
  IconeTailwind,
  IconeTypeScript,
} from "./icones";
import { BoxIcon, type Pack } from "./box-icon";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, ScrollToPlugin);

type Icone = ComponentType<{ className?: string }>;

const DUR = { heroLine: 0.9, heroSub: 0.7, heroMeta: 0.5, rule: 0.8, title: 0.7 };
const EASE = { out: "power3.out", soft: "power2.out" };

const projetos = [
  {
    titulo: "Contos Derry",
    categoria: "Livraria de terror / E-commerce",
    descricao:
      "Landing page temática para livraria de terror, com vitrine de coleções, destaques de títulos e navegação responsiva.",
    href: "https://contos-derry-1.vercel.app/",
    imagem: "https://portifolio-bay-zeta.vercel.app/image/Derry.png",
    stack: "Tailwind CSS",
  },
  {
    titulo: "Vectra",
    categoria: "Automação / Logística",
    descricao:
      "Landing page para solução de automação logística, com foco em funcionalidades, proposta de valor e contato comercial.",
    href: "https://vectra4-1.vercel.app/",
    imagem: "https://portifolio-bay-zeta.vercel.app/image/Vectra.png",
    stack: "GSAP",
  },
  {
    titulo: "EmberMusic",
    categoria: "Música / Player web",
    descricao:
      "Aplicação web de música com player, busca, playlists, artistas e biblioteca local. Login com Google e layout responsivo.",
    href: "https://ember-music-five.vercel.app/",
    imagem: "https://portifolio-bay-zeta.vercel.app/image/ember-music.png",
    stack: "Next.js, Supabase",
  },
];

type Habilidade = {
  nome: string;
  categoria: string;
  iconName: string;
  pack: Pack;
};

const habilidades: Habilidade[] = [
  { nome: "JavaScript", categoria: "Linguagem", iconName: "javascript", pack: "brands" },
  { nome: "TypeScript", categoria: "Linguagem", iconName: "typescript", pack: "brands" },
  { nome: "Java", categoria: "Linguagem", iconName: "java", pack: "brands" },
  { nome: "SQL", categoria: "Banco de dados", iconName: "database", pack: "basic" },
  { nome: "PostgreSQL", categoria: "Banco de dados", iconName: "postgresql", pack: "brands" },
  { nome: "Node.js", categoria: "Ferramenta", iconName: "nodejs", pack: "brands" },
  { nome: "C++", categoria: "Linguagem", iconName: "cplusplus", pack: "brands" },
  { nome: "Supabase", categoria: "Ferramenta", iconName: "supabase", pack: "brands" },
  { nome: "HTML", categoria: "Linguagem", iconName: "html5", pack: "brands" },
  { nome: "CSS", categoria: "Linguagem", iconName: "css3", pack: "brands" },
  { nome: "Tailwind", categoria: "Ferramenta", iconName: "tailwindcss", pack: "brands" },
  { nome: "GSAP", categoria: "Ferramenta", iconName: "gsap", pack: "brands" },
  { nome: "Lógica de programação", categoria: "Soft skill", iconName: "brain", pack: "basic" },
  { nome: "Algoritmos", categoria: "Soft skill", iconName: "code", pack: "basic" },
  { nome: "Documentação técnica", categoria: "Soft skill", iconName: "book", pack: "basic" },
];

/** Ordenado pelo início de cada período, do mais antigo para o mais recente. */
const linhaDoTempo: {
  ano: string;
  periodo: string;
  titulo: string;
  local: string;
  detalhes?: string[];
  Icone: Icone;
}[] = [
  {
    ano: "2022",
    periodo: "17/11/2022 a 21/02/2024",
    titulo: "Assistente Administrativo (1280 h)",
    local: "IBDH, Centro, Vitória - ES",
    Icone: IconeDocumento,
  },
  {
    ano: "2023",
    periodo: "02/2023 a 12/2025",
    titulo: "Ensino Médio: Formação Integral em Manutenção",
    local: "Hilda Miranda Nascimento, Porto Canoa, Serra - ES",
    Icone: IconeLivro,
  },
  {
    ano: "2024",
    periodo: "2024 a 04/2026",
    titulo: "Desenvolvimento de Sistemas (Programa de Aprendizagem Industrial)",
    local: "SENAI Beira Mar, Bento Ferreira, Vitória - ES",
    Icone: IconeCodigo,
  },
  {
    ano: "2024",
    periodo: "08/2024 a 04/2026",
    titulo: "Menor Aprendiz em Desenvolvimento de Sistemas",
    local: "SENAI, Espírito Santo",
    detalhes: [
      "Apoio no desenvolvimento de sistemas simples",
      "Aplicação de lógica de programação e algoritmos",
      "Programação básica em Java",
      "Noções de banco de dados",
      "Organização e documentação de atividades de TI",
    ],
    Icone: IconeTerminal,
  },
];

const certificacoes = [
  { nome: "Computer Hardware Basics", href: "https://www.credly.com/badges/72a9757f-7b25-4035-bd32-d67718d0395a" },
  { nome: "Digital Awareness", href: "https://www.credly.com/badges/9bfdf333-45e0-4d66-9e1a-160b0a6f89d5" },
  { nome: "Introduction to Cybersecurity", href: "https://www.credly.com/badges/494f73d6-faa2-4a02-915f-40b4636e97c5" },
];

const secoes: { id: string; label: string; Icone: Icone }[] = [
  { id: "sobre", label: "Sobre", Icone: IconePessoa },
  { id: "projetos", label: "Projetos", Icone: IconePastas },
  { id: "trajetoria", label: "Trajetória", Icone: IconeRelogio },
  { id: "contato", label: "Contato", Icone: IconeEnvelope },
];

function Cabecalho({ n, titulo, meta }: { n: string; titulo: string; meta: string }) {
  return (
    <div className="edge flex items-baseline justify-between gap-6 border-t border-line pt-5">
      <div className="flex items-baseline gap-4 sm:gap-6">
        <span className="font-mono text-xs text-acid">{n}</span>
        <h2 className="reveal-title min-w-0 font-display text-[clamp(2.25rem,5.5vw,5rem)] font-bold leading-none tracking-[-0.06em] [overflow-wrap:break-word]">
          {titulo}
        </h2>
      </div>
      <span className="shrink-0 font-mono text-xs text-muted">{meta}</span>
    </div>
  );
}

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const carrossel = useRef<HTMLDivElement>(null);
  const carrosselHabit = useRef<HTMLDivElement>(null);
  const habilidadesSection = useRef<HTMLDivElement>(null);
  const trajetoriaWrap = useRef<HTMLDivElement>(null);
  const [indice, setIndice] = useState(0);

  const irPara = useCallback((passo: -1 | 1) => {
    const rail = carrossel.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-card]"));
    if (!cards.length) return;
    const atual = cards.findIndex((card) => card.offsetLeft >= rail.scrollLeft - 4);
    const alvo = Math.min(Math.max((atual < 0 ? 0 : atual) + passo, 0), cards.length - 1);
    const x = cards[alvo].offsetLeft;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rail.scrollLeft = x;
    } else {
      gsap.to(rail, { scrollTo: x, duration: 0.6, ease: EASE.soft, overwrite: "auto" });
    }
    setIndice(alvo);
  }, []);

  const aoRolarCarrossel = useCallback(() => {
    const rail = carrossel.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>("[data-card]"));
    const atual = cards.findIndex((card) => card.offsetLeft >= rail.scrollLeft + 8);
    setIndice(atual < 0 ? cards.length - 1 : atual);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          noReduceMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          const wrap = trajetoriaWrap.current;

          gsap
            .timeline({ defaults: { ease: EASE.out } })
            .from(".hero-line", { yPercent: 110, duration: DUR.heroLine, stagger: 0.1 })
            .from(".hero-sub", { autoAlpha: 0, y: 12, duration: DUR.heroSub }, "-=0.45")
            .from(".hero-meta", { autoAlpha: 0, duration: DUR.heroMeta, stagger: 0.08 }, "-=0.5");

          if (carrosselHabit.current) {
            gsap.to(carrosselHabit.current, { xPercent: -50, duration: 40, repeat: -1, ease: "none" });
          }

          gsap.utils.toArray<HTMLElement>("[data-reveal]", root.current).forEach((section) => {
            const rule = section.querySelector<HTMLElement>(".reveal-rule");
            const title = section.querySelector<HTMLElement>(".reveal-title");
            const tl = gsap.timeline({
              scrollTrigger: { trigger: section, start: "top 80%", once: true },
            });
            if (rule) tl.from(rule, { scaleX: 0, duration: DUR.rule, ease: EASE.soft });
            if (title) {
              tl.fromTo(
                title,
                { clipPath: "inset(0 100% 0 0)" },
                { clipPath: "inset(0 0% 0 0)", duration: DUR.title, ease: EASE.out },
                "-=0.5",
              );
            }
          });

          gsap.fromTo(
            ".scroll-progress",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3, fastScrollEnd: true },
            },
          );

          if (wrap) {
            const tituloTrajetoria = root.current?.querySelector<HTMLElement>("#trajetoria .reveal-title");
            if (tituloTrajetoria) {
              gsap.fromTo(
                ".timeline-progress",
                { drawSVG: "0%" },
                {
                  drawSVG: "100%",
                  ease: "none",
                  scrollTrigger: {
                    trigger: tituloTrajetoria,
                    pin: wrap,
                    start: "top top",
                    end: "+=300%",
                    scrub: 1,
                    anticipatePin: 1,
                    pinSpacing: true,
                  },
                },
              );
            }
          }

          const itensTimeline = gsap.utils.toArray<HTMLElement>(".timeline-item", root.current);

          itensTimeline.forEach((item) => {
            const node = item.querySelector<HTMLElement>(".timeline-node");
            const conteudo = item.querySelector<HTMLElement>(".timeline-item-conteudo");

            if (node) {
              gsap.from(node, { scale: 0, autoAlpha: 0, duration: 0.5, ease: EASE.out, scrollTrigger: { trigger: item, start: "top 90%", scrub: true } });
            }

            if (conteudo) {
              gsap.fromTo(conteudo, { autoAlpha: 0, x: 20 }, { autoAlpha: 1, x: 0, scrollTrigger: { trigger: item, start: "top 90%", scrub: true } });
            }
          });

          gsap.from(".carrossel-card", {
            y: 24,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: EASE.out,
            scrollTrigger: { trigger: "#projetos", start: "top 78%", once: true },
          });

          if (habilidadesSection.current) {
            gsap.from(".habilidade-card", {
              y: 16,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: EASE.out,
              scrollTrigger: {
                trigger: habilidadesSection.current,
                start: "top 85%",
                once: true,
              },
            });
          }

          gsap.from(".habilidade-icone", {
            drawSVG: "0%",
            duration: 0.6,
            stagger: 0.08,
            ease: EASE.out,
            scrollTrigger: {
              trigger: habilidadesSection.current,
              start: "top 85%",
              once: true,
            },
          });

          const marcarAtivo = (id: string) => {
            secoes.forEach(({ id: secaoId }) => {
              const item = root.current?.querySelector<HTMLElement>(`[data-rail="${secaoId}"]`);
              const link = item?.querySelector<HTMLElement>("a");
              const mark = item?.querySelector<HTMLElement>(".side-mark");
              const ativo = secaoId === id;
              if (ativo) link?.setAttribute("aria-current", "location");
              else link?.removeAttribute("aria-current");
              if (mark) {
                gsap.set(mark, { scaleY: ativo ? 1 : 0.15, opacity: ativo ? 1 : 0.35 });
                gsap.to(mark, {
                  scaleY: ativo ? 1 : 0.15,
                  opacity: ativo ? 1 : 0.35,
                  duration: 0.35,
                  ease: EASE.soft,
                  overwrite: "auto",
                });
              }
            });
          };

          secoes.forEach(({ id }) => {
            const secao = root.current?.querySelector<HTMLElement>(`#${id}`);
            if (!secao) return;
            ScrollTrigger.create({
              trigger: secao,
              start: "top 60%",
              end: "bottom 40%",
              onEnter: () => marcarAtivo(id),
              onEnterBack: () => marcarAtivo(id),
            });
          });
          marcarAtivo("sobre");

          gsap.fromTo(
            ".rail-progress",
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              ease: "none",
              scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
            },
          );
        },
        root,
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nome = String(data.get("nome") ?? "");
    const email = String(data.get("email") ?? "");
    const assunto = String(data.get("assunto") ?? "");
    const mensagem = String(data.get("mensagem") ?? "");
    const corpo = `${mensagem}\n\n${nome}\n${email}`;

    window.location.href = `mailto:henrisantana07@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  };

  return (
    <div ref={root} className="min-h-screen bg-base">
      <div className="scroll-progress pointer-events-none fixed left-0 top-0 z-[60] h-0.5 w-full origin-left scale-x-0 bg-acid" aria-hidden="true" />

      <div aria-hidden="true" className="edge-band edge-band-left pointer-events-none fixed inset-y-0 z-30 flex-col items-center justify-between border-r border-line py-24">
        <span className="[writing-mode:vertical-rl] rotate-180 font-display text-[clamp(1.5rem,2.4vw,2.5rem)] font-bold tracking-[-0.06em] text-ink/20">01 — 04</span>
        <span className="[writing-mode:vertical-rl] font-mono text-xs text-muted">Henrique Santana</span>
      </div>
      <div aria-hidden="true" className="edge-band edge-band-right pointer-events-none fixed inset-y-0 z-30 flex-col items-center justify-between border-l border-line py-24">
        <span className="[writing-mode:vertical-rl] font-display text-[clamp(1.5rem,2.4vw,2.5rem)] font-bold tracking-[-0.06em] text-ink/20">Serra, ES</span>
        <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-xs text-muted">2026</span>
      </div>

      <nav aria-label="Navegação por seções" className="side-rail rail-left fixed top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <div className="relative w-11 py-4">
          <svg className="pointer-events-none absolute bottom-4 left-[21px] top-4 w-px text-line" aria-hidden="true" viewBox="0 0 1 100" preserveAspectRatio="none">
            <line x1="0.5" y1="0" x2="0.5" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg className="pointer-events-none absolute bottom-4 left-[21px] top-4 w-px text-acid" aria-hidden="true" viewBox="0 0 1 100" preserveAspectRatio="none">
            <line className="rail-progress" x1="0.5" y1="0" x2="0.5" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className="relative flex flex-col gap-1">
            {secoes.map(({ id, label, Icone }) => (
              <li key={id} data-rail={id}>
                <a href={`#${id}`} aria-label={label} className="side-rail-link relative flex h-11 w-11 items-center justify-center text-muted hover:text-acid">
                  <Icone className="h-4 w-4" />
                  <span className={`side-mark pointer-events-none absolute left-[21px] top-2 h-7 w-px bg-acid ${id === "sobre" ? "side-mark-ativo" : ""}`} aria-hidden="true" />
                  <span className="side-tip pointer-events-none absolute left-12 whitespace-nowrap border border-line bg-base px-2 py-1 font-mono text-[11px] text-ink">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <aside aria-label="Localização e ano" className="rail-right fixed top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 xl:flex">
        <span className="[writing-mode:vertical-rl] font-mono text-[11px] text-muted">Serra, ES</span>
        <span className="h-16 w-px bg-line" aria-hidden="true" />
        <span className="[writing-mode:vertical-rl] font-mono text-[11px] text-muted">2026</span>
      </aside>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-base/90 backdrop-blur">
        <div className="edge flex h-14 items-center justify-between gap-4">
          <a href="#topo" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-xs font-bold tracking-tight text-ink sm:text-sm">
            Henrique Santana
          </a>
          <nav aria-label="Navegação principal" className="flex items-center gap-3 font-mono text-[10px] text-muted sm:gap-7 sm:text-xs">
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="#projetos">Projetos</a>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="#trajetoria">Trajetória</a>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="#contato">Contato</a>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="https://portifolio-bay-zeta.vercel.app/curriculo.pdf" target="_blank" rel="noreferrer">Currículo</a>
          </nav>
        </div>
      </header>

      <main>
        <FundoVorticeNeural className="h-[100svh] min-h-[640px] w-full">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
          <div id="topo" className="edge relative flex h-full flex-col justify-between pb-10 pt-24">
            <div className="flex items-start justify-between gap-6">
              <p className="hero-meta font-mono text-xs text-muted">Desenvolvedor Júnior · Serra, ES</p>
            </div>
            <div>
              <h1 aria-label="Henrique Santana" className="hero-titulo mt-5 font-display font-bold tracking-[-0.07em] text-ink [overflow-wrap:break-word]">
                <span className="block overflow-hidden pb-2">
                  <span className="hero-line block">Henrique</span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-line block">Santana</span>
                </span>
              </h1>
              <div className="mt-8 flex flex-wrap items-end gap-6">
                <p className="hero-sub max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">
                  Construo interfaces web com TypeScript, Tailwind, Java e PostgreSQL — do suporte ao full stack.
                </p>
                <a href="#projetos" className="inline-flex min-h-11 items-center gap-2 border border-acid px-6 py-4 font-mono text-xs text-acid transition-colors hover:bg-acid hover:text-base focus-visible:border-acid focus-visible:ring-2 focus-visible:ring-acid/20">
                  Ver projetos
                  <span className="sr-only">: trabalhos selecionados</span>
                </a>
              </div>
            </div>
          </div>
        </FundoVorticeNeural>

        <section data-reveal id="sobre" className="pb-24 pt-16 sm:pb-32 sm:pt-20">
          <div className="reveal-rule h-px w-full origin-left bg-acid" aria-hidden="true" />
          <Cabecalho n="01" titulo="Sobre" meta="Serra, ES, Brasil" />
          <div className="edge mt-10 grid gap-10 lg:grid-cols-12 lg:gap-0">
            <div className="bleed-left relative min-h-[420px] min-w-0 overflow-hidden border border-line bg-paper lg:col-span-5 lg:min-h-[620px] lg:border-l-0">
              <Image src="/f0c5949c-0de3-4526-920c-a97ece87d6da.webp" alt="Foto de Henrique Santana" fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-center" />
            </div>
            <div className="min-w-0 lg:col-span-7 lg:pl-10">
              <div className="max-w-[70ch] space-y-6 text-base leading-relaxed text-muted [overflow-wrap:break-word]">
                <p>
                  Técnico em Manutenção e Suporte em Informática integrado ao Ensino Médio, com formação em Desenvolvimento de Sistemas pelo SENAI. Atuo em suporte técnico, redes, sistemas operacionais e infraestrutura de TI, com foco em resolução de problemas e atendimento ao usuário.
                </p>
                <p>
                  Expandi minhas competências para desenvolvimento web — TypeScript, Tailwind, Java e PostgreSQL — aplicando boas práticas na criação de sistemas e aplicações modernas. Minha visão combina suporte e desenvolvimento para entregar soluções eficientes e escaláveis.
                </p>
                <p>
                  Direciono minha carreira para Desenvolvimento Full Stack, com interesse em integração de APIs, autenticação, bancos de dados e arquitetura de software. Perfil proativo, facilidade para aprender novas tecnologias e foco nas necessidades dos usuários e das empresas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section data-reveal id="projetos" className="pb-24 pt-16 sm:pb-32 sm:pt-20">
          <Cabecalho n="02" titulo="Projetos" meta="Trabalhos selecionados" />
          <div className="edge mt-8 flex items-end justify-between gap-6">
            <p className="max-w-[40ch] text-sm leading-relaxed text-muted">Use as setas, o teclado ou arraste para ver os trabalhos.</p>
            <div className="flex shrink-0 items-center gap-4">
              <p className="font-mono text-xs text-muted" aria-live="polite">
                {String(indice + 1).padStart(2, "0")} / {String(projetos.length).padStart(2, "0")}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => irPara(-1)}
                  disabled={indice === 0}
                  aria-label="Item anterior"
                  className={`inline-flex h-11 w-11 items-center justify-center border border-line text-muted transition-colors hover:border-acid hover:text-acid focus-visible:border-acid focus-visible:ring-2 focus-visible:ring-acid/20 ${indice === 0 ? 'disabled:cursor-not-allowed disabled:opacity-40' : ''}`}
                >
                  <IconeAnterior className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => irPara(1)}
                  disabled={indice === projetos.length - 1}
                  aria-label="Próximo item"
                  className={`inline-flex h-11 w-11 items-center justify-center border border-line text-muted transition-colors hover:border-acid hover:text-acid focus-visible:border-acid focus-visible:ring-2 focus-visible:ring-acid/20 ${indice === projetos.length - 1 ? 'disabled:cursor-not-allowed disabled:opacity-40' : ''}`}
                >
                  <IconeProximo className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={carrossel}
            className="carrossel-rail edge-left bleed-right relative mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            tabIndex={0}
            role="region"
            aria-label="Trabalhos selecionados"
            onScroll={aoRolarCarrossel}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "ArrowRight") { event.preventDefault(); irPara(1); }
              if (event.key === "ArrowLeft") { event.preventDefault(); irPara(-1); }
            }}
          >
            {projetos.map((projeto, i) => {
              const ativo = i === indice;
              return (
                <article
                  key={projeto.titulo}
                  data-card
                  data-ativo={ativo}
                  aria-current={ativo ? true : undefined}
                  className={`carrossel-card shrink-0 snap-start min-w-0 ${ativo ? 'ring-2 ring-acid ring-offset-2 ring-offset-base' : ''} sm:w-[34rem] lg:w-[38rem] w-[84%]`}
                >
                  <div className="relative aspect-[16/9] w-full min-w-0 overflow-hidden border border-line bg-paper">
                    <Image
                      src={projeto.imagem}
                      alt={`Prévia do projeto ${projeto.titulo}`}
                      fill
                      priority={i === 0}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      sizes="(max-width: 640px) 84vw, 38rem"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-5 font-mono text-xs text-acid">{projeto.categoria}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl [overflow-wrap:break-word]">{projeto.titulo}</h3>
                  <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-muted [overflow-wrap:break-word]">{projeto.descricao}</p>
                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
                    <p className="font-mono text-[11px] text-muted">{projeto.stack}</p>
                    <a href={projeto.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-acid focus-visible:text-acid">
                      <IconeExterno className="h-3.5 w-3.5" />
                      Abrir projeto
                      <span className="sr-only">: {projeto.titulo}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section data-reveal id="habilidades" className="overflow-x-clip pb-24 pt-16 sm:pb-32 sm:pt-20" ref={habilidadesSection}>
          <Cabecalho n="03" titulo="Habilidades" meta="Stack" />
          <div className="edge mt-8 overflow-hidden">
            <div ref={carrosselHabit} className="flex w-max items-center" aria-label="Stack de tecnologias">
              {[0, 1].map((copia) => (
                <div key={copia} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={copia === 1 ? true : undefined}>
                  {habilidades.map(({ nome, categoria, iconName, pack }, indice) => (
                    <div
                      key={`${nome}-${indice}`}
                      className="habilidade-card group flex shrink-0 items-center gap-4 border border-line bg-ink/5 px-5 py-3.5 transition-colors duration-300 hover:border-acid focus-visible:border-acid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid/20 rounded-md"
                      role="button"
                      tabIndex={0}
                      aria-label={`${nome}, ${categoria}`}
                    >
                      <BoxIcon
                        nome={iconName}
                        pack={pack}
                        className="habilidade-icone h-6 w-6 text-ink transition-colors duration-300 group-hover:text-acid"
                      />
                      <span className="whitespace-nowrap font-mono text-sm text-ink transition-colors duration-300 group-hover:text-acid">{nome}</span>
                      <span className="ml-auto font-mono text-[10px] text-muted">{categoria}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-reveal id="trajetoria" className="pb-24 pt-16 sm:pb-32 sm:pt-20">
          <Cabecalho n="04" titulo="Trajetória" meta="2022 — 2026" />
          <div className="edge mt-12">
            <div className="relative pl-16" ref={trajetoriaWrap}>
            <svg className="pointer-events-none absolute bottom-2 left-[13px] top-2 w-1.5 text-line" aria-hidden="true" viewBox="0 0 2 100" preserveAspectRatio="none">
              <line x1="1" y1="0" x2="1" y2="100" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg className="pointer-events-none absolute bottom-2 left-[13px] top-2 w-1.5 text-acid" aria-hidden="true" viewBox="0 0 2 100" preserveAspectRatio="none">
              <line className="timeline-progress" x1="1" y1="0" x2="1" y2="100" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="timeline-list space-y-14">
              {linhaDoTempo.map((marco) => (
                <li key={marco.periodo} className="timeline-item relative">
                  <span className="timeline-node absolute -left-16 top-1 flex h-7 w-7 items-center justify-center border border-acid bg-base text-acid">
                    <marco.Icone className="h-3.5 w-3.5" />
                  </span>
                  <div className="timeline-item-conteudo grid min-w-0 gap-4 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-10">
                    <p className="bleed-left font-display text-[clamp(3rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.07em] text-acid/25">
                      {marco.ano}
                    </p>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-acid">{marco.periodo}</p>
                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl [overflow-wrap:break-word]">{marco.titulo}</h3>
                      <p className="mt-1 text-sm text-muted">{marco.local}</p>
                      {marco.detalhes && (
                        <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                          {marco.detalhes.map((detalhe) => (
                            <li key={detalhe}>{detalhe}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            </div>
          </div>

          <div className="edge mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 border-y border-line py-5">
              <h3 className="font-display text-lg font-semibold">Certificações</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
                {certificacoes.map((cert) => (
                  <li key={cert.nome}>
                    <a href={cert.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-muted underline decoration-line underline-offset-4 transition-colors hover:text-acid focus-visible:text-acid">
                      <IconeEscudo className="h-3.5 w-3.5" />
                      {cert.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section data-reveal id="contato" className="pb-24 pt-16 sm:pb-32 sm:pt-20">
          <Cabecalho n="05" titulo="Contato" meta="Resposta em até um dia útil" />
          <div className="edge mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              <p className="max-w-[24ch] font-display text-[clamp(1.75rem,4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.05em]">
                Prefere escrever? Use o formulário.
              </p>
              <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-muted">
                Respondo em até um dia útil. Também estou disponível por e-mail e WhatsApp.
              </p>
              <ul className="mt-8 border-t border-line font-mono text-xs">
                <li className="border-b border-line"><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="mailto:henrisantana07@gmail.com">henrisantana07@gmail.com</a></li>
                <li className="border-b border-line"><a className="inline-flex min-h-11 items-center text-whats transition-opacity hover:opacity-80 focus-visible:opacity-100" href="https://wa.me/5527997612988" target="_blank" rel="noreferrer">(27) 99761-2988</a></li>
                <li className="border-b border-line"><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="https://github.com/henrisantana07" target="_blank" rel="noreferrer">GitHub</a></li>
                <li className="border-b border-line"><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="https://www.linkedin.com/in/henrique-santana-017b45223/" target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li className="border-b border-line"><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid focus-visible:text-acid" href="https://portifolio-bay-zeta.vercel.app/curriculo.pdf" target="_blank" rel="noreferrer">Currículo em PDF</a></li>
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="min-w-0 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nome" className="block font-mono text-xs text-muted">Nome</label>
                  <input id="nome" name="nome" required autoComplete="name" className="mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus-visible:ring-2 focus-visible:ring-acid/20 sm:text-sm" placeholder="Seu nome" />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-muted">E-mail</label>
                  <input id="email" name="email" type="email" required autoComplete="email" className="mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus-visible:ring-2 focus-visible:ring-acid/20 sm:text-sm" placeholder="voce@email.com" />
                </div>
              </div>
              <div>
                <label htmlFor="assunto" className="block font-mono text-xs text-muted">Assunto</label>
                <input id="assunto" name="assunto" required className="mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus-visible:ring-2 focus-visible:ring-acid/20 sm:text-sm" placeholder="Sobre o que vamos conversar?" />
              </div>
              <div>
                <label htmlFor="mensagem" className="block font-mono text-xs text-muted">Mensagem</label>
                <textarea id="mensagem" name="mensagem" required rows={5} className="mt-2 w-full resize-y border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus-visible:ring-2 focus-visible:ring-acid/20 sm:text-sm" placeholder="Escreva sua mensagem" />
              </div>
              <button type="submit" className="border border-acid px-5 py-3 font-mono text-xs text-acid transition-colors hover:bg-acid hover:text-base focus-visible:border-acid focus-visible:ring-2 focus-visible:ring-acid/20">
                Enviar mensagem
              </button>
              <p className="font-mono text-[11px] text-muted">Abre o seu aplicativo de e-mail com a mensagem pronta.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line pt-10">
        <p className="edge font-mono text-xs text-muted">© 2026 Henrique Santana. Todos os direitos reservados.</p>
        <p aria-hidden="true" className="bleed-left mt-6 whitespace-nowrap font-display text-[13vw] font-bold leading-[0.8] tracking-[-0.07em] text-ink/20">
          Henrique Santana
        </p>
      </footer>
    </div>
  );
}
