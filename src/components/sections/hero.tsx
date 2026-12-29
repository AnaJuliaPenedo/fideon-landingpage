import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { BusinessProvider } from "@/components/hero/business";
import { HeroStage } from "@/components/hero/hero-stage";

/**
 * Primeira dobra: sempre cabe na tela.
 * - Desktop: a seção tem exatamente a altura da janela (100svh). Título,
 *   espaçamentos e texto de apoio encolhem em janelas baixas (variantes
 *   short/shorter, globals.css) e a composição do app se reduz para caber.
 * - Celular: título, texto e formulário ocupam a primeira tela inteira; a
 *   composição do app vem logo abaixo, no mesmo verde.
 */
export function Hero() {
  return (
    <BusinessProvider>
      <section id="lista" className="relative overflow-hidden bg-brand-500 text-white lg:flex lg:h-svh lg:flex-col">
        {/* Círculos de fundo da IDV: branco a 7%, vazando pelas bordas */}
        <span aria-hidden="true" className="absolute -top-64 left-[62%] size-[760px] rounded-full bg-white/[0.07]" />
        <span aria-hidden="true" className="absolute top-[640px] -left-56 size-[520px] rounded-full bg-white/[0.07]" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col px-6 lg:min-h-0 lg:flex-1">
          <header className="flex h-16 shrink-0 items-center gap-8">
            <a href="#lista" aria-label="Fideon, início" className="text-2xl">
              <Logo tone="white" />
            </a>
            <nav aria-label="Seções" className="ml-auto hidden gap-8 text-base font-medium md:flex">
              {site.nav.map((item) => (
                <a key={item.href} href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href="#form-lista"
              className="ml-auto rounded-lg bg-white px-4 py-2 text-sm leading-6 font-bold text-brand-600 transition-[background-color,scale] hover:bg-brand-50 active:scale-[0.97] md:ml-0"
            >
              {site.cta.label}
            </a>
          </header>

          <div className="grid grid-cols-1 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,544px)_1fr] lg:gap-16 lg:py-8 lg:short:py-6">
            <div className="flex min-h-[calc(100svh-64px)] min-w-0 flex-col justify-center gap-6 py-8 lg:min-h-0 lg:py-0 short:gap-4">
              <span className="self-start rounded-full bg-reward-50 px-2 py-1 text-xs leading-4 font-bold tracking-[0.08em] text-reward-800 uppercase">
                Lançamento em 2027
              </span>
              <h1 className="font-display text-[40px] leading-[48px] font-extrabold tracking-[-0.035em] sm:text-[56px] sm:leading-[56px] xl:text-[64px] xl:leading-[64px] max-lg:shorter:text-[32px] max-lg:shorter:leading-10 lg:short:text-[48px] lg:short:leading-[48px]">
                Seu cliente volta mais. Sem papel.
              </h1>
              <p className="max-w-[32rem] text-base leading-6 font-medium text-white/90 shorter:hidden lg:short:hidden">
                A Fideon troca o cartão fidelidade de papel por um cartão no celular. Você cria seu
                programa em 2 minutos e vê quem voltou, visita após visita.
              </p>

              <div id="form-lista" className="scroll-mt-24 rounded-2xl bg-white p-6 text-ink shadow-elevation-2">
                <h2 className="mb-4 text-base leading-6 font-bold">Entre na lista e seja avisado no lançamento</h2>
                <WaitlistForm variant="hero" />
              </div>
            </div>

            {/* Prévia interativa do app: se reduz para caber no espaço que sobrar */}
            <div className="mx-auto aspect-[560/720] w-full max-w-[560px] pb-16 lg:aspect-auto lg:h-full lg:max-w-none lg:pb-0">
              <HeroStage />
            </div>
          </div>
        </div>
      </section>
    </BusinessProvider>
  );
}
