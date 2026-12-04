import FundoVorticeNeural from "@/components/integra/fundo-vortice-neural";

export default function Home() {
  return (
    <main>
      <FundoVorticeNeural className="h-[100svh] min-h-[560px] w-full">
        <div className="flex h-full flex-col justify-between px-6 py-8 md:px-12 md:py-10">
          <header className="flex items-center justify-between">
            <span className="text-[15px] font-semibold tracking-[-0.03em]">vórtice neural</span>
            <span className="text-sm text-white/50">WebGL · React</span>
          </header>

          <div className="py-16">
            <h1 className="max-w-[20ch] font-display text-[clamp(2.75rem,8vw,7rem)] font-bold leading-[0.95] tracking-[-0.055em] [text-shadow:0_2px_30px_rgba(0,0,0,0.6)]">
              Um vórtice que acompanha o ponteiro.
            </h1>
            <p className="mt-7 max-w-[52ch] text-base leading-relaxed text-white/75 [text-shadow:0_1px_16px_rgba(0,0,0,0.7)] md:text-lg">
              Um fundo em shader, em duas cores, preso ao contêiner e não à janela. Ele se retorce
              devagar e muda de tom conforme a página rola.
            </p>
          </div>

          <footer className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/55">
            <span>Mova o ponteiro para senti-lo reagir.</span>
            <span>Role para mudar o tom.</span>
          </footer>
        </div>
      </FundoVorticeNeural>

      <section className="border-t border-white/10 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <h2 className="font-display text-3xl leading-tight tracking-[-0.04em] md:text-4xl">
            Coloque em qualquer seção.
          </h2>

          <div className="space-y-8">
            <p className="max-w-[60ch] leading-relaxed text-white/65">
              O componente ocupa o contêiner, aceita conteúdo por cima em children e expõe as duas
              cores como propriedades.
            </p>

            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-5 text-[13px] leading-7 text-white/80">
              <code>{`import FundoVorticeNeural from "@/components/integra/fundo-vortice-neural";

<FundoVorticeNeural
  corA="#8026a6"
  corB="#05b3e6"
  className="h-[60vh]"
>
  <SeuConteudo />
</FundoVorticeNeural>`}</code>
            </pre>

            <dl className="grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-white/40">corA / corB</dt>
                <dd className="mt-1 text-white/75">as duas cores do vórtice</dd>
              </div>
              <div>
                <dt className="text-white/40">opacidade</dt>
                <dd className="mt-1 text-white/75">força do fundo, de 0 a 1</dd>
              </div>
              <div>
                <dt className="text-white/40">corRolagem</dt>
                <dd className="mt-1 text-white/75">tom adicionado ao rolar</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
