"use client";

import { useRef, type FormEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import FundoVorticeNeural from "@/components/integra/fundo-vortice-neural";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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

const habilidades = [
  "JavaScript",
  "TypeScript",
  "Java",
  "SQL",
  "PostgreSQL",
  "Node.js",
  "C++",
  "Supabase",
  "HTML",
  "CSS",
  "Tailwind",
  "GSAP",
  "Lógica de programação",
  "Algoritmos",
  "Documentação técnica",
];

const formacao = [
  {
    curso: "Desenvolvimento de Sistemas (Programa de Aprendizagem Industrial)",
    instituicao: "SENAI Beira Mar",
    periodo: "2024 a 04/2026",
    local: "Bento Ferreira, Vitória - ES",
  },
  {
    curso: "Ensino Médio: Formação Integral em Manutenção",
    instituicao: "Hilda Miranda Nascimento",
    periodo: "02/2023 a 12/2025",
    local: "Porto Canoa, Serra - ES",
  },
  {
    curso: "Assistente Administrativo (1280 h)",
    instituicao: "IBDH",
    periodo: "17/11/2022 a 21/02/2024",
    local: "Centro, Vitória - ES",
  },
];

const certificacoes = [
  { nome: "Computer Hardware Basics", href: "https://www.credly.com/badges/72a9757f-7b25-4035-bd32-d67718d0395a" },
  { nome: "Digital Awareness", href: "https://www.credly.com/badges/9bfdf333-45e0-4d66-9e1a-160b0a6f89d5" },
  { nome: "Introduction to Cybersecurity", href: "https://www.credly.com/badges/494f73d6-faa2-4a02-915f-40b4636e97c5" },
];

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);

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

          gsap
            .timeline({ defaults: { ease: EASE.out } })
            .from(".hero-line", { yPercent: 110, duration: DUR.heroLine, stagger: 0.1 })
            .from(".hero-sub", { autoAlpha: 0, y: 12, duration: DUR.heroSub }, "-=0.45")
            .from(".hero-meta", { autoAlpha: 0, duration: DUR.heroMeta, stagger: 0.08 }, "-=0.5");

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
              scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3,
                fastScrollEnd: true,
              },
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
    <div ref={root} className="min-h-screen bg-black">
      <div className="scroll-progress pointer-events-none fixed left-0 top-0 z-[60] h-0.5 w-full origin-left scale-x-0 bg-acid" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-black/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#topo" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-xs font-bold tracking-tight text-ink sm:text-sm">
            Henrique Santana
          </a>
          <nav aria-label="Navegação principal" className="flex items-center gap-3 font-mono text-[10px] text-muted sm:gap-7 sm:text-xs">
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="#projetos">Projetos</a>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="#trajetoria">Trajetória</a>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="#contato">Contato</a>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="https://portifolio-bay-zeta.vercel.app/curriculo.pdf" target="_blank" rel="noreferrer">Currículo</a>
          </nav>
        </div>
      </header>

      <main>
        <FundoVorticeNeural className="h-[100svh] min-h-[620px] w-full">
          <div id="topo" className="flex h-full flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
            <div className="mx-auto w-full max-w-6xl">
              <p className="hero-meta flex items-center gap-2 font-mono text-xs text-muted">
                <span className="h-1.5 w-1.5 bg-acid" aria-hidden="true" />
                Pronto para novos desafios
              </p>
              <p className="hero-meta mt-6 font-mono text-xs text-acid">Desenvolvedor Júnior</p>
              <h1 aria-label="Henrique Santana" className="mt-4 font-display text-[clamp(2.75rem,9vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.055em] text-ink">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">Henrique</span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line block">Santana</span>
                </span>
              </h1>
              <p className="hero-sub mt-7 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">
                Desenvolvedor júnior. Construo interfaces web com JavaScript e TypeScript, Tailwind, Java e PostgreSQL.
              </p>
              <a href="#projetos" className="hero-meta mt-8 inline-flex border border-acid px-5 py-3 font-mono text-xs text-acid transition-colors hover:bg-acid hover:text-black">
                Ver projetos
              </a>
            </div>
          </div>
        </FundoVorticeNeural>

        <section data-reveal id="sobre" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-rule h-px w-20 origin-left bg-acid" />
            <h2 className="reveal-title mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Sobre</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-[14rem_1fr] md:gap-16">
              <p className="font-mono text-xs text-muted">Serra, ES, Brasil</p>
              <div className="max-w-[70ch] space-y-5 leading-relaxed text-muted">
                <p>
                  Concluí o Curso Técnico em Manutenção e Suporte em Informática Integrado ao Ensino Médio e possuo formação complementar em Desenvolvimento de Sistemas pelo SENAI. Durante minha trajetória, desenvolvi conhecimentos em suporte técnico, manutenção de computadores, redes de computadores, sistemas operacionais, hardware, software e infraestrutura de TI, participando de atividades práticas voltadas à resolução de problemas e atendimento a usuários.
                </p>
                <p>
                  Além da base em infraestrutura, venho ampliando minhas competências em desenvolvimento web, programação, banco de dados, APIs, desenvolvimento front-end e back-end, buscando aplicar boas práticas na criação de sistemas e aplicações modernas. Essa combinação entre suporte e desenvolvimento proporciona uma visão abrangente dos processos e soluções em Tecnologia da Informação.
                </p>
                <p>
                  Atualmente, direciono minha carreira para Desenvolvimento Full Stack, com interesse em tecnologias web, integração de APIs, autenticação de usuários, bancos de dados e arquitetura de software. Tenho perfil proativo, facilidade para aprender novas tecnologias e foco em criar soluções eficientes, escaláveis e alinhadas às necessidades dos usuários e das empresas.
                </p>
                <ul className="grid gap-x-10 gap-y-3 border-t border-line pt-6 font-mono text-sm sm:grid-cols-2">
                  {habilidades.map((habilidade) => (
                    <li key={habilidade} className="border-b border-line pb-2">
                      {habilidade}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section data-reveal id="projetos" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-rule h-px w-20 origin-left bg-acid" />
            <h2 className="reveal-title mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Projetos</h2>
            <div className="mt-12 divide-y divide-line">
              {projetos.map((projeto) => (
                <a
                  key={projeto.titulo}
                  href={projeto.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-7 py-8 md:grid-cols-[1fr_19rem] md:items-center"
                >
                  <div>
                    <p className="font-mono text-xs text-acid">{projeto.categoria}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{projeto.titulo}</h3>
                    <p className="mt-3 max-w-[55ch] leading-relaxed text-muted">{projeto.descricao}</p>
                    <p className="mt-3 font-mono text-[11px] text-muted">{projeto.stack}</p>
                    <span className="mt-5 inline-block border-b border-line pb-1 font-mono text-xs text-muted transition-colors group-hover:border-acid group-hover:text-acid">
                      Abrir projeto
                    </span>
                  </div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border border-line bg-[#0a0d0b]">
                    <Image
                      src={projeto.imagem}
                      alt={`Prévia do projeto ${projeto.titulo}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 19rem"
                      className="object-cover"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section data-reveal id="trajetoria" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-rule h-px w-20 origin-left bg-acid" />
            <h2 className="reveal-title mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Trajetória</h2>

            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
              <div>
                <h3 className="font-display text-xl font-semibold">Experiência</h3>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="font-mono text-xs text-acid">08/2024 a 04/2026</p>
                  <p className="mt-2 font-medium">Menor Aprendiz em Desenvolvimento de Sistemas</p>
                  <p className="text-sm text-muted">SENAI, Espírito Santo</p>
                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                    <li>Apoio no desenvolvimento de sistemas simples</li>
                    <li>Aplicação de lógica de programação e algoritmos</li>
                    <li>Programação básica em Java</li>
                    <li>Noções de banco de dados</li>
                    <li>Organização e documentação de atividades de TI</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold">Formação</h3>
                <div className="mt-6 divide-y divide-line">
                  {formacao.map((item) => (
                    <div key={item.curso} className="border-t border-line py-5">
                      <p className="font-mono text-xs text-acid">{item.periodo}</p>
                      <p className="mt-2 font-medium">{item.curso}</p>
                      <p className="text-sm text-muted">
                        {item.instituicao}, {item.local}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16 border-t border-line pt-6">
              <h3 className="font-display text-xl font-semibold">Certificações</h3>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs">
                {certificacoes.map((cert) => (
                  <li key={cert.nome}>
                    <a href={cert.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-muted underline decoration-line underline-offset-4 transition-colors hover:text-acid">
                      {cert.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section data-reveal id="contato" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="reveal-rule h-px w-20 origin-left bg-acid" />
            <h2 className="reveal-title mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Contato</h2>

            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
              <div className="space-y-6 leading-relaxed text-muted">
                <p className="max-w-[42ch]">
                  Prefere escrever? Use o formulário. Respondo em até um dia útil. Também estou disponível por e-mail e WhatsApp.
                </p>
                <ul className="font-mono text-xs">
                  <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="mailto:henrisantana07@gmail.com">henrisantana07@gmail.com</a></li>
                  <li><a className="inline-flex min-h-11 items-center text-whats transition-opacity hover:opacity-80" href="https://wa.me/5527997612988" target="_blank" rel="noreferrer">(27) 99761-2988</a></li>
                  <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="https://github.com/henrisantana07" target="_blank" rel="noreferrer">GitHub</a></li>
                  <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="https://www.linkedin.com/in/henrique-santana-017b45223/" target="_blank" rel="noreferrer">LinkedIn</a></li>
                  <li><a className="inline-flex min-h-11 items-center transition-colors hover:text-acid" href="https://portifolio-bay-zeta.vercel.app/curriculo.pdf" target="_blank" rel="noreferrer">Currículo em PDF</a></li>
                </ul>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nome" className="block font-mono text-xs text-muted">Nome</label>
                    <input id="nome" name="nome" required autoComplete="name" className="mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus:outline-none sm:text-sm" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-mono text-xs text-muted">E-mail</label>
                    <input id="email" name="email" type="email" required autoComplete="email" className="mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus:outline-none sm:text-sm" placeholder="voce@email.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="assunto" className="block font-mono text-xs text-muted">Assunto</label>
                  <input id="assunto" name="assunto" required className="mt-2 w-full border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus:outline-none sm:text-sm" placeholder="Sobre o que vamos conversar?" />
                </div>
                <div>
                  <label htmlFor="mensagem" className="block font-mono text-xs text-muted">Mensagem</label>
                  <textarea id="mensagem" name="mensagem" required rows={5} className="mt-2 w-full resize-y border-b border-line bg-transparent py-2 text-base text-ink placeholder:text-muted/70 focus:border-acid focus:outline-none sm:text-sm" placeholder="Escreva sua mensagem" />
                </div>
                <button type="submit" className="border border-acid px-5 py-3 font-mono text-xs text-acid transition-colors hover:bg-acid hover:text-black">
                  Enviar mensagem
                </button>
                <p className="font-mono text-[11px] text-muted">Abre o seu aplicativo de e-mail com a mensagem pronta.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-5 py-8 sm:px-8">
        <p className="mx-auto max-w-6xl font-mono text-xs text-muted">© 2026 Henrique Santana. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
